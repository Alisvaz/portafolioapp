// ============================================================
//  BLOQUE: Experiencia laboral
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const jobs = [
  {
    role: 'Soporte Técnico de Servidores Hosting',
    company: 'Empresa de Web Hosting',   // actualizar con nombre real
    period: 'Actualidad',
    tasks: [
      'Atención a usuarios con problemas en sus servicios de hosting.',
      'Soporte técnico en plataformas cPanel, WHM, DirectAdmin y Plesk.',
      'Resolución de incidencias y aclaración de dudas a clientes.',
    ],
    tags: ['cPanel', 'WHM', 'DirectAdmin', 'Plesk', 'Linux'],
  },
]

export default function Experience() {
  return (
    <SectionBlock title="Experiencia">
      <div className="flex flex-col gap-6">
        {jobs.map((job, i) => (
          <div key={i} className="relative pl-5 border-l border-gray-700">

            {/* Punto en la línea de tiempo */}
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-sky-400 ring-2 ring-gray-900" />

            {/* Cabecera */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
              <div>
                <h3 className="text-white font-semibold text-sm">{job.role}</h3>
                <p className="text-sky-400 text-xs">{job.company}</p>
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap bg-gray-800 px-2 py-0.5 rounded-full self-start sm:self-auto">
                {job.period}
              </span>
            </div>

            {/* Lista de tareas */}
            <ul className="flex flex-col gap-1.5 mb-3">
              {job.tasks.map((task, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-sky-500 shrink-0" />
                  {task}
                </li>
              ))}
            </ul>

            {/* Tags de tecnologías */}
            <div className="flex flex-wrap gap-1.5">
              {job.tags.map(tag => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-400 border border-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>
    </SectionBlock>
  )
}
