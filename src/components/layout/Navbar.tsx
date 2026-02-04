import Image from "next/image";
import Link from "next/link";
import CartButton from "@/components/cart/CartButton";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-teal-900 text-white shadow-md border-b border-teal-800">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-lg hover:text-teal-200">
          <Image
            src="/images/logo1.png"
            alt="C&C Confecciones"
            width={50}
            height={50}
            priority
          />
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-teal-200">Inicio</Link>
          <Link href="/productos" className="hover:text-teal-200">Productos</Link>
          <Link href="/contacto" className="hover:text-teal-200">Contacto</Link>
          <CartButton />
        </div>
      </nav>
    </header>
  );
}
