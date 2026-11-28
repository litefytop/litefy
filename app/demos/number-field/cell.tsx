"use client";

import { useState } from "react";
import { Card, NumberField } from "@/ui/skins";

const ITEMS = [
  { name: "Espresso", price: 3.5 },
  { name: "Croissant", price: 4.25 },
] as const;

export default function Demo() {
  const [qty, setQty] = useState<Record<(typeof ITEMS)[number]["name"], number>>({
    Espresso: 1,
    Croissant: 2,
  });
  const total = ITEMS.reduce((sum, item) => sum + qty[item.name] * item.price, 0);
  return (
    <Card size="lg" classNames={{ inner: "flex flex-col gap-3" }}>
      {ITEMS.map((item) => (
        <div key={item.name} className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">{item.name}</span>
            <span className="font-mono text-xs">${item.price.toFixed(2)}</span>
          </div>
          <NumberField
            labelLayout="cell"
            positiveInteger
            min={1}
            max={9}
            value={qty[item.name]}
            onValueChange={(v?: number) => setQty((q) => ({ ...q, [item.name]: v ?? 1 }))}
            incrementLabel={`Increase ${item.name} quantity`}
            decrementLabel={`Decrease ${item.name} quantity`}
            aria-label={`${item.name} quantity`}
          />
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-border pt-3">
        <span className="text-sm font-medium">Total</span>
        <span className="font-mono text-sm font-semibold">${total.toFixed(2)}</span>
      </div>
    </Card>
  );
}
