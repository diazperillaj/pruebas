import Section from "@/components/Section";

/**
 * CALENTAMIENTO (Ejercicio 0)
 * Cada integrante reemplaza SOLO su propia linea "nombre" con su nombre real
 * y su "modulo" con el que le toco. Nadie toca las lineas de los demas.
 */
const integrantes = [
  {
    id: 1,
    nombre: "Integrante 1",
    rol: "Frontend",
    modulo: "Servicios",
  },
  {
    id: 2,
    nombre: "Integrante 2",
    rol: "Frontend",
    modulo: "Contacto",
  },
  {
    id: 3,
    nombre: "Integrante 3",
    rol: "Frontend",
    modulo: "Testimonios",
  },
];

export default function Equipo() {
  return (
    <Section
      id="equipo"
      eyebrow="Quienes somos"
      title="El equipo"
      description="Tres personas, tres ramas, tres pull requests. Cada quien es dueno de su modulo."
    >
      <ul className="grid gap-4 sm:grid-cols-3">
        {integrantes.map((persona) => (
          <li
            key={persona.id}
            className="rounded-2xl border border-line bg-surface p-6"
          >
            <p className="font-mono text-xs text-accent">0{persona.id}</p>
            <p className="mt-3 text-lg font-medium">{persona.nombre}</p>
            <p className="mt-1 text-sm text-muted">{persona.rol}</p>
            <p className="mt-4 inline-block rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              {persona.modulo}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
