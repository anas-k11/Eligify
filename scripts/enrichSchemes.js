import fs from "fs";
import { prisma } from "../src/lib/prisma.js";

const detailedSchemes = JSON.parse(
  fs.readFileSync("detailedSchemes.json")
);

function extractMaxIncome(text = "") {

  const incomePatterns = [

    /income.{0,40}?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /annual income.{0,40}?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /family income.{0,40}?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /income should not exceed.{0,20}?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi,

    /income below.{0,20}?₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi

  ];

  let highestAmount = 0;

  for (const regex of incomePatterns) {

    const matches = [
      ...text.matchAll(regex)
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

      if (amount > highestAmount) {
        highestAmount = amount;
      }

    }

  }

  return highestAmount || undefined;

}

function detectBenefitAmount(text = "") {

  const matches = [
    ...text.matchAll(
      /₹\s?([\d,]+(?:\.\d+)?)\s?(lakh|lac|crore)?/gi
    )
  ];

  if (!matches.length) {
    return undefined;
  }

  let highestAmount = 0;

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

    // ignore garbage tiny values
    if (amount < 100) {
      continue;
    }

    // ignore unrealistic huge values
    if (amount > 100000000) {
      continue;
    }

    if (amount > highestAmount) {
      highestAmount = amount;
    }

  }

  return highestAmount || undefined;

}

function extractMaxAge(text = "") {

  const regex =
    /(\d+)\s*years?\s*(or lesser|or less|below|under)/i;

  const match = text.match(regex);

  if (!match) return undefined;

  return Number(match[1]);

}

function detectGender(text = "") {

  const lower = text.toLowerCase();

  if (
    lower.includes("women") ||
    lower.includes("female") ||
    lower.includes("girl")
  ) {
    return "FEMALE";
  }

  if (
    lower.includes("male") ||
    lower.includes("men")
  ) {
    return "MALE";
  }

  return undefined;

}

function detectCaste(text = "") {

  const lower = text.toLowerCase();

  if (
    lower.includes("scheduled caste") ||
    lower.includes("sc ")
  ) {
    return "SC";
  }

  if (
    lower.includes("scheduled tribe") ||
    lower.includes("st ")
  ) {
    return "ST";
  }

  if (
    lower.includes("obc")
  ) {
    return "OBC";
  }

  return undefined;

}

function detectEducation(text = "") {

  const lower = text.toLowerCase();

  if (
    lower.includes("phd") ||
    lower.includes("doctorate")
  ) {
    return "POSTGRADUATE";
  }

  if (
    lower.includes("master") ||
    lower.includes("post graduation")
  ) {
    return "POSTGRADUATE";
  }

  if (
    lower.includes("graduate") ||
    lower.includes("bachelor")
  ) {
    return "GRADUATE";
  }

  if (
    lower.includes("12th") ||
    lower.includes("higher secondary")
  ) {
    return "HIGHER_SECONDARY";
  }

  if (
    lower.includes("10th") ||
    lower.includes("secondary")
  ) {
    return "SECONDARY";
  }

  return undefined;

}


function detectFarmer(text = "") {

  return text
    .toLowerCase()
    .includes("farmer");

}

function detectWidow(text = "") {

  return text
    .toLowerCase()
    .includes("widow");

}

function detectDisability(text = "") {

  const lower =
    text.toLowerCase();

  return (
    lower.includes("disability") ||
    lower.includes("disabled") ||
    lower.includes("divyang")
  );

}

async function main() {

  for (const item of detailedSchemes) {

    const fields =
      item?.data?.en;

    if (!fields) continue;

    const schemeName =
      fields.basicDetails?.schemeName;

    const slug =
      item?.data?.slug;

    if (!schemeName) continue;

    const scheme =
      await prisma.scheme.findFirst({
        where: {
          name: schemeName
        }
      });

    if (!scheme) {

      console.log(
        ` Scheme not found: ${schemeName}`
      );

      continue;

    }

    const description =
      fields.schemeContent
        ?.briefDescription || "";

    const detailedDescription =
      fields.schemeContent
        ?.detailedDescription_md || "";

    const eligibility =
      fields.eligibilityCriteria
        ?.eligibilityDescription_md || "";

    const benefits =
      JSON.stringify(
        fields.schemeContent
          ?.benefits || []
      );

    const fullText = `
      ${description}
      ${detailedDescription}
      ${eligibility}
      ${benefits}
    `;

    const maxIncome =
      extractMaxIncome(fullText);

    const maxAge =
      extractMaxAge(fullText);

    const allowedGender =
      detectGender(fullText);

    const allowedCaste =
      detectCaste(fullText);

    const educationRequired =
      detectEducation(fullText);

    const benefitAmount =
      detectBenefitAmount(fullText);

    const farmerOnly =
      detectFarmer(fullText);

    const widowOnly =
      detectWidow(fullText);

    const disabilityRequired =
      detectDisability(fullText);

    const applicationLink =
      `https://www.myscheme.gov.in/schemes/${slug}`;

    await prisma.scheme.update({

      where: {
        id: scheme.id
      },

      data: {

        description,

        applicationLink,

        maxIncome,

        maxAge,

        allowedGender,

        allowedCaste,

        educationRequired,

        benefitAmount,

        farmerOnly,

        widowOnly,

        disabilityRequired

      }

    });

    console.log(
      `Updated: ${schemeName}`
    );

  }

  console.log(
    " Schemes enriched successfully"
  );

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });