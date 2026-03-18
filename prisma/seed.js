import { prisma } from "../src/lib/prisma.js";

async function main() {

  const schemes = await prisma.scheme.findMany();
  const documents = await prisma.document.findMany();

  const docMap = {};
  documents.forEach(doc => {
    docMap[doc.name] = doc.id;
  });

  const schemeMap = {};
  schemes.forEach(scheme => {
    schemeMap[scheme.name] = scheme.id;
  });

 const schemeDocumentMapping = {

  "PM Kisan Samman Nidhi": [
    "Aadhaar Card",
    "Bank Passbook",
    "Land Record (Jamabandi)",
    "Farmer Registration Certificate",
    "Passport Size Photograph"
  ],

  "Pradhan Mantri Fasal Bima Yojana": [
    "Aadhaar Card",
    "Bank Passbook",
    "Land Record (Jamabandi)",
    "Farmer Registration Certificate",
    "Passport Size Photograph"
  ],

  "Punjab Ashirwad Scheme": [
    "Aadhaar Card",
    "Income Certificate",
    "Caste Certificate",
    "Residence Certificate",
    "Bank Passbook",
    "Passport Size Photograph",
    "Marriage Certificate"
  ],

  "Old Age Pension Scheme": [
    "Aadhaar Card",
    "Age Proof",
    "Income Certificate",
    "Residence Certificate",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "Widow Pension Scheme": [
    "Aadhaar Card",
    "Widow Certificate",
    "Death Certificate of Husband",
    "Income Certificate",
    "Residence Certificate",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "Disability Pension Scheme": [
    "Aadhaar Card",
    "Disability Certificate",
    "Medical Certificate",
    "Income Certificate",
    "Residence Certificate",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "PM Awas Yojana Rural": [
    "Aadhaar Card",
    "Income Certificate",
    "Residence Certificate",
    "Land Ownership Documents",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "PM Awas Yojana Urban": [
    "Aadhaar Card",
    "Income Certificate",
    "Residence Certificate",
    "Electricity Bill (Address Proof)",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "Ayushman Bharat Scheme": [
    "Aadhaar Card",
    "Ration Card",
    "Income Certificate",
    "Passport Size Photograph"
  ],

  "Post Matric Scholarship for SC Students": [
    "Aadhaar Card",
    "Caste Certificate",
    "Income Certificate",
    "Educational Certificate",
    "Marksheet",
    "Bonafide Certificate from School/College",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "National Scholarship Scheme": [
    "Aadhaar Card",
    "Income Certificate",
    "Educational Certificate",
    "Marksheet",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "Mai Bhago Vidya Scheme": [
    "Aadhaar Card",
    "Income Certificate",
    "Educational Certificate",
    "Marksheet",
    "Bonafide Certificate from School/College",
    "Bank Passbook",
    "Passport Size Photograph"
  ],

  "Punjab Skill Development Scheme": [
    "Aadhaar Card",
    "Educational Certificate",
    "Marksheet",
    "Residence Certificate",
    "Passport Size Photograph"
  ],

  "PM Mudra Loan Scheme": [
    "Aadhaar Card",
    "PAN Card",
    "Bank Passbook",
    "Income Certificate",
    "Self Declaration Form",
    "Passport Size Photograph"
  ],

  "Ujjwala Yojana": [
    "Aadhaar Card",
    "Ration Card",
    "BPL Certificate",
    "Residence Certificate",
    "Passport Size Photograph"
  ],

  "National Social Assistance Programme": [
    "Aadhaar Card",
    "Income Certificate",
    "Residence Certificate",
    "Bank Passbook",
    "Passport Size Photograph"
  ]

};
  const relations = [];

  for (const schemeName in schemeDocumentMapping) {

    const schemeId = schemeMap[schemeName];

    const docs = schemeDocumentMapping[schemeName];

    docs.forEach(docName => {

      const documentId = docMap[docName];

      if (schemeId && documentId) {
        relations.push({
          schemeId,
          documentId
        });
      }

    });

  }

  await prisma.schemeDocument.createMany({
    data: relations,
  });

  console.log("Scheme-Document relations seeded successfully");

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });