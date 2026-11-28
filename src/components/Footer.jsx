// ============================================================
//  FOOTER — Alan Vargas · CV
// ============================================================

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-4">
      {/* Línea de acento inferior */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-500/40 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">

        {/* Firma */}
        <p className="text-sm text-gray-400">
          © {year}{' '}
          <span className="text-gray-300 font-medium">Alan Vargas</span>
          {' '}— Todos los derechos reservados.
        </p>

        {/* Nota de stack */}
        <p className="text-sm text-gray-500 flex items-center gap-1.5">
          Hecho con
          <span className="text-sky-500">React</span>
          +
          <span className="text-cyan-600">Tailwind CSS</span>
        </p>

      </div>
    </footer>
  )
}
