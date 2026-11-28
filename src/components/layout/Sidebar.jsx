// ============================================================
//  SIDEBAR — columna izquierda (1/3)
//  Bloques: Sobre mí · Habilidades · Idiomas
// ============================================================

export default function Sidebar({ children }) {
  return (
    <aside className="w-full lg:w-1/3 flex flex-col gap-8">
      {children}
    </aside>
  )
}
