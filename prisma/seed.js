
import { prisma } from "../src/lib/prisma.js";

async function main() {

  const documents = [
    { name: "Aadhaar Card" },
    { name: "PAN Card" },
    { name: "Voter ID Card" },
    { name: "Ration Card" },
    { name: "Income Certificate" },
    { name: "Caste Certificate" },
    { name: "Residence Certificate" },
    { name: "Domicile Certificate" },
    { name: "Birth Certificate" },
    { name: "Age Proof" },
    { name: "Passport Size Photograph" },
    { name: "Bank Passbook" },
    { name: "Educational Certificate" },
    { name: "Marksheet" },
    { name: "Farmer Registration Certificate" },
    { name: "Land Record (Jamabandi)" },
    { name: "Disability Certificate" },
    { name: "Medical Certificate" },
    { name: "Widow Certificate" },
    { name: "Death Certificate of Husband" },
    { name: "Marriage Certificate" },
    { name: "Electricity Bill" },
    { name: "Water Bill" },
    { name: "Self Declaration Form" },
    { name: "Employment Certificate" },
    { name: "Unemployment Certificate" },
    { name: "Passport" },
    { name: "Driving License" },
    { name: "BPL Certificate" },
    { name: "Bonafide Certificate" }
  ];

  for (const document of documents) {
    const exists = await prisma.document.findFirst({
      where: {
        name: document.name
      }
    });

    if (!exists) {
      await prisma.document.create({
        data: document
      });
    }
  }

  console.log("✅ Documents seeded");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });

