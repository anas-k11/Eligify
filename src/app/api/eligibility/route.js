import axios from "axios";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { profile, schemes, userId } = await req.json();

    const batchSize = 5;
    let allResults = [];

    for(let i = 0; i < schemes.length; i += batchSize){

      const batch = schemes.slice(i, i + batchSize);

      const prompt = `
      You are an eligibility scoring engine.

      User Profile:
      ${JSON.stringify(profile)}

      Schemes:
      ${JSON.stringify(batch)}

      Instructions:
      - For EACH scheme, evaluate how well the user matches eligibility criteria
      - Do NOT give only 0 or 1 unless absolutely certain
      - Give a realistic score between 0 and 1:
        - 0.9–1 → fully eligible
        - 0.6–0.8 → mostly eligible (minor mismatch)
        - 0.3–0.5 → partially eligible
        - 0–0.2 → not eligible
      - Be nuanced and use intermediate values (like 0.65, 0.78, etc.)

      Return ONLY raw JSON (no markdown, no explanation):

      [
        {
          "schemeId": "string",
          "isEligible": boolean,
          "eligibilityScore": number,
          "reason": "reason": "Write a short user-facing explanation in second person perspective using 'You' or 'Your'. Explain clearly why the user is eligible or not eligible based on their profile and scheme requirements. Keep it natural, concise, and human-friendly."
        }
      ]
      `;

      const response = await axios.post(
        "https://integrate.api.nvidia.com/v1/chat/completions",
        {
          model: "qwen/qwen3.5-122b-a10b", 
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          max_tokens: 1000,
          temperature: 0.5,
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const text = response.data.choices[0].message.content;

      let result;
      try {
        result = JSON.parse(text);
      } catch {
        const cleaned = text.match(/\[.*\]/s);
        result = cleaned ? JSON.parse(cleaned[0]) : [];
      }

      allResults.push(...result);

      await new Promise(res => setTimeout(res, 500));

    };

    await prisma.eligibilityResult.deleteMany({
      where: { userId: userId },
    });

    const dataToSave = allResults.map(r => ({
      userId, 
      schemeId: r.schemeId,
      eligibilityScore: r.eligibilityScore,
      isEligible: r.isEligible,
      reason: r.reason,
    }));

    if (dataToSave.length > 0) {
      await prisma.eligibilityResult.createMany({
        data: dataToSave,
      });
    }

    console.log("Ok");

    return NextResponse.json({ allResults });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}