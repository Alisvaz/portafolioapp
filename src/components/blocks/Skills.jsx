// ============================================================
//  BLOQUE: Habilidades
//  Cada skill tiene: label, categoría y color de acento
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const skills = [
  // Servidores & Hosting
  { label: 'Linux',        category: 'Servidores' },
  { label: 'cPanel',       category: 'Servidores' },
  { label: 'DirectAdmin',  category: 'Servidores' },
  { label: 'WHM',          category: 'Servidores' },
  // Desarrollo
  { label: 'Python',          category: 'Desarrollo' },
  { label: 'JavaScript',      category: 'Desarrollo' },
  { label: 'TypeScript',      category: 'Desarrollo' },
  { label: 'Desarrollo Web',  category: 'Desarrollo' },
  // Infraestructura
  { label: 'Cloud',        category: 'Infra' },
  { label: 'Redes',        category: 'Infra' },
  // Otros
  { label: 'IA',           category: 'Otros' },
]

const categoryColor = {
  Servidores: 'bg-sky-900/50 text-sky-300 border border-sky-700/50 hover:shadow-[0_0_10px_2px_rgba(56,189,248,0.5)] hover:border-sky-400 hover:text-sky-200',
  Desarrollo: 'bg-violet-900/50 text-violet-300 border border-violet-700/50 hover:shadow-[0_0_10px_2px_rgba(167,139,250,0.5)] hover:border-violet-400 hover:text-violet-200',
  Infra:      'bg-emerald-900/50 text-emerald-300 border border-emerald-700/50 hover:shadow-[0_0_10px_2px_rgba(52,211,153,0.5)] hover:border-emerald-400 hover:text-emerald-200',
  Otros:      'bg-amber-900/50 text-amber-300 border border-amber-700/50 hover:shadow-[0_0_10px_2px_rgba(251,191,36,0.5)] hover:border-amber-400 hover:text-amber-200',
}

export default function Skills() {
  // Agrupa por categoría para renderizar secciones
  const categories = [...new Set(skills.map(s => s.category))]

  return (
    <SectionBlock title="Habilidades">
      <div className="flex flex-col gap-4">
        {categories.map(cat => (
          <div key={cat}>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
              {cat}
            </p>
            <div className="flex flex-wrap gap-2">
              {skills
                .filter(s => s.category === cat)
                .map(s => (
                  <span
                    key={s.label}
                    className={`text-xs font-medium px-3 py-1 rounded-full cursor-default transition-all duration-200 ${categoryColor[cat]}`}
                  >
                    {s.label}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </SectionBlock>
  )
}
