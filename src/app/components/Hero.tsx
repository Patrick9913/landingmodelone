import React from 'react'

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="pt-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transformamos tu
            <span className="text-blue-600"> negocio</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Somos especialistas en consultoría estratégica, ayudando a empresas a alcanzar sus objetivos con soluciones innovadoras y personalizadas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Consulta Gratuita
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Ver Servicios
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
