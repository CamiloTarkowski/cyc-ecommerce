import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-teal-900 text-white shadow-md border-b border-teal-800">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <ul className="flex h-12 items-center justify-between text-sm text-gray-200">

          {/* Logo */}
          <li>
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="Logo"
                width={18}
                height={18}
                className="opacity-90 hover:opacity-100 transition"
              />
            </Link>
          </li>

          {/* Links */}
          <div className="hidden md:flex gap-6">
            <NavItem href="/tienda">Tienda</NavItem>
            <NavItem href="/uniformes">Uniformes</NavItem>
            <NavItem href="/colegios">Colegios</NavItem>
            <NavItem href="/ofertas">Ofertas</NavItem>
            <NavItem href="/contacto">Contacto</NavItem>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-4">
            <NavIcon href="/buscar">🔍</NavIcon>
            <NavIcon href="/carrito">🛒</NavIcon>
          </div>

        </ul>
      </nav>
    </header>
  );
}

/* ===== Subcomponentes ===== */

function NavItem({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-gray-300 hover:text-white transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}

function NavIcon({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-gray-300 hover:text-white transition"
    >
      {children}
    </Link>
  );
}
