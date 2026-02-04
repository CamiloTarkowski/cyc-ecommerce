"use client";

import { useCart } from "@/context/CartContext";

type Props = {
  product: {
    id: number;
    name: string;
    price: number;
  };
};

export default function AddToCartButton({ product }: Props) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => addItem(product)}
      className="mt-4 w-full bg-teal-900 text-white py-2 rounded-md hover:bg-teal-800 transition"
    >
      Agregar al carrito
    </button>
  );
}
    