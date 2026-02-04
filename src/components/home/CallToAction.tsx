import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-20 px-8 bg-black text-white text-center">
      <h2 className="text-3xl font-bold mb-4">
        Equipa a tus estudiantes con confianza
      </h2>

      <Link
        href="/contacto"
        className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-md"
      >
        Contáctanos
      </Link>
    </section>
  );
}
