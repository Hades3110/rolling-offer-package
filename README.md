# customers-templates

Framework-agnostic React component library with game-UI components. Currently includes the **Rolling Offer** feature — a progression-based offer chain with animated cards, countdown timer, and collect flow.

---

## Installation

```bash
npm install customers-templates
```

### Peer dependencies

```bash
npm install react react-dom framer-motion
```

| Package | Version |
|---|---|
| `react` | ≥ 18 |
| `react-dom` | ≥ 18 |
| `framer-motion` | ≥ 11 |

### Fonts

Import the stylesheet in your app entry point:

```ts
import "customers-templates/dist/styles.css";
```

This loads Lilita One and Open Sans from Google Fonts and provides the responsive layout rules. Always import it — without it, fonts and layout will not work correctly.

---

## Usage

### Drop-in (with built-in state)

```tsx
import { RollingOfferContainer } from "customers-templates";
import "customers-templates/dist/styles.css";

const offers = [
  { id: "1", productName: "Sword",  imageUrl: "/sword.png",  quantity: 1 },
  { id: "2", productName: "Shield", imageUrl: "/shield.png", quantity: 2 },
  { id: "3", productName: "Potion", imageUrl: "/potion.png", quantity: 5, badge: "HOT" },
];

export default function App() {
  return (
    <RollingOfferContainer
      initialOffers={offers}
      endsAt={new Date(Date.now() + 2 * 60 * 60 * 1000)}
    />
  );
}
```

### Controlled (custom offers + your own state)

```tsx
import { RollingOffer, useRollingOffer } from "customers-templates";
import "customers-templates/dist/styles.css";

const OFFERS = [
  { id: "1", productName: "Sword",  imageUrl: "/sword.png",  quantity: 1 },
  { id: "2", productName: "Shield", imageUrl: "/shield.png", quantity: 2 },
  { id: "3", productName: "Potion", imageUrl: "/potion.png", quantity: 5 },
];

export default function App() {
  const { offers, collect } = useRollingOffer(OFFERS);
  return (
    <RollingOffer
      offers={offers}
      onCollect={collect}
      endsAt="2025-12-31T23:59:59Z"
    />
  );
}
```

---

## API

### `RollingOfferContainer`

Zero-config component. Renders `RollingOffer` + `SuccessScreen` with built-in `useRollingOffer` state.

```tsx
<RollingOfferContainer
  initialOffers={offers}
  endsAt={new Date(Date.now() + 3600 * 1000)}
/>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `initialOffers` | `Omit<OfferItem, "status">[]` | built-in demo list | Ordered list of offers |
| `endsAt` | `Date \| string` | — | Countdown deadline. Timer is hidden when omitted. |

---

### `RollingOffer`

Presentational layout component. You manage state externally.

| Prop | Type | Default | Description |
|---|---|---|---|
| `offers` | `OfferItem[]` | built-in demo list | Controlled offer list with statuses |
| `onCollect` | `(id: string) => void` | — | Called when the user clicks an available card |
| `endsAt` | `Date \| string` | — | Countdown deadline. Timer is hidden when omitted. |

---

### `SuccessScreen`

Full-screen overlay shown after collecting an item.

```tsx
import { AnimatePresence } from "framer-motion";

<AnimatePresence>
  {pendingItem && (
    <SuccessScreen
      key={pendingItem.id}
      item={pendingItem}
      onCollect={() => handleConfirm()}
    />
  )}
</AnimatePresence>
```

| Prop | Type | Description |
|---|---|---|
| `item` | `OfferItem` | The item being confirmed |
| `onCollect` | `() => void` | Called when the user taps "Collect" |

---

### `OfferCard`

Single offer card. Handles idle-pulse animation, locked overlay, and collect click.

| Prop | Type | Description |
|---|---|---|
| `item` | `OfferItem` | The offer item to render |
| `onCollect` | `(id: string) => void` | Optional collect callback |

---

## Hooks

### `useRollingOffer(initialItems)`

Manages sequential unlock logic. First item starts as `"available"`, the rest as `"locked"`. Calling `collect(id)` marks that item `"collected"` and unlocks the next one.

```ts
const { offers, collect } = useRollingOffer([
  { id: "1", productName: "Sword",  imageUrl: "", quantity: 1 },
  { id: "2", productName: "Shield", imageUrl: "", quantity: 2 },
]);

// offers[0].status === "available"
// offers[1].status === "locked"

collect("1");

// offers[0].status === "collected"
// offers[1].status === "available"
```

### `useCountdown(endsAt?)`

Returns a live `"HH:MM:SS"` string, updated every second. Returns `null` when `endsAt` is not provided.

```ts
const countdown = useCountdown("2025-12-31T23:59:59Z");
// "08:14:32"  — updates every second
// null        — when endsAt is omitted
```

---

## Types

```ts
interface OfferItem {
  id: string;
  productName: string;
  imageUrl: string;
  badge?: string;       // optional label shown on the card
  quantity?: number;    // shown as "x3" on the card image
  status: "available" | "locked" | "collected";
}
```

---

## Features

- Responsive layout: horizontal row on desktop (≥ 1280px), 2-column snake on mobile/tablet
- Framer Motion animations: idle pulse, unlock reveal, collected fly-out, SuccessScreen fade + scale
- `layoutId`-based FLIP — cards shift smoothly when a collected item is removed
- Live countdown timer via `useCountdown` hook (`endsAt` prop, hidden when omitted)
- No external icon dependencies — all arrows are inline SVG
- ESM + CJS dual output with TypeScript declarations
- `"use client"` directive in source files and compiled bundle — safe for Next.js App Router

---

## Development

```bash
npm install
npm run build        # Vite library build → dist/
npm run dev          # Watch mode
npm run lint         # ESLint
npm run lint:fix     # ESLint --fix
npm run storybook    # Component explorer at http://localhost:6006
```

### Storybook

The `Interactive` story (`RollingOffer/RollingOfferContainer`) lets you adjust product name, image, badge, quantity, and countdown deadline via Storybook Controls, and includes a "Trigger Collect" button to test the full collect flow.
