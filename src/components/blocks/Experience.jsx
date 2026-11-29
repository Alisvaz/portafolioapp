// ============================================================
//  BLOQUE: Experiencia laboral
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const jobs = [
  {
    role: 'Soporte Técnico de Servidores Web Hosting',
    company: 'Empresa de hosting',
    period: 'Actualidad',
    tasks: [
      'Configuración y diagnóstico de registros DNS para dominios de clientes.',
      'Solución de problemas de correo electrónico: envío, recepción y entregabilidad.',
      'Activación e instalación de certificados SSL.',
      'Diagnóstico y solución de sitios web que no cargan o no se visualizan.',
      'Solución de fallos en sitios WordPress.',
      'Administración y revisión de servidores mediante terminal Linux.',
      'Soporte en paneles cPanel, WHM, DirectAdmin y Plesk.',
    ],
    tags: ['DNS', 'SSL/TLS', 'Correo', 'WordPress', 'Linux', 'Terminal', 'cPanel', 'WHM', 'DirectAdmin', 'Plesk'],
  },
]

export default function Experience() {
  return (
    <SectionBlock title="Experiencia">
      <div className="flex flex-col gap-6">
        {jobs.map((job) => (
          <div key={job.role} className="relative pl-5 border-l border-gray-700">

            {/* Punto en la línea de tiempo */}
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-sky-400 ring-2 ring-gray-900" />

            {/* Cabecera */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
              <div>
                <h3 className="text-white font-semibold text-base">{job.role}</h3>
                <p className="text-sky-300 text-sm">{job.company}</p>
              </div>
              <span className="text-xs text-gray-300 whitespace-nowrap bg-gray-800 px-2.5 py-1 rounded-full self-start sm:self-auto">
                {job.period}
              </span>
            </div>

            {/* Lista de tareas */}
            <ul className="flex flex-col gap-2 mb-4">
              {job.tasks.map((task) => (
                <li key={task} className="flex items-start gap-2.5 text-[15px] text-gray-300">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                  {task}
                </li>
              ))}
            </ul>

            {/* Tags de tecnologías */}
            <div className="flex flex-wrap gap-1.5">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-300 border border-gray-700"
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
