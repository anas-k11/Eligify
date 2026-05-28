import fs from "fs";
import { prisma } from "../src/lib/prisma.js";

const detailedSchemes = JSON.parse(
  fs.readFileSync("detailedSchemes.json")
);

function extractMaxIncome(
  eligibilityText = ""
) {

  const patterns = [

    /income.*?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /family income.*?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /income should not exceed.*?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /income must not exceed.*?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /annual income.*?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi

  ];

  let highestAmount = 0;

  for (const regex of patterns) {

    const matches = [
      ...eligibilityText.matchAll(regex)
    ];

    for (const match of matches) {

      let amount = parseFloat(
        match[1].replace(/,/g, "")
      );

      const unit =
        match[2]?.toLowerCase();

      if (
        unit === "lakh" ||
        unit === "lac"
      ) {
        amount *= 100000;
      }

      if (unit === "crore") {
        amount *= 10000000;
      }

      if (amount < 1000) {
        continue;
      }

      if (amount > highestAmount) {
        highestAmount = amount;
      }

    }

  }

  return highestAmount || null;

}

async function fixMaxIncome() {

  for (const item of detailedSchemes) {

    const fields =
      item?.data?.en;

    if (!fields) continue;

    const schemeName =
      fields.basicDetails?.schemeName;

    if (!schemeName) continue;

    const eligibilityText =
      fields.eligibilityCriteria
        ?.eligibilityDescription_md || "";

    const maxIncome =
      extractMaxIncome(
        eligibilityText
      );

    const scheme =
      await prisma.scheme.findFirst({

        where: {
          name: schemeName
        }

      });

    if (!scheme) {

      console.log(
        `❌ Scheme not found: ${schemeName}`
      );

      continue;

    }


    await prisma.scheme.update({

      where: {
        id: scheme.id
      },

      data: {
        maxIncome
      }

    });

    console.log(
      `✅ ${schemeName} -> ${maxIncome}`
    );

  }


  await prisma.scheme.updateMany({

    where: {
      maxIncome: {
        lt: 1000
      }
    },

    data: {
      maxIncome: null
    }

  });

  console.log(
    "🎉 Max income fixed successfully"
  );

}

fixMaxIncome()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });