import { useState, useEffect } from "react";

function formatRemaining(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function useCountdown(endsAt?: Date | string): string | null {
  const [display, setDisplay] = useState<string | null>(null);

  useEffect(() => {
    const target = endsAt ? new Date(endsAt).getTime() : null;

    const tick = () => {
      if (!target) {
        setDisplay(null);
        return;
      }
      const remaining = target - Date.now();
      setDisplay(formatRemaining(remaining));
      if (remaining <= 0) clearInterval(id);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  return display;
}
