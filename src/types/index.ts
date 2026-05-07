export interface OfferItem {
  id: string;
  productName: string;
  imageUrl: string;
  badge?: string;
  quantity?: number;
  status: "available" | "locked" | "collected";
}
