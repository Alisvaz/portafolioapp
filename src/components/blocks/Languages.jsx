// ============================================================
//  BLOQUE: Idiomas
//  Muestra nivel con barra de progreso
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const languages = [
  { name: 'Español',  level: 'Nativo',             percent: 100 },
  { name: 'Inglés',   level: 'Básico',              percent: 25  },
  { name: 'Japonés',  level: 'Básico / Intermedio', percent: 40  },
]

export default function Languages() {
  return (
    <SectionBlock title="Idiomas">
      <div className="flex flex-col gap-5">
        {languages.map(({ name, level, percent }) => (
          <div key={name}>
            {/* Nombre + nivel */}
            <div className="flex justify-between items-baseline mb-1.5">
              <span className="text-sm font-medium text-gray-300">{name}</span>
              <span className="text-xs text-gray-500">{level}</span>
            </div>

            {/* Barra de progreso */}
            <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-700"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </SectionBlock>
  )
}
