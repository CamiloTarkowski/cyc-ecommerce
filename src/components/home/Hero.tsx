import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gray-50 text-gray-800 py-20 px-8 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Uniformes escolares de calidad
      </h1>

      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
        Confección, reparación y venta de ropa escolar.
        Calidad, durabilidad y compromiso con cada prenda.
      </p>

      <Link
        href="/productos"
        className="inline-block bg-black text-white px-6 py-3 rounded-md"
      >
        Ver productos
      </Link>
    </section>
  );
}
