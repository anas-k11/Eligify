import { prisma } from "../src/lib/prisma.js";

async function main() {

  const result = await prisma.scheme.updateMany({
    where: {
      state: null
    },
    data: {
      state: "Pan India"
    }
  });

  console.log(`✅ Updated ${result.count} schemes to Pan India`);

}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });