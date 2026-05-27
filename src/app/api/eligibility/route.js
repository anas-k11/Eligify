import axios from "axios";
import { prisma } from "@/lib/prisma";

export async function POST(req) {

  const encoder = new TextEncoder();

  let streamClosed = false;

  const stream = new ReadableStream({

    async start(controller) {

      try {

        const {
          profile,
          schemes,
          userId
        } = await req.json();

        const safeProfile = {
          ...profile
        };

        delete safeProfile.password;

        await prisma
          .eligibilityResult
          .deleteMany({
            where: { userId }
          });

        const batchSize = 15;

        const batches = [];

        for (
          let i = 0;
          i < schemes.length;
          i += batchSize
        ) {

          batches.push(
            schemes.slice(
              i,
              i + batchSize
            )
          );
        }

        let completed = 0;

        async function processBatch(
          batch
        ) {

          try {

            const optimizedBatch =
              batch.map(s => ({
                id: s.id,
                name: s.name,
                category: s.category,
                minAge: s.minAge,
                maxAge: s.maxAge,
                maxIncome:
                  s.maxIncome,
                allowedGender:
                  s.allowedGender,
                allowedCaste:
                  s.allowedCaste,
                residenceType:
                  s.residenceType,
                educationRequired:
                  s.educationRequired,
                farmerOnly:
                  s.farmerOnly,
                disabilityRequired:
                  s.disabilityRequired,
                landholdingLimit:
                  s.landholdingLimit
              }));

            const prompt = `
            User:
            ${JSON.stringify({
              age: safeProfile.age,
              gender:
                safeProfile.gender,
              caste:
                safeProfile.caste,
              income:
                safeProfile.income,
              education:
                safeProfile.education,
              isFarmer:
                safeProfile.isFarmer,
              disabilityStatus:
                safeProfile.disabilityStatus,
              residenceType:
                safeProfile.residenceType
            })}

            Schemes:
            ${JSON.stringify(
              optimizedBatch
            )}

            Return ONLY JSON array:

            [
              {
                "schemeId":"string",
                "isEligible":true,
                "eligibilityScore":0.85,
                "reason":"short reason"
              }
            ]
            `;

            const response =
              await axios.post(
                "https://integrate.api.nvidia.com/v1/chat/completions",
                {
                  model:
                    "qwen/qwen3.5-122b-a10b",

                  messages: [
                    {
                      role: "user",
                      content: prompt,
                    },
                  ],

                  max_tokens: 1200,

                  temperature: 0.2,
                },
                {
                  headers: {
                    Authorization:
                      `Bearer ${process.env.NVIDIA_API_KEY}`,
                    "Content-Type":
                      "application/json",
                  },
                }
              );

            const text =
              response?.data
                ?.choices?.[0]
                ?.message?.content;

            if (!text) return;

            let result = [];

            try {

              const cleaned =
                text
                  .replace(
                    /```json/g,
                    ""
                  )
                  .replace(
                    /```/g,
                    ""
                  )
                  .trim();

              result =
                JSON.parse(cleaned);

            } catch {

              const match =
                text.match(
                  /\[[\s\S]*\]/
                );

              result = match
                ? JSON.parse(
                    match[0]
                  )
                : [];
            }

            if (
              !Array.isArray(result)
            ) {

              result = [];
            }

            const uniqueResults =
              Array.from(
                new Map(
                  result.map(
                    item => [
                      item.schemeId,
                      item
                    ]
                  )
                ).values()
              );

            const validResults =
              uniqueResults.filter(
                r =>
                  r.schemeId &&
                  typeof r.eligibilityScore ===
                    "number"
              );

            if (
              validResults.length > 0
            ) {

              await prisma
                .eligibilityResult
                .createMany({
                  data:
                    validResults.map(
                      r => ({
                        userId,
                        schemeId:
                          r.schemeId,
                        eligibilityScore:
                          r.eligibilityScore,
                        isEligible:
                          r.isEligible,
                        reason:
                          r.reason ||
                          "Eligibility calculated."
                      })
                    )
                });
            }

            completed +=
              batch.length;

            if (
              !streamClosed
            ) {

              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({
                    type:
                      "batch",

                    results:
                      validResults,

                    progress:
                      completed,

                    total:
                      schemes.length
                  })}\n\n`
                )
              );
            }

          } catch (err) {

            console.log(
              "BATCH ERROR:",
              err
            );
          }
        }

        const concurrency = 3;

        for (
          let i = 0;
          i < batches.length;
          i += concurrency
        ) {

          const chunk =
            batches.slice(
              i,
              i + concurrency
            );

          await Promise.all(
            chunk.map(
              processBatch
            )
          );
        }

        const eligibilityFingerprint =
          JSON.stringify({

            state: safeProfile.state,
            district: safeProfile.district,
            block: safeProfile.block,
            village: safeProfile.village,

            residenceType:
              safeProfile.residenceType,

            age: safeProfile.age,

            gender:
              safeProfile.gender,

            maritalStatus:
              safeProfile.maritalStatus,

            income:
              safeProfile.income,

            bplStatus:
              safeProfile.bplStatus,

            caste:
              safeProfile.caste,

            occupation:
              safeProfile.occupation,

            education:
              safeProfile.education,

            disabilityStatus:
              safeProfile.disabilityStatus,

            disability:
              safeProfile.disability,

            ownHouse:
              safeProfile.ownHouse,

            houseType:
              safeProfile.houseType,

            isFarmer:
              safeProfile.isFarmer,

            landholding:
              safeProfile.landholding
          });

        await prisma.user.update({
          where: {
            id: userId
          },
          data: {
            eligibilityFingerprint
          }
        });

        if (
          !streamClosed
        ) {

          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "done"
              })}\n\n`
            )
          );

          streamClosed = true;

          controller.close();
        }

      } catch (err) {

        console.log(
          "STREAM ERROR:",
          err
        );

        if (
          !streamClosed
        ) {

          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "error"
              })}\n\n`
            )
          );

          streamClosed = true;

          controller.close();
        }
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type":
        "text/event-stream",

      "Cache-Control":
        "no-cache",

      Connection:
        "keep-alive",
    },
  });
}