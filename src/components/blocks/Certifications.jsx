// ============================================================
//  BLOQUE: Certificaciones y cursos
//  Para agregar uno, añade un objeto { name, area }.
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const certs = [
  { name: 'Microsoft Azure', area: 'Cloud' },
  { name: 'AWS Cloud', area: 'Cloud' },
  { name: 'Redes Cisco', area: 'Redes' },
  { name: 'Python', area: 'Programación' },
  { name: 'Seguridad técnica de IA', area: 'Seguridad' },
]

const areaColor = {
  Cloud: 'text-sky-300 bg-sky-900/40 border-sky-800',
  Redes: 'text-emerald-300 bg-emerald-900/40 border-emerald-800',
  Programación: 'text-violet-300 bg-violet-900/40 border-violet-800',
  Seguridad: 'text-amber-300 bg-amber-900/40 border-amber-800',
}

export default function Certifications() {
  return (
    <SectionBlock title="Certificaciones y cursos">
      <ul className="grid gap-3 sm:grid-cols-2">
        {certs.map((c) => (
          <li
            key={c.name}
            className="flex items-center justify-between gap-3 rounded-lg border border-gray-800 bg-gray-950/60 px-4 py-3"
          >
            <span className="text-[15px] text-gray-200 font-medium">{c.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full border whitespace-nowrap ${areaColor[c.area]}`}>
              {c.area}
            </span>
          </li>
        ))}
      </ul>
    </SectionBlock>
  )
}
