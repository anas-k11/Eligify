import axios from "axios";
import { prisma } from "@/lib/prisma";

function getFallbackResult(
  scheme,
  profile
) {

  let score = 0.5;

  if (
    scheme.minAge &&
    profile.age >= scheme.minAge
  ) {
    score += 0.1;
  }

  if (
    scheme.maxAge &&
    profile.age <= scheme.maxAge
  ) {
    score += 0.1;
  }

  if (
    scheme.maxIncome &&
    profile.income <=
      scheme.maxIncome
  ) {
    score += 0.2;
  }

  if (
    scheme.allowedGender &&
    (
      scheme.allowedGender ===
        profile.gender ||

      scheme.allowedGender ===
        "ALL"
    )
  ) {
    score += 0.1;
  }

  if (
    scheme.allowedCaste &&
    (
      scheme.allowedCaste ===
        profile.caste ||

      scheme.allowedCaste ===
        "ALL"
    )
  ) {
    score += 0.1;
  }

  if (
    scheme.residenceType &&
    scheme.residenceType ===
      profile.residenceType
  ) {
    score += 0.1;
  }

  if (
    scheme.farmerOnly &&
    profile.isFarmer
  ) {
    score += 0.1;
  }

  score = Math.min(score, 1);

  return {

    schemeId: scheme.id,

    isEligible:
      score >= 0.6,

    eligibilityScore:
      Number(score.toFixed(2)),

    reason:
      score >= 0.6

        ? "Your profile matches several eligibility conditions for this scheme."

        : "Your profile matches only some eligibility conditions for this scheme."
  };
}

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

            let response;

            let retries = 3;

            while (retries > 0) {

              try {

                response =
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
                      timeout: 30000,

                      headers: {
                        Authorization:
                          `Bearer ${process.env.NVIDIA_API_KEY}`,

                        "Content-Type":
                          "application/json",
                      },
                    }
                  );

                break;

              } catch (err) {

                retries--;

                if (
                  retries === 0
                ) {

                  throw err;
                }

                await new Promise(
                  res =>
                    setTimeout(
                      res,
                      1500
                    )
                );
              }
            }

            const text =
              response?.data
                ?.choices?.[0]
                ?.message?.content;

            let result = [];

            if (!text) {

              result =
                optimizedBatch.map(
                  scheme =>
                    getFallbackResult(
                      scheme,
                      safeProfile
                    )
                );

            } else {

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
                  JSON.parse(
                    cleaned
                  );

              } catch {

                const match =
                  text.match(
                    /\[[\s\S]*\]/
                  );

                result = match

                  ? JSON.parse(
                      match[0]
                    )

                  : optimizedBatch.map(
                      scheme =>
                        getFallbackResult(
                          scheme,
                          safeProfile
                        )
                    );
              }
            }

            if (
              !Array.isArray(result)
            ) {

              result =
                optimizedBatch.map(
                  scheme =>
                    getFallbackResult(
                      scheme,
                      safeProfile
                    )
                );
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

            const existingIds =
              new Set(
                validResults.map(
                  r => r.schemeId
                )
              );

            const missingSchemes =
              optimizedBatch.filter(
                s =>
                  !existingIds.has(
                    s.id
                  )
              );

            const fallbackResults =
              missingSchemes.map(
                scheme =>
                  getFallbackResult(
                    scheme,
                    safeProfile
                  )
              );

            validResults.push(
              ...fallbackResults
            );

            if (
              validResults.length > 0
            ) {

            await Promise.all(

              validResults.map(r =>

                prisma.eligibilityResult.upsert({

                  where: {

                    userId_schemeId: {

                      userId,

                      schemeId:
                        r.schemeId
                    }
                  },

                  update: {

                    eligibilityScore:
                      r.eligibilityScore,

                    isEligible:
                      r.isEligible,

                    reason:
                      r.reason ||
                      "Eligibility calculated."
                  },

                  create: {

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
                  }
                })
              )
            );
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

            const fallbackResults =
              batch.map(
                scheme =>
                  getFallbackResult(
                    scheme,
                    safeProfile
                  )
              );

              await Promise.all(

                fallbackResults.map(r =>

                  prisma.eligibilityResult.upsert({

                    where: {

                      userId_schemeId: {

                        userId,

                        schemeId:
                          r.schemeId
                      }
                    },

                    update: {

                      eligibilityScore:
                        r.eligibilityScore,

                      isEligible:
                        r.isEligible,

                      reason:
                        r.reason
                    },

                    create: {

                      userId,

                      schemeId:
                        r.schemeId,

                      eligibilityScore:
                        r.eligibilityScore,

                      isEligible:
                        r.isEligible,

                      reason:
                        r.reason
                    }
                  })
                )
              );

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
                      fallbackResults,

                    progress:
                      completed,

                    total:
                      schemes.length
                  })}\n\n`
                )
              );
            }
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

            state:
              safeProfile.state,

            district:
              safeProfile.district,

            block:
              safeProfile.block,

            village:
              safeProfile.village,

            residenceType:
              safeProfile.residenceType,

            age:
              safeProfile.age,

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