"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

import { OfferCard } from "./OfferCard";
import { useCountdown } from "../../hooks/useCountdown";
import type { OfferItem } from "../../types";

const MOCK_OFFERS: OfferItem[] = [
  { id: "1", productName: "Sword", imageUrl: "", status: "available", quantity: 1 },
  { id: "2", productName: "Shield", imageUrl: "", status: "locked", quantity: 2 },
  { id: "3", productName: "Potion", imageUrl: "", status: "locked", quantity: 5 },
  { id: "4", productName: "Helmet", imageUrl: "", status: "locked", quantity: 1 },
  { id: "5", productName: "Boots", imageUrl: "", status: "locked", quantity: 3 },
  { id: "6", productName: "Ring", imageUrl: "", status: "locked", quantity: 1 },
];

interface RollingOfferProps {
  offers?: OfferItem[];
  onCollect?: (id: string) => void;
  endsAt?: Date | string;
}

function ChevronRight() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

const layoutTransition = { duration: 0.4, ease: "easeInOut" as const };
const exitAnim = { opacity: 0, scale: 0.85, transition: { duration: 0.22 } };

export function RollingOffer({ offers = MOCK_OFFERS, onCollect, endsAt }: RollingOfferProps) {
  const countdown = useCountdown(endsAt);
  const visible = offers.filter((o) => o.status !== "collected");

  const snakeRows: OfferItem[][] = [];
  for (let i = 0; i < visible.length; i += 2) {
    snakeRows.push(visible.slice(i, i + 2));
  }

  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 16px",
        background: "#000",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          position: "relative",
          fontFamily: "var(--font-lilita, 'Lilita One', cursive)",
          fontSize: "clamp(2rem, 5vw, 3rem)",
          fontWeight: 400,
          lineHeight: 1,
          userSelect: "none",
          margin: 0,
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            WebkitTextStroke: "6.54px #B4161A",
            color: "#B4161A",
            textShadow: "0 2.31px 0 #370223",
          }}
        >
          Rolling Offer
        </span>
        <span
          style={{
            position: "relative",
            background: "linear-gradient(180deg, #FED245 0%, #FEA901 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Rolling Offer
        </span>
      </h1>

      {countdown !== null && (
        <p
          className="rolling-offer-timer"
          style={{
            color: "#fff",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: 800,
            lineHeight: "100%",
            fontFamily: "var(--font-open-sans, 'Open Sans', sans-serif)",
          }}
        >
          Ends in {countdown}
        </p>
      )}

      <motion.div
        layout
        transition={layoutTransition}
        style={{
          alignItems: "center",
          marginTop: "32px",
          width: "100%",
          maxWidth: "1240px",
          justifyContent: "center",
        }}
        className="rolling-offer-desktop"
      >
        <AnimatePresence initial={false}>
          {visible.flatMap((item, index, arr) => {
            const nodes: React.ReactNode[] = [
              <motion.div
                layout
                layoutId={`desktop-${item.id}`}
                key={item.id}
                style={{ width: "180px", height: "180px", flexShrink: 0 }}
                transition={layoutTransition}
                exit={exitAnim}
              >
                <OfferCard item={item} onCollect={onCollect} />
              </motion.div>,
            ];
            if (index < arr.length - 1) {
              nodes.push(
                <motion.div
                  layout
                  key={`arrow-${item.id}`}
                  style={{ flexShrink: 0 }}
                  transition={layoutTransition}
                >
                  <ChevronRight />
                </motion.div>,
              );
            }
            return nodes;
          })}
        </AnimatePresence>
      </motion.div>

      <div
        style={{
          flexDirection: "column",
          marginTop: "32px",
          width: "100%",
          maxWidth: "384px",
          margin: "32px auto 0",
        }}
        className="rolling-offer-snake"
      >
        {snakeRows.map((row, rowIndex) => {
          const isEven = rowIndex % 2 === 0;
          const hasNextRow = rowIndex < snakeRows.length - 1;

          return (
            <React.Fragment key={rowIndex}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 24px 1fr",
                  alignItems: "center",
                }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {row[0] && (
                    <motion.div
                      layoutId={`snake-${row[0].id}`}
                      key={row[0].id}
                      transition={layoutTransition}
                      exit={exitAnim}
                    >
                      <OfferCard item={row[0]} onCollect={onCollect} />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {row.length > 1 && (isEven ? <ChevronRight /> : <ChevronLeft />)}
                </div>

                <AnimatePresence mode="popLayout" initial={false}>
                  {row[1] && (
                    <motion.div
                      layoutId={`snake-${row[1].id}`}
                      key={row[1].id}
                      transition={layoutTransition}
                      exit={exitAnim}
                    >
                      <OfferCard item={row[1]} onCollect={onCollect} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {hasNextRow && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 24px 1fr" }}>
                  {isEven ? (
                    <>
                      <div />
                      <div />
                      <div style={{ display: "flex", justifyContent: "center" }}>
                        <ChevronDown />
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ display: "flex", justifyContent: "center" }}>
                        <ChevronDown />
                      </div>
                      <div />
                      <div />
                    </>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
