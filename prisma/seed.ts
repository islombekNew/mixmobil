import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Boshlang'ich ma'lumotlar yaratilmoqda...");

  // --- Filial 1 ---
  const branch1 = await prisma.branch.upsert({
    where: { id: "branch-1" },
    update: {},
    create: {
      id: "branch-1",
      name: "Mix Mobile — Markaziy filial",
      address: "Namangan sh., Atabekov ko'chasi 12",
      phoneNumber: "+998901234567",
    },
  });

  // --- Owner ---
  const ownerPasswordHash = await bcrypt.hash("owner123", 10);
  const owner = await prisma.user.upsert({
    where: { login: "owner" },
    update: {},
    create: {
      name: "Aziz Karimov",
      login: "owner",
      passwordHash: ownerPasswordHash,
      role: "OWNER",
      branchId: null,
    },
  });

  // --- Seller ---
  const sellerPasswordHash = await bcrypt.hash("seller123", 10);
  const seller = await prisma.user.upsert({
    where: { login: "seller1" },
    update: {},
    create: {
      name: "Dilshod Yusupov",
      login: "seller1",
      passwordHash: sellerPasswordHash,
      role: "SELLER",
      branchId: branch1.id,
    },
  });

  // --- Namuna telefon ---
  await prisma.phone.upsert({
    where: { imei: "356789012345671" },
    update: {},
    create: {
      model: "iPhone 13",
      brand: "Apple",
      color: "Ko'k",
      storageGB: 128,
      imei: "356789012345671",
      condition: "NEW",
      costPrice: 5800000,
      salePrice: 6500000,
      status: "IN_STOCK",
      branchId: branch1.id,
      addedById: seller.id,
    },
  });

  console.log("✅ Tayyor!");
  console.log(`   Owner: login="owner", parol="owner123"`);
  console.log(`   Seller: login="seller1", parol="seller123"`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
