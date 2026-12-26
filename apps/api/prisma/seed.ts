import { BuyerType, PrismaClient, Role, SellerType } from "@prisma/client";
import * as argon2 from "argon2";

const prisma = new PrismaClient();

async function ensureBuyer(phone: string, name: string, role: BuyerType) {
  const user = await prisma.user.upsert({
    where: { phone },
    update: { displayName: name, status: "active" },
    create: {
      phone,
      displayName: name,
      roles: { create: { role: role as Role } },
    },
  });
  const hasRole = await prisma.userRole.findFirst({ where: { userId: user.id, role: role as Role } });
  if (!hasRole) await prisma.userRole.create({ data: { userId: user.id, role: role as Role } });
  const buyer = await prisma.buyerProfile.upsert({
    where: { userId: user.id },
    update: { displayName: name, buyerType: role },
    create: { userId: user.id, buyerType: role, displayName: name, cart: { create: {} } },
  });
  if (role === "farmer") {
    await prisma.farmerProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        buyerProfileId: buyer.id,
        farmerCode: `FARM-${phone.slice(-4)}`,
        village: "Rampur",
        district: "Meerut",
        state: "Uttar Pradesh",
      },
    });
  }
}

async function ensureSeller(phone: string, name: string, type: SellerType) {
  const user = await prisma.user.upsert({
    where: { phone },
    update: { displayName: name, status: "active" },
    create: {
      phone,
      displayName: name,
      roles: { create: { role: type as Role } },
    },
  });
  const hasRole = await prisma.userRole.findFirst({ where: { userId: user.id, role: type as Role } });
  if (!hasRole) await prisma.userRole.create({ data: { userId: user.id, role: type as Role } });
  const profile = {
    legalName: name,
    sellerType: type,
    status: "approved" as const,
    tradeName: name,
    gstin: `09AABCU${phone.slice(-4)}F1Z5`,
    pan: `AABCU${phone.slice(-4)}F`,
    entityType: type === "manufacturer" ? "company" : type === "distributor" ? "partnership" : "proprietorship",
    contactPerson: name,
    businessAddress: "Mandi Road, Agri Market Yard",
    city: "Meerut",
    state: "Uttar Pradesh",
    pincode: "250001",
    licenceNumber: `AGRI-${phone.slice(-4)}`,
  };
  return prisma.sellerBusiness.upsert({
    where: { ownerUserId: user.id },
    update: profile,
    create: { ownerUserId: user.id, ...profile },
  });
}

async function ensureProduct(
  sellerBusinessId: string,
  categoryId: string,
  product: {
    name: string;
    description: string;
    unit: string;
    moq: number;
    basePricePaise: number;
    quantity: number;
    bulkMin?: number;
    bulkPricePaise?: number;
  },
) {
  const existing = await prisma.product.findFirst({
    where: { sellerBusinessId, name: product.name },
  });
  if (existing) {
    await prisma.product.update({
      where: { id: existing.id },
      data: {
        description: product.description,
        status: product.quantity > 0 ? "live" : existing.status,
        deletedAt: null,
      },
    });
    await prisma.inventoryLot.upsert({
      where: { productId: existing.id },
      update: { quantityAvailable: product.quantity },
      create: { productId: existing.id, quantityAvailable: product.quantity },
    });
    return;
  }
  await prisma.product.create({
    data: {
      sellerBusinessId,
      categoryId,
      name: product.name,
      description: product.description,
      unit: product.unit,
      moq: product.moq,
      basePricePaise: product.basePricePaise,
      status: "live",
      inventory: { create: { quantityAvailable: product.quantity } },
      priceTiers:
        product.bulkMin && product.bulkPricePaise
          ? { create: { minQty: product.bulkMin, unitPricePaise: product.bulkPricePaise } }
          : undefined,
    },
  });
}

