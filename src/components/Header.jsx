// ============================================================
//  HEADER — Alan Vargas · CV
//  Contiene: nombre, título, ubicación y links de contacto
// ============================================================

const contactLinks = [
  {
    label: 'México',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
      </svg>
    ),
    href: null,
  },
  {
    label: 'correo@ejemplo.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    href: 'mailto:correo@ejemplo.com',
    placeholder: true, // se quitará cuando tengas el correo real
  },
  {
    label: 'GitHub',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
    href: '#', // actualizar con tu GitHub cuando lo tengas
    placeholder: true,
  },
  {
    label: 'LinkedIn',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    href: '#', // actualizar con tu LinkedIn cuando lo tengas
    placeholder: true,
  },
]

export default function Header() {
  return (
    <header className="w-full bg-gray-900 border-b border-gray-800">


      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Nombre + Título */}
        <div className="mb-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Alan{' '}
            <span className="text-sky-400">Vargas</span>
          </h1>

          <p className="mt-2 text-lg text-gray-400 max-w-2xl leading-relaxed">
            Estudiante de{' '}
            <span className="text-sky-300 font-medium">Ingeniería de Software y Redes</span>
            {' '}·{' '}
            Soporte Técnico en{' '}
            <span className="text-sky-300 font-medium">Servidores Web Hosting</span>
          </p>
        </div>

        {/* Separador */}
        <div className="border-t border-gray-700 mb-6" />

        {/* Links de contacto */}
        <div className="flex flex-wrap gap-4">
          {contactLinks.map(({ label, icon, href, placeholder }) => {
            const cls = `flex items-center gap-2 text-sm transition-colors ${
              placeholder
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-400 hover:text-sky-400'
            }`

            const content = (
              <>
                <span className={placeholder ? 'text-gray-700' : 'text-sky-500'}>
                  {icon}
                </span>
                {label}
                {placeholder && (
                  <span className="text-xs text-gray-700 italic">(próximamente)</span>
                )}
              </>
            )

            return href && !placeholder ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                {content}
              </a>
            ) : (
              <span key={label} className={cls}>
                {content}
              </span>
            )
          })}
        </div>
      </div>
    </header>
  )
}
