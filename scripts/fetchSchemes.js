import axios from "axios";
import fs from "fs";

async function fetchSchemes() {

  try {

    let allSchemes = [];

    let from = 0;
    const size = 100;

    while (allSchemes.length < 200) {

      const url =
        `https://api.myscheme.gov.in/search/v6/schemes?lang=en&q=[]&keyword=&sort=&from=${from}&size=${size}`;

      const response = await axios.get(url, {

        headers: {

          "accept":
            "application/json, text/plain, */*",

          "accept-language":
            "en-US,en;q=0.9",

          "origin":
            "https://www.myscheme.gov.in",

          "referer":
            "https://www.myscheme.gov.in/",

          "sec-ch-ua":
            "\"Chromium\";v=\"148\", \"Google Chrome\";v=\"148\", \"Not/A)Brand\";v=\"99\"",

          "sec-ch-ua-mobile":
            "?0",

          "sec-ch-ua-platform":
            "\"Windows\"",

          "sec-fetch-dest":
            "empty",

          "sec-fetch-mode":
            "cors",

          "sec-fetch-site":
            "same-site",

          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",

          "x-api-key":
            "tYTy5eEhlu9rFjyxuCr7ra7ACp4dv1RH8gWuHTDc"

        }

      });

      const items =
        response.data?.data?.hits?.items || [];

      if (!items.length) {
        break;
      }

      allSchemes.push(...items);

      console.log(
        `Fetched ${allSchemes.length} schemes`
      );

      from += size;

    }

    fs.writeFileSync(
      "rawSchemes.json",
      JSON.stringify(allSchemes, null, 2)
    );

    console.log(
      "✅ rawSchemes.json created"
    );

  } catch (err) {

    console.error(
      err.response?.data || err.message
    );

  }

}

fetchSchemes();