async function main() {
  const categories = [
    ["Seeds", "seeds"],
    ["Fertilizers", "fertilizers"],
    ["Crop Protection", "crop-protection"],
    ["Farm Equipment", "farm-equipment"],
    ["Irrigation", "irrigation"],
  ];
  for (const [name, slug] of categories) {
    await prisma.category.upsert({
      where: { slug },
      update: { name, isActive: true },
      create: { name, slug },
    });
  }
  const cats = Object.fromEntries((await prisma.category.findMany()).map((c) => [c.slug, c.id]));

  const passwordHash = await argon2.hash("Admin@12345");
  const admin = await prisma.user.upsert({
    where: { phone: "9999999999" },
    update: { passwordHash, displayName: "KrishiGateway Admin", status: "active" },
    create: {
      phone: "9999999999",
      displayName: "KrishiGateway Admin",
      passwordHash,
      roles: { create: { role: "admin" } },
    },
  });
  const hasRole = await prisma.userRole.findFirst({ where: { userId: admin.id, role: "admin" } });
  if (!hasRole) await prisma.userRole.create({ data: { userId: admin.id, role: "admin" } });

  await ensureBuyer("9000000004", "Demo Farmer", "farmer");
  await ensureBuyer("9000000005", "Demo Distributor Buyer", "distributor");
  await ensureBuyer("9000000006", "Demo Retailer Buyer", "retailer");
  await ensureBuyer("9000000007", "Demo Micro Entrepreneur", "micro_entrepreneur");

  const mills = await ensureSeller("9000000001", "GreenHarvest Mills", "manufacturer");
  const distro = await ensureSeller("9000000002", "AgriLink Distributors", "distributor");
  const retail = await ensureSeller("9000000003", "VillageMart Retail", "retailer");
  const seedsCo = await ensureSeller("9000000008", "Narmada Seed Co", "manufacturer");
  const drip = await ensureSeller("9000000009", "JalDhara Irrigation", "distributor");
  const punjab = await ensureSeller("9000000010", "Punjab Agro Inputs", "manufacturer");
  const sahyadri = await ensureSeller("9000000011", "Sahyadri Crop Care", "manufacturer");
  const deccan = await ensureSeller("9000000012", "Deccan Farm Tools", "distributor");
  const kisan = await ensureSeller("9000000013", "KisanMitra Retail", "retailer");
  const ganga = await ensureSeller("9000000014", "Ganga Bio Organics", "manufacturer");

  const catalog: Array<[string, string, Parameters<typeof ensureProduct>[2]]> = [
    [mills.id, cats.seeds, { name: "HD-2967 Wheat Seed", description: "Certified wheat seed for irrigated plains.", unit: "kg", moq: 10, basePricePaise: 6200, quantity: 400, bulkMin: 50, bulkPricePaise: 5800 }],
    [mills.id, cats.fertilizers, { name: "DAP 18-46-0", description: "Basal fertilizer for cereals and pulses.", unit: "bag", moq: 2, basePricePaise: 145000, quantity: 80, bulkMin: 10, bulkPricePaise: 139000 }],
    [mills.id, cats["crop-protection"], { name: "Neem Oil Concentrate", description: "Botanical spray for sucking pests.", unit: "litre", moq: 1, basePricePaise: 42000, quantity: 60 }],
    [seedsCo.id, cats.seeds, { name: "Pusa Basmati Paddy", description: "Aromatic paddy seed for nursery sowing.", unit: "kg", moq: 5, basePricePaise: 8900, quantity: 250, bulkMin: 25, bulkPricePaise: 8400 }],
    [seedsCo.id, cats.seeds, { name: "Hybrid Tomato Seed", description: "High-yield tomato hybrid for open fields.", unit: "pack", moq: 1, basePricePaise: 35000, quantity: 90 }],
    [seedsCo.id, cats.fertilizers, { name: "Vermicompost 25kg", description: "Farm-ready compost for vegetable beds.", unit: "bag", moq: 2, basePricePaise: 28000, quantity: 120 }],
    [distro.id, cats.fertilizers, { name: "Urea 45kg", description: "Nitrogen fertilizer for top dressing.", unit: "bag", moq: 1, basePricePaise: 32000, quantity: 150, bulkMin: 20, bulkPricePaise: 30500 }],
    [distro.id, cats["crop-protection"], { name: "Imidacloprid 17.8 SL", description: "Systemic insecticide for sucking pests.", unit: "bottle", moq: 1, basePricePaise: 54000, quantity: 70 }],
    [distro.id, cats.irrigation, { name: "16mm Drip Lateral", description: "Inline drip lateral for vegetable rows.", unit: "roll", moq: 1, basePricePaise: 185000, quantity: 40 }],
    [drip.id, cats.irrigation, { name: "Venturi Fertigation Kit", description: "Injector kit for drip fertigation.", unit: "set", moq: 1, basePricePaise: 265000, quantity: 18 }],
    [drip.id, cats.irrigation, { name: "Rain Pipe 40mm", description: "Spray rain pipe for nurseries and lawns.", unit: "roll", moq: 1, basePricePaise: 98000, quantity: 35 }],
    [drip.id, cats["farm-equipment"], { name: "Knapsack Sprayer 16L", description: "Manual sprayer for crop protection.", unit: "piece", moq: 1, basePricePaise: 175000, quantity: 22 }],
    [retail.id, cats["farm-equipment"], { name: "Hand Hoe with Handle", description: "Everyday weeding tool for small plots.", unit: "piece", moq: 1, basePricePaise: 28000, quantity: 45 }],
    [retail.id, cats.seeds, { name: "Kitchen Garden Seed Kit", description: "Assorted vegetable seeds for homestead plots.", unit: "kit", moq: 1, basePricePaise: 19900, quantity: 75 }],
    [retail.id, cats.fertilizers, { name: "Seaweed Extract 1L", description: "Biostimulant for flowering and fruit set.", unit: "bottle", moq: 1, basePricePaise: 46000, quantity: 50 }],
    [retail.id, cats["crop-protection"], { name: "Sticky Trap Pack", description: "Yellow and blue traps for flying insects.", unit: "pack", moq: 1, basePricePaise: 15000, quantity: 100 }],
    [mills.id, cats["farm-equipment"], { name: "Seed Drill Spares Kit", description: "Wear parts for tractor seed drills.", unit: "kit", moq: 1, basePricePaise: 220000, quantity: 12 }],
    [distro.id, cats.seeds, { name: "Mustard Seed RH-749", description: "Popular mustard variety for rabi sowing.", unit: "kg", moq: 2, basePricePaise: 11000, quantity: 180 }],
    [punjab.id, cats.seeds, { name: "PBW-725 Wheat Seed", description: "High-tillering wheat seed for north-west plains.", unit: "kg", moq: 10, basePricePaise: 6400, quantity: 320, bulkMin: 40, bulkPricePaise: 6000 }],
    [punjab.id, cats.seeds, { name: "Hybrid Maize Seed", description: "Single-cross maize for grain and fodder.", unit: "kg", moq: 4, basePricePaise: 28000, quantity: 140, bulkMin: 20, bulkPricePaise: 26500 }],
    [punjab.id, cats.fertilizers, { name: "MOP 50kg", description: "Muriate of potash for fruit and tuber crops.", unit: "bag", moq: 1, basePricePaise: 168000, quantity: 55, bulkMin: 8, bulkPricePaise: 161000 }],
    [punjab.id, cats["farm-equipment"], { name: "Tractor Trolley Pin Set", description: "Hardened hitch pins for daily haulage.", unit: "set", moq: 1, basePricePaise: 89000, quantity: 28 }],
    [sahyadri.id, cats["crop-protection"], { name: "Copper Oxychloride 50 WP", description: "Contact fungicide for blight and leaf spot.", unit: "kg", moq: 1, basePricePaise: 62000, quantity: 64 }],
    [sahyadri.id, cats["crop-protection"], { name: "Emamectin Benzoate 5 SG", description: "Larvicide for fruit borers and caterpillars.", unit: "pack", moq: 1, basePricePaise: 48000, quantity: 72 }],
    [sahyadri.id, cats.seeds, { name: "Chilli Hybrid Seed", description: "Pungent chilli hybrid for irrigated beds.", unit: "pack", moq: 1, basePricePaise: 41000, quantity: 80 }],
    [sahyadri.id, cats.fertilizers, { name: "NPK 19-19-19", description: "Water-soluble feed for drip and foliar use.", unit: "kg", moq: 1, basePricePaise: 14500, quantity: 200, bulkMin: 25, bulkPricePaise: 13200 }],
    [deccan.id, cats["farm-equipment"], { name: "Battery Sprayer 18L", description: "Rechargeable sprayer for orchard rows.", unit: "piece", moq: 1, basePricePaise: 345000, quantity: 16 }],
    [deccan.id, cats["farm-equipment"], { name: "Garden Secateur", description: "Bypass pruner for vines and nursery stock.", unit: "piece", moq: 1, basePricePaise: 42000, quantity: 50 }],
    [deccan.id, cats.irrigation, { name: "Disc Filter 2 inch", description: "Primary filter for drip head units.", unit: "piece", moq: 1, basePricePaise: 215000, quantity: 20 }],
    [deccan.id, cats.irrigation, { name: "HDPE Pipe 63mm", description: "Mainline pipe for farm water distribution.", unit: "roll", moq: 1, basePricePaise: 390000, quantity: 14 }],
    [kisan.id, cats.seeds, { name: "Coriander Seed Pack", description: "Aromatic coriander for kitchen and market plots.", unit: "pack", moq: 1, basePricePaise: 8500, quantity: 110 }],
    [kisan.id, cats.fertilizers, { name: "Bone Meal 5kg", description: "Slow phosphorus source for flowering crops.", unit: "bag", moq: 1, basePricePaise: 24000, quantity: 70 }],
    [kisan.id, cats["crop-protection"], { name: "Pheromone Trap Combo", description: "Lure traps for fruit fly and bollworm.", unit: "pack", moq: 1, basePricePaise: 32000, quantity: 48 }],
    [kisan.id, cats["farm-equipment"], { name: "Khurpi Weeder Set", description: "Two-piece hand weeder set for vegetable beds.", unit: "set", moq: 1, basePricePaise: 19000, quantity: 60 }],
    [ganga.id, cats.fertilizers, { name: "Neem Cake 25kg", description: "Organic cake for soil health and nematode care.", unit: "bag", moq: 2, basePricePaise: 54000, quantity: 90, bulkMin: 10, bulkPricePaise: 51000 }],
    [ganga.id, cats.fertilizers, { name: "Bio NPK Consortium", description: "Microbial consortium for seed and soil application.", unit: "litre", moq: 1, basePricePaise: 38000, quantity: 66 }],
    [ganga.id, cats["crop-protection"], { name: "Trichoderma Viride", description: "Bio-fungicide for seed treatment and drenching.", unit: "kg", moq: 1, basePricePaise: 29000, quantity: 84 }],
    [ganga.id, cats.seeds, { name: "Organic Moong Seed", description: "Green gram seed for short-duration pulses.", unit: "kg", moq: 4, basePricePaise: 12500, quantity: 160, bulkMin: 20, bulkPricePaise: 11800 }],
    [drip.id, cats.irrigation, { name: "Drip Joiner Pack", description: "Straight joiners and end caps for 16mm laterals.", unit: "pack", moq: 1, basePricePaise: 26000, quantity: 95 }],
    [mills.id, cats.fertilizers, { name: "Zinc Sulphate 21%", description: "Micronutrient for zinc-deficient cereal soils.", unit: "kg", moq: 5, basePricePaise: 7800, quantity: 210, bulkMin: 25, bulkPricePaise: 7200 }],
  ];

  for (const [sellerId, categoryId, product] of catalog) {
    await ensureProduct(sellerId, categoryId, product);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
