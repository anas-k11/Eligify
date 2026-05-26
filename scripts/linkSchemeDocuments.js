import fs from "fs";
import { prisma } from "../src/lib/prisma.js";

const detailedSchemes = JSON.parse(
  fs.readFileSync("detailedSchemes.json")
);

const documentKeywords = {

  "Aadhaar Card": [
    "aadhaar",
    "aadhar",
    "uidai"
  ],

  "PAN Card": [
    "pan card",
    "pan"
  ],

  "Voter ID Card": [
    "voter id",
    "epic card",
    "election card"
  ],

  "Ration Card": [
    "ration card"
  ],

  "Income Certificate": [
    "income certificate",
    "family income",
    "income proof",
    "annual income"
  ],

  "Caste Certificate": [
    "caste certificate",
    "scheduled caste certificate",
    "category certificate"
  ],

  "Residence Certificate": [
    "residence certificate",
    "residential proof"
  ],

  "Domicile Certificate": [
    "domicile"
  ],

  "Birth Certificate": [
    "birth certificate"
  ],

  "Age Proof": [
    "age proof",
    "proof of age"
  ],

  "Passport Size Photograph": [
    "passport size photo",
    "passport size photograph",
    "photograph",
    "photo",
    "passport photo"
  ],

  "Bank Passbook": [
    "bank passbook",
    "bank account",
    "cancelled cheque",
    "bank details"
  ],

  "Educational Certificate": [
    "educational certificate",
    "degree certificate",
    "qualification certificate",
    "academic certificate"
  ],

  "Marksheet": [
    "marksheet",
    "mark sheet",
    "academic marks"
  ],

  "Farmer Registration Certificate": [
    "farmer registration",
    "farmer id"
  ],

  "Land Record (Jamabandi)": [
    "jamabandi",
    "land record",
    "land papers"
  ],

  "Disability Certificate": [
    "disability certificate",
    "pwd certificate",
    "divyang certificate"
  ],

  "Medical Certificate": [
    "medical certificate",
    "health certificate"
  ],

  "Widow Certificate": [
    "widow certificate"
  ],

  "Death Certificate of Husband": [
    "death certificate"
  ],

  "Marriage Certificate": [
    "marriage certificate"
  ],

  "Electricity Bill": [
    "electricity bill",
    "utility bill"
  ],

  "Water Bill": [
    "water bill"
  ],

  "Self Declaration Form": [
    "self declaration",
    "undertaking",
    "declaration form"
  ],

  "Employment Certificate": [
    "employment certificate",
    "job certificate"
  ],

  "Unemployment Certificate": [
    "unemployment certificate"
  ],

  "Passport": [
    "passport"
  ],

  "Driving License": [
    "driving license",
    "driving licence"
  ],

  "BPL Certificate": [
    "bpl",
    "below poverty line"
  ],

  "Bonafide Certificate": [
    "bonafide certificate",
    "bonafide"
  ]

};

function detectDocuments(text = "") {

  const lower = text.toLowerCase();

  const detected = new Set();

  // keyword based detection

  for (const docName in documentKeywords) {

    const keywords =
      documentKeywords[docName];

    const matched =
      keywords.some(keyword =>
        lower.includes(keyword)
      );

    if (matched) {
      detected.add(docName);
    }

  }

  // smart generic detection

  if (
    lower.includes("identity proof") ||
    lower.includes("proof of identity") ||
    lower.includes("kyc")
  ) {

    detected.add("Aadhaar Card");

  }

  if (
    lower.includes("address proof") ||
    lower.includes("proof of residence")
  ) {

    detected.add("Residence Certificate");

  }

  if (
    lower.includes("bank details") ||
    lower.includes("bank account")
  ) {

    detected.add("Bank Passbook");

  }

  if (
    lower.includes("income proof")
  ) {

    detected.add("Income Certificate");

  }

  if (
    lower.includes("educational qualification")
  ) {

    detected.add(
      "Educational Certificate"
    );

  }

  if (
    lower.includes("passport photo")
  ) {

    detected.add(
      "Passport Size Photograph"
    );

  }

  // smart fallback defaults

  if (detected.size > 0) {

    detected.add("Aadhaar Card");

    detected.add(
      "Passport Size Photograph"
    );

    detected.add("Bank Passbook");

  }

  return [...detected];

}

async function main() {

  const allDocuments =
    await prisma.document.findMany();

  const documentMap = {};

  allDocuments.forEach(doc => {

    documentMap[doc.name] = doc.id;

  });

  for (const item of detailedSchemes) {

    const fields =
      item?.data?.en;

    if (!fields) continue;

    const schemeName =
      fields.basicDetails?.schemeName;

    if (!schemeName) continue;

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

    const description =
      fields.schemeContent
        ?.briefDescription || "";

    const detailedDescription =
      fields.schemeContent
        ?.detailedDescription_md || "";

    const eligibility =
      fields.eligibilityCriteria
        ?.eligibilityDescription_md || "";

    const applicationProcess =
      JSON.stringify(
        fields.applicationProcess || []
      );

    const benefits =
      JSON.stringify(
        fields.schemeContent
          ?.benefits || []
      );

    const fullText = `
      ${description}
      ${detailedDescription}
      ${eligibility}
      ${applicationProcess}
      ${benefits}
    `;

    const detectedDocuments =
      detectDocuments(fullText);

    if (
      detectedDocuments.length === 0
    ) {

      console.log(
        `⚠️ No documents detected for ${schemeName}`
      );

      continue;

    }

    for (const docName of detectedDocuments) {

      const documentId =
        documentMap[docName];

      if (!documentId) {

        console.log(
          `❌ Document not found in DB: ${docName}`
        );

        continue;

      }

      const alreadyExists =
        await prisma.schemeDocument.findFirst({

          where: {
            schemeId: scheme.id,
            documentId
          }

        });

      if (alreadyExists) {
        continue;
      }

      await prisma.schemeDocument.create({

        data: {
          schemeId: scheme.id,
          documentId
        }

      });

      console.log(
        `📄 Linked ${docName} → ${schemeName}`
      );

    }

  }

  console.log(
    "🎉 Scheme documents linked successfully"
  );

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });