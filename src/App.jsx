import './index.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/layout/Main'
import AboutMe from './components/blocks/AboutMe'
import Skills from './components/blocks/Skills'
import Languages from './components/blocks/Languages'
import Experience from './components/blocks/Experience'
import Education from './components/blocks/Education'
import Projects from './components/blocks/Projects'
import Certifications from './components/blocks/Certifications'

// ── Bloques del SIDEBAR ────────────────────────────────────
const sidebarContent = (
  <>
    <AboutMe />
    <Skills />
    <Languages />
  </>
)

// ── Bloques del CONTENT ────────────────────────────────────
// Orden: lo que más interesa a un reclutador va primero
const mainContent = (
  <>
    <Experience />
    <Projects />
    <Education />
    <Certifications />
  </>
)

// ── App ────────────────────────────────────────────────────
function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <Main sidebar={sidebarContent} content={mainContent} />
      <Footer />
    </div>
  )
}

export default App
