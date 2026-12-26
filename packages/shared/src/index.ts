import { z } from "zod";

export const sellerTypes = ["manufacturer", "distributor", "retailer"] as const;
export const buyerTypes = ["farmer", "micro_entrepreneur", "distributor", "retailer"] as const;
export const roles = [
  "farmer",
  "micro_entrepreneur",
  "distributor",
  "retailer",
  "manufacturer",
  "admin",
  "staff",
] as const;

export type SellerType = (typeof sellerTypes)[number];
export type BuyerType = (typeof buyerTypes)[number];
export type Role = (typeof roles)[number];

export const registerSchema = z.object({
  phone: z.string().min(10).max(15),
  otp: z.string().min(4).max(8),
  role: z.enum(roles),
  accountKind: z.enum(["buyer", "seller"]),
  displayName: z.string().min(2).max(160),
  password: z.string().min(8).optional(),
  email: z.string().email().optional(),
});

export const otpRequestSchema = z.object({
  phone: z.string().min(10).max(15),
  purpose: z.enum(["login", "register"]).default("login"),
});

export const sellerEntityTypes = ["proprietorship", "partnership", "llp", "company", "fpo"] as const;

export const sellerDocumentTypes = [
  {
    id: "gst_certificate",
    label: "GST Registration Certificate",
    hint: "GST certificate issued for this business. Required for marketplace selling.",
  },
  {
    id: "pan_card",
    label: "Business PAN Card",
    hint: "PAN of the firm, company, or proprietor, matching the legal name.",
  },
  {
    id: "signatory_id",
    label: "Authorised signatory ID",
    hint: "Aadhaar or PAN of the owner, partner, or director who signs for the business.",
  },
  {
    id: "cancelled_cheque",
    label: "Cancelled cheque or bank proof",
    hint: "Cancelled cheque or passbook page for the settlement account.",
  },
  {
    id: "address_proof",
    label: "Business address proof",
    hint: "Shop and Establishment certificate, trade licence, rent agreement, or utility bill.",
  },
  {
    id: "agri_licence",
    label: "Agri-input dealer licence",
    hint: "Seed licence, fertilizer licence under FCO, or pesticide/insecticide dealer licence, as applicable.",
  },
] as const;

export const requiredSellerDocumentIds = sellerDocumentTypes.map((item) => item.id);

export const sellerOnboardingSchema = z.object({
  sellerType: z.enum(sellerTypes),
  legalName: z.string().min(2).max(200),
  tradeName: z.string().max(200).optional(),
  gstin: z.string().max(15).optional(),
  pan: z.string().max(10).optional(),
  entityType: z.enum(sellerEntityTypes).optional(),
  contactPerson: z.string().max(160).optional(),
  businessAddress: z.string().max(300).optional(),
  city: z.string().max(80).optional(),
  state: z.string().max(80).optional(),
  pincode: z.string().max(10).optional(),
  licenceNumber: z.string().max(80).optional(),
});

export const cartQuantitySchema = z.object({
  quantity: z.number().positive(),
});

export const bankSchema = z.object({
  accountHolder: z.string().min(2),
  accountNumber: z.string().min(6).max(20),
  ifsc: z.string().min(8).max(11),
});

export const productSchema = z.object({
  categoryId: z.string().uuid(),
  name: z.string().min(2).max(200),
  description: z.string().max(4000).optional(),
  unit: z.string().min(1).max(30),
  moq: z.number().positive(),
  basePricePaise: z.number().int().positive(),
  quantityAvailable: z.number().nonnegative(),
  priceTiers: z
    .array(
      z.object({
        minQty: z.number().positive(),
        unitPricePaise: z.number().int().positive(),
      }),
    )
    .optional(),
});

export const addressSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10).max(15),
  line1: z.string().min(3),
  villageOrCity: z.string().min(2),
  district: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().min(4).max(10),
  landmark: z.string().optional(),
});

export const checkoutSchema = z.object({
  address: addressSchema,
});

export const enquirySchema = z.object({
  sellerBusinessId: z.string().uuid(),
  productId: z.string().uuid().optional(),
  message: z.string().min(5).max(2000),
});
