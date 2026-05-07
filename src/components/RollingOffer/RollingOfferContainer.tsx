"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useRollingOffer } from "../../hooks/useRollingOffer";
import { RollingOffer } from "./RollingOffer";
import { SuccessScreen } from "./SuccessScreen";
import type { OfferItem } from "../../types";

const INITIAL_OFFERS: Omit<OfferItem, "status">[] = [
  { id: "1", productName: "Sword", imageUrl: "", quantity: 1 },
  { id: "2", productName: "Shield", imageUrl: "", quantity: 2 },
  { id: "3", productName: "Potion", imageUrl: "", quantity: 5 },
  { id: "4", productName: "Helmet", imageUrl: "", quantity: 1 },
  { id: "5", productName: "Boots", imageUrl: "", quantity: 3 },
  { id: "6", productName: "Ring", imageUrl: "", quantity: 1 },
];

interface RollingOfferContainerProps {
  initialOffers?: Omit<OfferItem, "status">[];
  endsAt?: Date | string;
}

export function RollingOfferContainer({
  initialOffers = INITIAL_OFFERS,
  endsAt,
}: RollingOfferContainerProps) {
  const { offers, collect } = useRollingOffer(initialOffers);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const pendingItem = pendingId ? offers.find((o) => o.id === pendingId) : undefined;

  function handleConfirm() {
    if (pendingId) collect(pendingId);
    setPendingId(null);
  }

  return (
    <>
      <RollingOffer offers={offers} onCollect={setPendingId} endsAt={endsAt} />
      <AnimatePresence>
        {pendingItem && (
          <SuccessScreen key={pendingItem.id} item={pendingItem} onCollect={handleConfirm} />
        )}
      </AnimatePresence>
    </>
  );
}
