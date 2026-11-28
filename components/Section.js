/**
 * Envoltorio reutilizable para las secciones de la landing.
 * Usalo en tu modulo para que todo se vea consistente.
 *
 * <Section id="servicios" eyebrow="Que hacemos" title="Servicios">
 *   ...tu contenido...
 * </Section>
 */
export default function Section({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-24">
        {eyebrow ? (
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
        ) : null}

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>

        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {description}
          </p>
        ) : null}

        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
