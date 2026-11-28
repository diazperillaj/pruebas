import Hero from "@/components/Hero";
import Equipo from "@/components/Equipo";

/* =============================================================
   IMPORTS DE LOS MODULOS
   Cada integrante descomenta (o escribe) SOLO su propia linea.
   ============================================================= */

// import Servicios from "@/components/sections/Servicios";

// import Contacto from "@/components/sections/Contacto";

// import Testimonios from "@/components/sections/Testimonios";

export default function Home() {
  return (
    <>
      <Hero />

      <Equipo />

      {/* ----------------------------------------------------------
          ESPACIO 1 — Modulo "Servicios"
          Responsable: Integrante 1
          Aqui va:  <Servicios />
      ---------------------------------------------------------- */}

      {/* ----------------------------------------------------------
          ESPACIO 2 — Modulo "Contacto"
          Responsable: Integrante 2
          Aqui va:  <Contacto />
      ---------------------------------------------------------- */}

      {/* ----------------------------------------------------------
          ESPACIO 3 — Modulo "Testimonios"
          Responsable: Integrante 3
          Aqui va:  <Testimonios />
      ---------------------------------------------------------- */}
    </>
  );
}
