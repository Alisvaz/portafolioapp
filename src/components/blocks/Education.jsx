// ============================================================
//  BLOQUE: Educación
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const education = [
  {
    degree: 'Ingeniería de Software y Redes',
    school: 'UNITEC',
    period: 'En curso',
    description: 'Formación en desarrollo de software, infraestructura de redes y sistemas.',
  },
]

export default function Education() {
  return (
    <SectionBlock title="Educación">
      <div className="flex flex-col gap-6">
        {education.map((edu) => (
          <div key={edu.degree} className="relative pl-5 border-l border-gray-700">

            {/* Punto en la línea de tiempo */}
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-violet-400 ring-2 ring-gray-900" />

            {/* Cabecera */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
              <div>
                <h3 className="text-white font-semibold text-base">{edu.degree}</h3>
                <p className="text-violet-300 text-sm">{edu.school}</p>
              </div>
              <span className="text-xs text-gray-300 whitespace-nowrap bg-gray-800 px-2.5 py-1 rounded-full self-start sm:self-auto">
                {edu.period}
              </span>
            </div>

            <p className="text-[15px] text-gray-300">{edu.description}</p>
          </div>
        ))}
      </div>
    </SectionBlock>
  )
}
