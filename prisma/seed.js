import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@example.com";
  const adminPassword = "Admin123!";

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 10),
      role: "admin",
    },
  });

  const customer = await prisma.customer.create({
    data: {
      name: "Cliente Demo",
      email: "cliente@example.com",
      phone: "+54 11 0000-0000",
      notes: "Seed inicial",
    },
  });

  await prisma.product.createMany({
    data: [
      { sku: "SKU-001", name: "Producto A", price: "100.00", stockOnHand: 10 },
      { sku: "SKU-002", name: "Producto B", price: "250.00", stockOnHand: 3 },
      { sku: "SKU-003", name: "Producto C", price: "75.50", stockOnHand: 0 },
    ],
    skipDuplicates: true,
  });

  console.log("Seed OK");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
