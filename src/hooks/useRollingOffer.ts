import { useState, useCallback } from "react";
import type { OfferItem } from "../types";

function initOffers(items: Omit<OfferItem, "status">[]): OfferItem[] {
  return items.map((item, index) => ({
    ...item,
    status: index === 0 ? "available" : "locked",
  }));
}

export function useRollingOffer(initialItems: Omit<OfferItem, "status">[]) {
  const [offers, setOffers] = useState<OfferItem[]>(() => initOffers(initialItems));

  const collect = useCallback((id: string) => {
    setOffers((prev) => {
      const index = prev.findIndex((o) => o.id === id);
      if (index === -1 || prev[index].status !== "available") return prev;

      return prev.map((offer, i) => {
        if (i === index) return { ...offer, status: "collected" };
        if (i === index + 1) return { ...offer, status: "available" };
        return offer;
      });
    });
  }, []);

  return { offers, collect };
}
