// ============================================================
//  BLOQUE: Sobre mí
// ============================================================
import SectionBlock from '../layout/SectionBlock'

export default function AboutMe() {
  return (
    <SectionBlock title="Sobre mí">
      <p className="text-gray-300 text-[15px] leading-relaxed">
        Soy estudiante de{' '}
        <span className="text-sky-300 font-medium">Ingeniería de Software y Redes</span>{' '}
        y trabajo como soporte técnico de{' '}
        <span className="text-sky-300 font-medium">servidores web hosting</span>, donde
        resuelvo problemas de DNS, correo, certificados SSL y servidores Linux.
      </p>
      <p className="text-gray-300 text-[15px] leading-relaxed mt-3">
        Me interesan el cloud, las redes y la seguridad. En mis ratos libres sigo
        estudiando y creando proyectos para aprender nuevas tecnologías.
      </p>
    </SectionBlock>
  )
}
