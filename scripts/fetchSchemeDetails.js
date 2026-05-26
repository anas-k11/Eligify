import axios from "axios";
import fs from "fs";

const schemes = JSON.parse(
  fs.readFileSync("rawSchemes.json")
);

async function fetchDetails() {

  try {

    const detailedSchemes = [];

    for (const scheme of schemes) {

      const slug =
        scheme.fields.slug;

      const url =
        `https://api.myscheme.gov.in/schemes/v6/public/schemes?slug=${slug}&lang=en`;

      try {

        const response =
          await axios.get(url, {

            headers: {

              "accept":
                "application/json, text/plain, */*",

              "accept-language":
                "en-US,en;q=0.9",

              "origin":
                "https://www.myscheme.gov.in",

              "referer":
                "https://www.myscheme.gov.in/",

              "user-agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",

              "x-api-key":
                "tYTy5eEhlu9rFjyxuCr7ra7ACp4dv1RH8gWuHTDc"

            }

          });

        detailedSchemes.push(
          response.data
        );

        console.log(
          `Fetched: ${slug}`
        );

      } catch (err) {

        console.log(
          `Failed: ${slug}`
        );

      }

    }

    fs.writeFileSync(
      "detailedSchemes.json",
      JSON.stringify(
        detailedSchemes,
        null,
        2
      )
    );

    console.log(
      "✅ detailedSchemes.json created"
    );

  } catch (err) {

    console.error(err);

  }

}

fetchDetails();