import fs from "fs";
import { prisma } from "../src/lib/prisma.js";

const schemes = JSON.parse(
  fs.readFileSync(
    "normalizedSchemes.json"
  )
);

async function main() {

  for (const scheme of schemes) {

    const exists =
      await prisma.scheme.findFirst({
        where: {
          name: scheme.name
        }
      });

    if (!exists) {

      await prisma.scheme.create({
        data: scheme
      });

      console.log(
        `Inserted: ${scheme.name}`
      );

    } else {

      console.log(
        `Skipped: ${scheme.name}`
      );

    }

  }

  console.log(
    "✅ Scheme insertion completed"
  );

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });