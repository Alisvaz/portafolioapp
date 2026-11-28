// ============================================================
//  MAIN — layout de dos columnas
//  Sidebar (1/3) + Content (2/3)
//  En móvil se apilan verticalmente
// ============================================================

import Sidebar from './Sidebar'
import Content from './Content'

export default function Main({ sidebar, content }) {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        <Sidebar>{sidebar}</Sidebar>
        <Content>{content}</Content>
      </div>
    </main>
  )
}
