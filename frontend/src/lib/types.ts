export type ProductCategory = "DRINKWARE" | "STATIONERY" | "DESK" | "BAGS" | "APPAREL" | "TECH";
export type KitType = "WELCOME_KIT" | "EXECUTIVE" | "HAMPER";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  DRINKWARE: "Drinkware",
  STATIONERY: "Stationery",
  DESK: "Desk gifts",
  BAGS: "Bags",
  APPAREL: "Apparel",
  TECH: "Tech & giveaways",
};

export const KIT_TYPE_LABELS: Record<KitType, string> = {
  WELCOME_KIT: "Welcome kit",
  EXECUTIVE: "Executive gift",
  HAMPER: "Gift hamper",
};

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string | null;
  startingPrice: number;
  minOrderQty: number;
  leadTimeDays: number;
  customizationOptions: string[];
  imageUrl: string | null;
  featured: boolean;
  active: boolean;
  sortOrder: number;
}

export interface GiftKit {
  id: number;
  slug: string;
  name: string;
  kitType: KitType;
  shortDescription: string;
  description: string | null;
  contents: string[];
  startingPrice: number;
  minOrderQty: number;
  leadTimeDays: number;
  imageUrl: string | null;
  active: boolean;
  sortOrder: number;
}

export type QuoteStatus =
  | "NEW" | "CONTACTED" | "QUOTED" | "SAMPLE_SENT" | "ADVANCE_PAID" | "IN_PRODUCTION" | "DELIVERED" | "LOST";

export const QUOTE_STATUSES: QuoteStatus[] = [
  "NEW", "CONTACTED", "QUOTED", "SAMPLE_SENT", "ADVANCE_PAID", "IN_PRODUCTION", "DELIVERED", "LOST",
];

export interface Quote {
  id: number;
  reference: string;
  companyName: string;
  contactName: string;
  designation: string | null;
  email: string;
  phone: string;
  budgetPerUnit: string | null;
  deliveryDate: string | null;
  deliveryLocation: string | null;
  personalization: string | null;
  brandColours: string | null;
  message: string | null;
  logoOriginalName: string | null;
  namesOriginalName: string | null;
  status: QuoteStatus;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
  items: { type: "PRODUCT" | "KIT"; slug: string; name: string; quantity: number }[];
  totalQuantity: number;
}

export function rupees(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}
