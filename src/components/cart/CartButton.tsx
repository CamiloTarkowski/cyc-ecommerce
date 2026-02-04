"use client";

import { useCart } from "@/context/CartContext";

export default function CartButton() {
  const { items } = useCart();

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <button className="relative">
      🛒
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
          {totalItems}
        </span>
      )}
    </button>
  );
}
