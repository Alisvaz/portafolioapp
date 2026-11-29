// ============================================================
//  BLOQUE: Proyectos
//  Para agregar uno nuevo, copia un objeto de la lista.
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const projects = [
  {
    name: 'Gastos Seguros',
    type: 'App Android',
    description:
      'App para administrar gastos e ingresos que funciona sin internet. Los datos se guardan cifrados en el teléfono y se protege con huella o PIN. Incluye resumen mensual por categoría y exportación a CSV.',
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'SQLCipher', 'Biometría', 'GitHub Actions'],
    links: [
      { label: 'Ver código', href: 'https://github.com/Alisvaz/appgastos' },
      { label: 'Descargar APK', href: 'https://github.com/Alisvaz/appgastos/releases/latest' },
    ],
    featured: true,
  },
  {
    name: 'Pastelería Kenta',
    type: 'Sitio web',
    description:
      'Sitio para una pastelería con catálogo de pasteles, precios y un formulario para armar tu pastel a tu gusto.',
    tags: ['HTML', 'CSS'],
    links: [{ label: 'Ver código', href: 'https://github.com/Alisvaz/Pasteleria-Kenta' }],
  },
  {
    name: 'E-commerce',
    type: 'Sitio web',
    description:
      'Maqueta de una tienda en línea con catálogo de productos, precios y secciones de novedades.',
    tags: ['HTML', 'CSS'],
    links: [{ label: 'Ver código', href: 'https://github.com/Alisvaz/ecommercePractice12' }],
  },
  {
    name: 'Este portafolio',
    type: 'Sitio web',
    description:
      'Portafolio personal hecho con componentes reutilizables y publicado automáticamente en GitHub Pages.',
    tags: ['React', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    links: [{ label: 'Ver código', href: 'https://github.com/Alisvaz/portafolioapp' }],
  },
]

export default function Projects() {
  return (
    <SectionBlock title="Proyectos">
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.name}
            className={`flex flex-col rounded-lg border p-4 bg-gray-950/60 ${
              p.featured ? 'border-sky-700/70 sm:col-span-2' : 'border-gray-800'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-white font-semibold text-base">{p.name}</h3>
              <span className="text-xs text-gray-300 bg-gray-800 px-2.5 py-1 rounded-full whitespace-nowrap">
                {p.type}
              </span>
            </div>

            <p className="text-[15px] text-gray-300 leading-relaxed mb-3">{p.description}</p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {p.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-300 border border-gray-700">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-2">
              {p.links.map((l, i) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm font-medium px-3 py-2 rounded-md transition-colors ${
                    i === 0
                      ? 'bg-sky-500 text-gray-950 hover:bg-sky-400'
                      : 'border border-gray-600 text-gray-200 hover:border-sky-400 hover:text-sky-300'
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionBlock>
  )
}
