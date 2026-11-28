import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="font-mono text-sm font-semibold tracking-tight">
            mergestack
          </span>
        </Link>

        <ul className="flex items-center gap-6 text-sm text-muted">
          {/* ---------------------------------------------------------------
              ZONA COMPARTIDA DEL MENU
              Cada persona agrega AQUI el enlace de su modulo.
              Este archivo es el que usamos a proposito en el Ejercicio 4
              para practicar como resolver un conflicto de merge.
          ---------------------------------------------------------------- */}

          {/* enlace de Servicios */}

          {/* enlace de Contacto */}

          {/* enlace de Testimonios */}

          <li>
            <a
              href="#equipo"
              className="transition-colors hover:text-foreground"
            >
              Equipo de prueba
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
