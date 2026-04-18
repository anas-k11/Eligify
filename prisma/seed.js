import { prisma } from "../src/lib/prisma.js";

async function main() {

  const schemes = [

    {
      name: "PM Kisan Samman Nidhi",
      description: "₹6000/year income support for farmers.",
      category: "AGRICULTURE",
      state: null,
      benefitType: "CASH_TRANSFER",
      benefitAmount: 6000,
      farmerOnly: true,
      minAge: 18,
      applicationLink: "https://pmkisan.gov.in/",
      isActive: true
    },

    {
      name: "Ayushman Bharat (PM-JAY)",
      description: "Health insurance up to ₹5 lakh per family.",
      category: "HEALTH",
      state: null,
      benefitType: "SUBSIDY",
      maxBenefit: 500000,
      maxIncome: 300000,
      applicationLink: "https://pmjay.gov.in/",
      isActive: true
    },

    {
      name: "PM Ujjwala Yojana",
      description: "Free LPG connection for women from poor households.",
      category: "WOMEN_EMPOWERMENT",
      state: null,
      benefitType: "SUBSIDY",
      allowedGender: "FEMALE",
      maxIncome: 200000,
      applicationLink: "https://pmuy.gov.in/",
      isActive: true
    },

    {
      name: "PM Mudra Yojana",
      description: "Loan support for small businesses.",
      category: "EMPLOYMENT",
      state: null,
      benefitType: "LOAN_SUBSIDY",
      maxBenefit: 1000000,
      minAge: 18,
      applicationLink: "https://mudra.org.in/",
      isActive: true
    },

    {
      name: "Atal Pension Yojana",
      description: "Pension scheme for unorganized workers.",
      category: "PENSION",
      state: null,
      benefitType: "PENSION",
      minAge: 18,
      maxAge: 40,
      applicationLink: "https://www.npscra.nsdl.co.in/",
      isActive: true
    },

    {
      name: "PM Awas Yojana (Urban)",
      description: "Housing subsidy for urban poor.",
      category: "HOUSING",
      state: null,
      benefitType: "SUBSIDY",
      residenceType: "URBAN",
      maxIncome: 300000,
      applicationLink: "https://pmaymis.gov.in/",
      isActive: true
    },

    {
      name: "PM Awas Yojana (Rural)",
      description: "Housing support for rural poor.",
      category: "HOUSING",
      state: null,
      benefitType: "SUBSIDY",
      residenceType: "RURAL",
      maxIncome: 300000,
      applicationLink: "https://pmayg.nic.in/",
      isActive: true
    },

    {
      name: "National Scholarship Portal",
      description: "Scholarships for students from weaker sections.",
      category: "EDUCATION",
      state: null,
      benefitType: "SCHOLARSHIP",
      maxIncome: 200000,
      educationRequired: "SECONDARY",
      applicationLink: "https://scholarships.gov.in/",
      isActive: true
    },

    {
      name: "PM Kaushal Vikas Yojana",
      description: "Skill training program for youth.",
      category: "EMPLOYMENT",
      state: null,
      benefitType: "SUBSIDY",
      minAge: 18,
      maxAge: 35,
      applicationLink: "https://www.pmkvyofficial.org/",
      isActive: true
    },

    {
      name: "PM Jeevan Jyoti Bima Yojana",
      description: "Life insurance scheme.",
      category: "SOCIAL_WELFARE",
      state: null,
      benefitType: "SUBSIDY",
      maxBenefit: 200000,
      minAge: 18,
      maxAge: 50,
      applicationLink: "https://jansuraksha.gov.in/",
      isActive: true
    },

    {
      name: "PM Suraksha Bima Yojana",
      description: "Accident insurance scheme.",
      category: "SOCIAL_WELFARE",
      state: null,
      benefitType: "SUBSIDY",
      maxBenefit: 200000,
      minAge: 18,
      maxAge: 70,
      applicationLink: "https://jansuraksha.gov.in/",
      isActive: true
    },

    // STATE SCHEMES

    {
      name: "UP Kanya Sumangala Yojana",
      description: "Financial support for girl child.",
      category: "WOMEN_EMPOWERMENT",
      state: "Uttar Pradesh",
      benefitType: "CASH_TRANSFER",
      allowedGender: "FEMALE",
      maxIncome: 300000,
      applicationLink: "https://mksy.up.gov.in/",
      isActive: true
    },

    {
      name: "West Bengal Kanyashree Prakalpa",
      description: "Scholarship for girls education.",
      category: "EDUCATION",
      state: "West Bengal",
      benefitType: "SCHOLARSHIP",
      allowedGender: "FEMALE",
      maxIncome: 120000,
      applicationLink: "https://wbkanyashree.gov.in/",
      isActive: true
    },

    {
      name: "Telangana Rythu Bandhu Scheme",
      description: "Investment support for farmers.",
      category: "AGRICULTURE",
      state: "Telangana",
      benefitType: "CASH_TRANSFER",
      farmerOnly: true,
      applicationLink: "https://rythubandhu.telangana.gov.in/",
      isActive: true
    },

    {
      name: "Karnataka Gruha Lakshmi Scheme",
      description: "Monthly financial support for women heads.",
      category: "WOMEN_EMPOWERMENT",
      state: "Karnataka",
      benefitType: "CASH_TRANSFER",
      benefitAmount: 2000,
      allowedGender: "FEMALE",
      applicationLink: "https://sevasindhu.karnataka.gov.in/",
      isActive: true
    }

  ];

  for (const scheme of schemes) {

    const exists = await prisma.scheme.findFirst({
      where: { name: scheme.name }
    });

    if (!exists) {
      await prisma.scheme.create({
        data: scheme
      });
    }

  }

  console.log("ok");

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });