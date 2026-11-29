// ============================================================
//  BLOQUE: Idiomas
//  Niveles: TOEFL (escala A1–C2) para inglés y JLPT (N5–N1) para japonés
// ============================================================
import SectionBlock from '../layout/SectionBlock'

const languages = [
  { name: 'Español', level: 'Nativo', scale: null },
  { name: 'Inglés', level: 'A2', note: 'TOEFL', scale: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { name: 'Japonés', level: 'N4', note: 'JLPT', scale: ['N5', 'N4', 'N3', 'N2', 'N1'] },
]

export default function Languages() {
  return (
    <SectionBlock title="Idiomas">
      <div className="flex flex-col gap-5">
        {languages.map(({ name, level, note, scale }) => {
          const reached = scale ? scale.indexOf(level) : -1
          return (
            <div key={name}>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-[15px] font-medium text-gray-200">{name}</span>
                <span className="text-sm text-sky-300 font-medium">
                  {level}
                  {note && <span className="text-gray-400 font-normal"> · {note}</span>}
                </span>
              </div>
              {scale ? (
                <div className="flex gap-1" aria-label={`Nivel ${level} de ${scale.length}`}>
                  {scale.map((s, i) => (
                    <div key={s} className="flex-1">
                      <div className={`h-1.5 rounded-full ${i <= reached ? 'bg-sky-400' : 'bg-gray-800'}`} />
                      <span className={`block text-[11px] mt-1 text-center ${i === reached ? 'text-sky-300' : 'text-gray-500'}`}>
                        {s}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-1.5 rounded-full bg-sky-400" />
              )}
            </div>
          )
        })}
      </div>
    </SectionBlock>
  )
}
