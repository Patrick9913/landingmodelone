import React from 'react'

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-gray-900">ConsultoraPro</h1>
          </div>
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#inicio" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Inicio</a>
              <a href="#servicios" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Servicios</a>
              <a href="#nosotros" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Nosotros</a>
              <a href="#contacto" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Contacto</a>
            </div>
          </nav>
          <div className="md:hidden">
            <button className="text-gray-500 hover:text-gray-900">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
