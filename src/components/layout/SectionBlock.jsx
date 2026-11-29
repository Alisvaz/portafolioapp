// ============================================================
//  SECTION BLOCK — tarjeta reutilizable para cada bloque
//  Uso: <SectionBlock title="Sobre mí"> ... </SectionBlock>
// ============================================================

export default function SectionBlock({ title, children }) {
  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 transition-colors duration-200 hover:border-gray-700">
      {/* Título de sección con acento izquierdo */}
      <div className="flex items-center gap-3 mb-5">
        <span className="block w-1 h-5 rounded-full bg-sky-400" />
        <h2 className="text-sm font-semibold uppercase tracking-widest text-sky-400">
          {title}
        </h2>
      </div>

      {/* Contenido del bloque */}
      <div>{children}</div>
    </div>
  )
}
