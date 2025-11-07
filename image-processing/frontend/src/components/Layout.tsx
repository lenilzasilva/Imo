import React, { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  HomeIcon, 
  PhotoIcon, 
  CloudArrowUpIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { 
  HomeIcon as HomeIconSolid, 
  PhotoIcon as PhotoIconSolid,
  CloudArrowUpIcon as CloudArrowUpIconSolid
} from '@heroicons/react/24/solid'

interface LayoutProps {
  children: ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()

  const navigation = [
    {
      name: 'Dashboard',
      href: '/',
      icon: HomeIcon,
      iconSolid: HomeIconSolid,
      current: location.pathname === '/'
    },
    {
      name: 'Upload',
      href: '/upload',
      icon: CloudArrowUpIcon,
      iconSolid: CloudArrowUpIconSolid,
      current: location.pathname === '/upload'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <PhotoIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  ImagemPro
                </h1>
                <p className="text-xs text-gray-500">
                  Processamento Automático
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => {
                const Icon = item.current ? item.iconSolid : item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      item.current
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Status Indicator */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Sistema Ativo</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-b border-gray-200">
        <div className="px-6 py-3">
          <nav className="flex space-x-4">
            {navigation.map((item) => {
              const Icon = item.current ? item.iconSolid : item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    item.current
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                ImagemPro
              </h3>
              <p className="text-sm text-gray-600">
                Sistema completo de processamento de imagens com marca d'água 
                automática para imobiliárias.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Funcionalidades
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Upload automático</li>
                <li>• Marca d'água customizável</li>
                <li>• Redimensionamento para plataformas</li>
                <li>• Compressão inteligente</li>
                <li>• Galeria organizada</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Suporte
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>📧 suporte@imagempro.com</li>
                <li>📞 (11) 9999-9999</li>
                <li>🌐 www.imagempro.com</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-500">
                © 2024 ImagemPro. Todos os direitos reservados.
              </p>
              <p className="text-sm text-gray-500 mt-2 md:mt-0">
                Versão 1.0.0 - Desenvolvido para Imobiliárias
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout