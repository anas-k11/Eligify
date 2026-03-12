import { prisma } from "../src/lib/prisma.js";
import bcrypt from "bcryptjs";

async function main() {
    const adminEmail = "admin@schemesetu.com";
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await prisma.user.create({
        data: {
        name: "Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "ADMIN",
        isVerified: true
        }
    });

    console.log("Admin created successfully");
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });