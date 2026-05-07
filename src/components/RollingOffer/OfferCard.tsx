"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import type { OfferItem } from "../../types";

interface OfferCardProps {
  item: OfferItem;
  onCollect?: (id: string) => void;
}

export function OfferCard({ item, onCollect }: OfferCardProps) {
  const isAvailable = item.status === "available";
  const isLocked = item.status === "locked";
  const controls = useAnimation();
  const prevStatusRef = useRef(item.status);

  useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = item.status;

    if (item.status === "available") {
      if (prev === "locked") {
        controls.set({ scale: 0.85, opacity: 0.5 });
        controls
          .start({ scale: 1, opacity: 1, transition: { duration: 0.35, ease: "easeOut" } })
          .then(() => {
            controls.start({
              scale: [1, 1.03, 1],
              transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" },
            });
          });
      } else {
        controls.start({
          scale: [1, 1.03, 1],
          transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" },
        });
      }
    } else {
      controls.stop();
      controls.set({ scale: 1, opacity: 1 });
    }
  }, [item.status, controls]);

  return (
    <motion.div
      animate={controls}
      style={{ aspectRatio: "1 / 1", cursor: isAvailable ? "pointer" : "default" }}
      onClick={() => isAvailable && onCollect?.(item.id)}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: "10.8px",
        }}
      >
        <div
          style={{
            position: "relative",
            flex: "1 1 auto",
            minHeight: "60px",
            overflow: "hidden",
            background: "#FFF3CF",
          }}
        >
          {item.imageUrl && (
            <img
              src={item.imageUrl}
              alt={item.productName}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                padding: "8px",
              }}
            />
          )}

          {item.quantity != null && (
            <span
              style={{
                position: "absolute",
                bottom: "6px",
                right: "6px",
                background: "rgba(0,0,0,0.55)",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 700,
                fontFamily: "var(--font-open-sans, 'Open Sans', sans-serif)",
                lineHeight: 1,
                padding: "2px 5px",
                borderRadius: "4px",
              }}
            >
              x{item.quantity}
            </span>
          )}
        </div>

        <div
          style={{
            height: "36px",
            flexShrink: 0,
            background: "#007300",
            boxShadow: "0 0 3.6px rgba(0,0,0,0.25)",
            borderRadius: "0 0 10.8px 10.8px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              height: "32.4px",
              background: "linear-gradient(180deg, #6DEB46 0%, #44992A 100%)",
              boxShadow: "inset 0 0 5.4px rgba(255,255,255,0.8)",
              borderRadius: "0 0 10.8px 10.8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "3.6px" }}>
              {isLocked && <span style={{ fontSize: "14px", lineHeight: 1 }}>🔒</span>}
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  fontFamily: "var(--font-lilita, 'Lilita One', cursive)",
                  color: "#FFFFFF",
                  lineHeight: "100%",
                  letterSpacing: 0,
                  textShadow: "0 0 1.8px #000000",
                }}
              >
                {item.productName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
