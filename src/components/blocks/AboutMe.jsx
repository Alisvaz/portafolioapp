// ============================================================
//  BLOQUE: Sobre mí
// ============================================================
import SectionBlock from '../layout/SectionBlock'

export default function AboutMe() {
  return (
    <SectionBlock title="Sobre mí">
      <p className="text-gray-400 text-sm leading-relaxed">
        Soy estudiante de{' '}
        <span className="text-sky-400 font-medium">
          Ingeniería de Software y Redes
        </span>
        , actualmente ejerzo como soporte técnico de{' '}
        <span className="text-sky-400 font-medium">
          servidores web hosting
        </span>
        .
      </p>
      <p className="text-gray-400 text-sm leading-relaxed mt-3">
        En mis ratos libres me gusta estar estudiando y aprendiendo
        nuevas tecnologías.
      </p>
    </SectionBlock>
  )
}
