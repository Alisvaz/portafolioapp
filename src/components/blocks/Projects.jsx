// ============================================================
//  BLOQUE: Proyectos — En construcción
// ============================================================
import SectionBlock from '../layout/SectionBlock'

export default function Projects() {
  return (
    <SectionBlock title="Proyectos">
      <div className="flex flex-col items-center justify-center py-6 gap-3 text-center">

        {/* Icono */}
        <div className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-sky-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
          </svg>
        </div>

        {/* Texto */}
        <div>
          <p className="text-sm font-medium text-gray-300">En construcción</p>
          <p className="text-xs text-gray-600 mt-1 max-w-xs">
            Próximamente encontrarás mis proyectos de desarrollo y redes aquí.
          </p>
        </div>

        {/* Badge */}
        <span className="text-xs px-3 py-1 rounded-full border border-dashed border-sky-700 text-sky-500">
          🚧 Portafolio en progreso
        </span>

      </div>
    </SectionBlock>
  )
}
