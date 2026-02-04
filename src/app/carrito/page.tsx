"use client";

import { useCart } from "@/context/CartContext";
const { items, removeItem, clearCart, increaseQuantity, decreaseQuantity } =
  useCart();

export default function CartPage() {
  const { items, removeItem, clearCart } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">
          Tu carrito está vacío 🛒
        </h1>
        <p className="text-gray-600">
          Agrega productos para continuar.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold mb-8">
        Carrito de compras
      </h1>

      {/* Lista de productos */}
      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b pb-4"
          >
            <div>
              <h2 className="font-medium">{item.name}</h2>
              <p className="text-sm text-gray-600">
                ${item.price.toLocaleString("es-CL")} × {item.quantity}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p className="font-semibold">
                ${(item.price * item.quantity).toLocaleString("es-CL")}
              </p>

              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 hover:underline text-sm"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Resumen */}
      <div className="mt-10 flex justify-between items-center border-t pt-6">
        <button
          onClick={clearCart}
          className="text-sm text-gray-500 hover:underline"
        >
          Vaciar carrito
        </button>

        <div className="text-right">
          <p className="text-lg font-semibold">
            Total: ${total.toLocaleString("es-CL")}
          </p>
          <button className="mt-4 bg-teal-900 text-white px-6 py-2 rounded-md hover:bg-teal-800 transition">
            Continuar compra
          </button>
        </div>
      </div>
    </div>
  );
}
