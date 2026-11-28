const ANIO = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {ANIO} Mergestack. Proyecto de practica.</p>
        <p className="font-mono text-xs">
          hecho con Next.js · git · mucho merge
        </p>
      </div>
    </footer>
  );
}
