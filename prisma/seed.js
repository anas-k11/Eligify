import { prisma } from "../src/lib/prisma.js";

import bcrypt from "bcryptjs";


async function main() {
  const adminEmail = "admin@scheme.com";
  const adminPassword = "admin123"; 

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log(" Admin already exists");
    return;
  }

  await prisma.user.create({
    data: {
      name: "Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
      isVerified: true,
      profileCompleted: true,
    },
  });

  console.log("Admin created successfully");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });