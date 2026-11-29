// ============================================================
//  BLOQUE: Habilidades
//  Cada skill tiene: label, categoría y color de acento
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const skills = [
  // Servidores & Hosting
  { label: 'Linux',        category: 'Servidores' },
  { label: 'Terminal',     category: 'Servidores' },
  { label: 'DNS',          category: 'Servidores' },
  { label: 'SSL/TLS',      category: 'Servidores' },
  { label: 'Correo',       category: 'Servidores' },
  { label: 'WordPress',    category: 'Servidores' },
  { label: 'cPanel',       category: 'Servidores' },
  { label: 'WHM',          category: 'Servidores' },
  { label: 'DirectAdmin',  category: 'Servidores' },
  { label: 'Plesk',        category: 'Servidores' },
  // Cloud y redes
  { label: 'Azure',        category: 'Cloud y redes' },
  { label: 'AWS',          category: 'Cloud y redes' },
  { label: 'Redes Cisco',  category: 'Cloud y redes' },
  // Desarrollo
  { label: 'Python',          category: 'Desarrollo' },
  { label: 'JavaScript',      category: 'Desarrollo' },
  { label: 'TypeScript',      category: 'Desarrollo' },
  { label: 'React',           category: 'Desarrollo' },
  { label: 'Kotlin',          category: 'Desarrollo' },
  // Otros
  { label: 'IA',                  category: 'Otros' },
  { label: 'Seguridad en IA',     category: 'Otros' },
]

const categoryColor = {
  Servidores:     'bg-sky-900/50 text-sky-200 border border-sky-700/60 hover:border-sky-400',
  'Cloud y redes': 'bg-emerald-900/50 text-emerald-200 border border-emerald-700/60 hover:border-emerald-400',
  Desarrollo:     'bg-violet-900/50 text-violet-200 border border-violet-700/60 hover:border-violet-400',
  Otros:          'bg-amber-900/50 text-amber-200 border border-amber-700/60 hover:border-amber-400',
}

export default function Skills() {
  // Agrupa por categoría para renderizar secciones
  const categories = [...new Set(skills.map(s => s.category))]

  return (
    <SectionBlock title="Habilidades">
      <div className="flex flex-col gap-4">
        {categories.map(cat => (
          <div key={cat}>
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">
              {cat}
            </p>
            <div className="flex flex-wrap gap-2">
              {skills
                .filter(s => s.category === cat)
                .map(s => (
                  <span
                    key={s.label}
                    className={`text-sm font-medium px-3 py-1 rounded-full cursor-default transition-colors duration-200 ${categoryColor[cat]}`}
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
