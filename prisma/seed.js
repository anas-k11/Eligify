import { prisma } from "../src/lib/prisma.js";

async function main() {

  const schemeLinks = {
    "PM Kisan Samman Nidhi": "https://pmkisan.gov.in/",
    "Pradhan Mantri Fasal Bima Yojana": "https://pmfby.gov.in/",
    "Punjab Ashirwad Scheme": "https://sswcd.punjab.gov.in/",
    "Old Age Pension Scheme": "https://sswcd.punjab.gov.in/",
    "Widow Pension Scheme": "https://sswcd.punjab.gov.in/",
    "Disability Pension Scheme": "https://sswcd.punjab.gov.in/",
    "PM Awas Yojana Rural": "https://pmayg.nic.in/",
    "PM Awas Yojana Urban": "https://pmaymis.gov.in/",
    "Ayushman Bharat Scheme": "https://pmjay.gov.in/",
    "Post Matric Scholarship for SC Students": "https://scholarships.gov.in/",
    "National Scholarship Scheme": "https://scholarships.gov.in/",
    "Mai Bhago Vidya Scheme": "https://punjab.gov.in/",
    "Punjab Skill Development Scheme": "https://pgrkam.com/",
    "PM Mudra Loan Scheme": "https://mudra.org.in/",
    "Ujjwala Yojana": "https://pmuy.gov.in/",
    "National Social Assistance Programme": "https://nsap.nic.in/"
  };

  for (const schemeName in schemeLinks) {

    await prisma.scheme.updateMany({
      where: {
        name: schemeName
      },
      data: {
        applicationLink: schemeLinks[schemeName]
      }
    });

  }

  console.log("Scheme application links updated successfully");

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });