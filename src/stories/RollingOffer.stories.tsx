import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { RollingOfferContainer } from "../components";
import { RollingOffer } from "../components";
import { SuccessScreen } from "../components";
import { useRollingOffer } from "../hooks/useRollingOffer";
import type { OfferItem } from "../types";

const meta: Meta = {
  title: "RollingOffer/RollingOffer",
  component: RollingOfferContainer,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#000000" }],
    },
  },
  tags: ["autodocs"],
};

export default meta;

export const Default: StoryObj = {
  render: () => <RollingOfferContainer />,
};

interface InteractiveArgs {
  productName: string;
  imageUrl: string;
  badge: string;
  quantity: number;
  endsAt: string;
}

const BASE_OFFERS: Omit<OfferItem, "status">[] = [
  { id: "2", productName: "Shield", imageUrl: "", quantity: 2 },
  { id: "3", productName: "Potion", imageUrl: "", quantity: 5 },
  { id: "4", productName: "Helmet", imageUrl: "", quantity: 1 },
  { id: "5", productName: "Boots", imageUrl: "", quantity: 3 },
  { id: "6", productName: "Ring", imageUrl: "", quantity: 1 },
];

function InteractiveDemo({ productName, imageUrl, badge, quantity, endsAt }: InteractiveArgs) {
  const initialOffers: Omit<OfferItem, "status">[] = [
    { id: "1", productName, imageUrl, badge: badge || undefined, quantity },
    ...BASE_OFFERS,
  ];

  const { offers, collect } = useRollingOffer(initialOffers);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const firstAvailable = offers.find((o) => o.status === "available");
  const pendingItem = pendingId ? offers.find((o) => o.id === pendingId) : undefined;

  function handleConfirm() {
    if (pendingId) collect(pendingId);
    setPendingId(null);
  }

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => firstAvailable && setPendingId(firstAvailable.id)}
        disabled={!firstAvailable}
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 100,
          padding: "10px 20px",
          background: firstAvailable ? "#6DEB46" : "#444",
          color: firstAvailable ? "#000" : "#888",
          fontWeight: 700,
          fontSize: "14px",
          border: "none",
          borderRadius: "8px",
          cursor: firstAvailable ? "pointer" : "not-allowed",
          boxShadow: firstAvailable ? "0 2px 8px rgba(109,235,70,0.4)" : "none",
        }}
      >
        ▶ Trigger Collect
      </button>

      <RollingOffer offers={offers} onCollect={setPendingId} endsAt={endsAt || undefined} />

      <AnimatePresence>
        {pendingItem && (
          <SuccessScreen key={pendingItem.id} item={pendingItem} onCollect={handleConfirm} />
        )}
      </AnimatePresence>
    </div>
  );
}

export const Interactive: StoryObj<InteractiveArgs> = {
  name: "Interactive (Controls + Collect Trigger)",
  args: {
    productName: "Sword",
    imageUrl: "",
    badge: "",
    quantity: 1,
    endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
  },
  argTypes: {
    productName: { control: "text", name: "Product Name" },
    imageUrl: { control: "text", name: "Image URL" },
    badge: { control: "text", name: "Badge" },
    quantity: { control: { type: "number", min: 1, max: 99 }, name: "Quantity" },
    endsAt: { control: "text", name: "Ends At (ISO date)" },
  },
  render: (args) => <InteractiveDemo key={JSON.stringify(args)} {...args} />,
};
