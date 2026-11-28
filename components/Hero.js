export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-10rem] h-[22rem] w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-24 sm:py-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Proyecto de practica
        </p>

        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          Una landing que construimos entre tres,
          <span className="text-muted"> una rama a la vez.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Mergestack es un estudio digital imaginario. Lo real es el ejercicio:
          cada integrante crea su modulo en su propia rama, abre un pull request
          y lo integra a <code className="font-mono text-foreground">main</code>.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#equipo"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Ver el equipo
          </a>
          <a
            href="https://github.com"
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-muted hover:text-foreground"
          >
            Repositorio
          </a>
        </div>
      </div>
    </section>
  );
}
