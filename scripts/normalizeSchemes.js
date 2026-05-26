import fs from "fs";

const rawSchemes = JSON.parse(
  fs.readFileSync("rawSchemes.json")
);

function mapCategory(categories = []) {

  const text =
    categories.join(" ").toLowerCase();

  if (
    text.includes("agriculture")
  ) {
    return "AGRICULTURE";
  }

  if (
    text.includes("education")
  ) {
    return "EDUCATION";
  }

  if (
    text.includes("health")
  ) {
    return "HEALTH";
  }

  if (
    text.includes("employment") ||
    text.includes("skills")
  ) {
    return "EMPLOYMENT";
  }

  if (
    text.includes("housing")
  ) {
    return "HOUSING";
  }

  if (
    text.includes("women")
  ) {
    return "WOMEN_EMPOWERMENT";
  }

  if (
    text.includes("pension")
  ) {
    return "PENSION";
  }

  return "SOCIAL_WELFARE";

}

function detectBenefitType(text = "") {

  const lower = text.toLowerCase();

  if (
    lower.includes("loan")
  ) {
    return "LOAN_SUBSIDY";
  }

  if (
    lower.includes("scholarship")
  ) {
    return "SCHOLARSHIP";
  }

  if (
    lower.includes("pension")
  ) {
    return "PENSION";
  }

  return "SUBSIDY";

}

const normalized = rawSchemes.map((scheme) => {

  const fields = scheme.fields;

  const state =
    fields.beneficiaryState?.[0] === "All"
      ? "Pan India"
      : fields.beneficiaryState?.[0] || "Pan India";

  return {

    name:
      fields.schemeName,

    description:
      fields.briefDescription ||
      "No description available",

    category:
      mapCategory(
        fields.schemeCategory || []
      ),

    state,

    benefitType:
      detectBenefitType(
        fields.briefDescription || ""
      ),

    applicationLink:
      `https://www.myscheme.gov.in/schemes/${fields.slug}`,

    allowedGender:
      fields.gender === "Female"
        ? "FEMALE"
        : undefined,

    disabilityRequired:
      fields.disability === "Yes",

    farmerOnly:
      fields.occupation === "Farmer",

    isActive: true

  };

});

fs.writeFileSync(
  "normalizedSchemes.json",
  JSON.stringify(normalized, null, 2)
);

console.log(
  `✅ ${normalized.length} schemes normalized`
);