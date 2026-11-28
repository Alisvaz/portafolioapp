// ============================================================
//  CONTENT — columna derecha (2/3)
//  Bloques: Experiencia · Educación · Proyectos
// ============================================================

export default function Content({ children }) {
  return (
    <section className="w-full lg:w-2/3 flex flex-col gap-8">
      {children}
    </section>
  )
}
