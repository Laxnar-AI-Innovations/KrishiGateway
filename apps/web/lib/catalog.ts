export type Category = { id: string; name: string; slug?: string };

export type Product = {
  id: string;
  name: string;
  description?: string;
  unit: string;
  moq: string;
  basePricePaise: number;
  inventory?: { quantityAvailable: string };
  priceTiers?: { minQty: string; unitPricePaise: number }[];
  category: { id?: string; name: string };
  seller: { id?: string; legalName: string; sellerType: string };
  images?: { documentId: string }[];
};

export const catalogImages: Record<string, string> = {
  "HD-2967 Wheat Seed": "/catalog/wheat-seed.jpg",
  "PBW-725 Wheat Seed": "/catalog/wheat-seed.jpg",
  "Pusa Basmati Paddy": "/catalog/paddy-seed.jpg",
  "Mustard Seed RH-749": "/catalog/mustard-seed.jpg",
  "Hybrid Maize Seed": "/catalog/maize-seed.jpg",
  "Organic Moong Seed": "/catalog/wheat-seed.jpg",
  "Hybrid Tomato Seed": "/catalog/seed-packets.jpg",
  "Kitchen Garden Seed Kit": "/catalog/seed-packets.jpg",
  "Chilli Hybrid Seed": "/catalog/seed-packets.jpg",
  "Coriander Seed Pack": "/catalog/seed-packets.jpg",
  "DAP 18-46-0": "/catalog/dap-fertilizer.jpg",
  "Urea 45kg": "/catalog/urea-bag.jpg",
  "MOP 50kg": "/catalog/urea-bag.jpg",
  "Vermicompost 25kg": "/catalog/vermicompost.jpg",
  "Neem Cake 25kg": "/catalog/vermicompost.jpg",
  "Bone Meal 5kg": "/catalog/vermicompost.jpg",
  "NPK 19-19-19": "/catalog/npk-fertilizer.jpg",
  "Zinc Sulphate 21%": "/catalog/npk-fertilizer.jpg",
  "Seaweed Extract 1L": "/catalog/seaweed-extract.jpg",
  "Bio NPK Consortium": "/catalog/seaweed-extract.jpg",
  "Neem Oil Concentrate": "/catalog/neem-oil.jpg",
  "Imidacloprid 17.8 SL": "/catalog/pesticide-bottle.jpg",
  "Copper Oxychloride 50 WP": "/catalog/pesticide-bottle.jpg",
  "Emamectin Benzoate 5 SG": "/catalog/pesticide-bottle.jpg",
  "Trichoderma Viride": "/catalog/pesticide-bottle.jpg",
  "Sticky Trap Pack": "/catalog/sticky-traps.jpg",
  "Pheromone Trap Combo": "/catalog/sticky-traps.jpg",
  "Knapsack Sprayer 16L": "/catalog/knapsack-sprayer.jpg",
  "Battery Sprayer 18L": "/catalog/battery-sprayer.jpg",
  "Hand Hoe with Handle": "/catalog/hand-hoe.jpg",
  "Khurpi Weeder Set": "/catalog/hand-hoe.jpg",
  "Garden Secateur": "/catalog/hand-hoe.jpg",
  "Seed Drill Spares Kit": "/catalog/hand-hoe.jpg",
  "Tractor Trolley Pin Set": "/catalog/hand-hoe.jpg",
  "16mm Drip Lateral": "/catalog/drip-lateral.jpg",
  "Venturi Fertigation Kit": "/catalog/venturi-kit.jpg",
  "Drip Joiner Pack": "/catalog/venturi-kit.jpg",
  "Disc Filter 2 inch": "/catalog/venturi-kit.jpg",
  "Rain Pipe 40mm": "/catalog/rain-pipe.jpg",
  "HDPE Pipe 63mm": "/catalog/hdpe-pipe.jpg",
};

export const categoryCopy: Record<string, { blurb: string; tone: string }> = {
  Seeds: { blurb: "Certified seed for rabi, kharif, and kitchen plots", tone: "from-emerald-100 to-lime-50" },
  Fertilizers: { blurb: "Basal, top-dress, and organic nutrition", tone: "from-lime-100 to-emerald-50" },
  "Crop Protection": { blurb: "Sprays, traps, and field defence", tone: "from-teal-100 to-emerald-50" },
  "Farm Equipment": { blurb: "Tools and spares for daily farm work", tone: "from-green-100 to-stone-50" },
  Irrigation: { blurb: "Drip, rain pipe, and fertigation kits", tone: "from-cyan-100 to-emerald-50" },
};
