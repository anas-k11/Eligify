import fs from "fs";
import { prisma } from "../src/lib/prisma.js";

const detailedSchemes = JSON.parse(
  fs.readFileSync("detailedSchemes.json")
);

function detectBenefitAmount(benefits = []) {

  const benefitText =
    JSON.stringify(benefits);

  const matches = [

    // INR

    ...benefitText.matchAll(
      /₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi
    ),

    // USD

    ...benefitText.matchAll(
      /\$\s?([\d,]+(?:\.\d+)?)/gi
    ),

    // GBP

    ...benefitText.matchAll(
      /([\d,]+(?:\.\d+)?)\s?gbp/gi
    )

  ];

  if (!matches.length) {
    return undefined;
  }

  const usdToInr = 83;
  const gbpToInr = 105;

  let highestAmount = 0;

  for (const match of matches) {

    let amount = parseFloat(
      match[1].replace(/,/g, "")
    );

    const full =
      match[0].toLowerCase();

    const unit =
      match[2]?.toLowerCase();

    // lakh/crore conversion

    if (
      unit === "lakh" ||
      unit === "lac"
    ) {
      amount *= 100000;
    }

    if (unit === "crore") {
      amount *= 10000000;
    }

    // currency conversion

    if (full.includes("$")) {
      amount *= usdToInr;
    }

    if (full.includes("gbp")) {
      amount *= gbpToInr;
    }

    // ignore tiny junk

    if (amount < 100) {
      continue;
    }

    if (amount > highestAmount) {
      highestAmount = amount;
    }

  }

  return Math.round(highestAmount);

}

async function fixBenefitAmounts() {

  for (const item of detailedSchemes) {

    const fields =
      item?.data?.en;

    if (!fields) continue;

    const schemeName =
      fields.basicDetails?.schemeName;

    if (!schemeName) continue;

    const benefits =
      fields.schemeContent
        ?.benefits || [];

    const amount =
      detectBenefitAmount(
        benefits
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
        benefitAmount: amount
      }

    });

    console.log(
      `✅ ${schemeName} -> ${amount}`
    );

  }

  console.log(
    "🎉 Benefit amounts fixed successfully"
  );

}

fixBenefitAmounts()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });