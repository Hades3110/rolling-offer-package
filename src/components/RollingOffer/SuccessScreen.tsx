"use client";

import { motion } from "framer-motion";
import type { OfferItem } from "../../types";

interface SuccessScreenProps {
  item: OfferItem;
  onCollect: () => void;
}

export function SuccessScreen({ item, onCollect }: SuccessScreenProps) {
  return (
    <motion.div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.75)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onCollect}
    >
      <motion.div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          padding: "32px",
          margin: "0 16px",
          background: "#1a1a1a",
          borderRadius: "20px",
          border: "2px solid #6DEB46",
          maxWidth: "360px",
          width: "100%",
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            position: "relative",
            width: "120px",
            height: "120px",
            borderRadius: "16px",
            background: "#FFF3CF",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.productName}
              style={{ width: "100%", height: "100%", objectFit: "contain", padding: "12px" }}
            />
          ) : (
            <span style={{ fontSize: "48px" }}>🎁</span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              fontWeight: 800,
              fontFamily: "var(--font-open-sans, 'Open Sans', sans-serif)",
              color: "#9ca3af",
              lineHeight: "100%",
              margin: 0,
            }}
          >
            YOU GOT
          </p>
          <h2
            style={{
              fontSize: "28px",
              fontFamily: "var(--font-lilita, 'Lilita One', cursive)",
              fontWeight: 400,
              color: "#FED245",
              textShadow: "0 2px 0 #B4161A",
              margin: 0,
            }}
          >
            {item.productName}
          </h2>
        </div>

        <button
          onClick={onCollect}
          style={{
            width: "100%",
            height: "52px",
            borderRadius: "10.8px",
            background: "linear-gradient(180deg, #6DEB46 0%, #44992A 100%)",
            boxShadow: "inset 0 0 5.4px rgba(255,255,255,0.8), 0 4px 0 #007300",
            fontSize: "20px",
            fontFamily: "var(--font-lilita, 'Lilita One', cursive)",
            fontWeight: 400,
            color: "#FFFFFF",
            textShadow: "0 0 1.8px #000",
            border: "none",
            cursor: "pointer",
          }}
        >
          Collect!
        </button>
      </motion.div>
    </motion.div>
  );
}
