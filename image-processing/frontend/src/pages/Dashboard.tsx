import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  HomeIcon, 
  PhotoIcon, 
  PlusIcon, 
  EyeIcon,
  MagnifyingGlassIcon,
  ArrowRightIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'
import { HomeIcon as HomeIconSolid } from '@heroicons/react/24/solid'
import toast from 'react-hot-toast'

import ImageProcessorAPI from '../services/api'

interface Property {
  property_id: string
  total_images: number
  cover_image: string
  created_at: string
}

const Dashboard: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])

  // Carregar lista de imóveis
  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLoading(true)
        const response = await ImageProcessorAPI.listProperties()
        setProperties(response.data.properties || [])
        setFilteredProperties(response.data.properties || [])
      } catch (error) {
        console.error('Erro ao carregar imóveis:', error)
        toast.error('Erro ao carregar lista de imóveis')
      } finally {
        setLoading(false)
      }
    }

    loadProperties()
  }, [])

  // Filtrar imóveis por termo de busca
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredProperties(properties)
    } else {
      const filtered = properties.filter(property =>
        property.property_id.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredProperties(filtered)
    }
  }, [searchTerm, properties])

  // Verificar status da API
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking')
  
  useEffect(() => {
    const checkApiStatus = async () => {
      try {
        const isAvailable = await ImageProcessorAPI.isApiAvailable()
        setApiStatus(isAvailable ? 'online' : 'offline')
      } catch {
        setApiStatus('offline')
      }
    }

    checkApiStatus()
    // Verificar status a cada 30 segundos
    const interval = setInterval(checkApiStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  // Estatísticas gerais
  const stats = {
    total_properties: properties.length,
    total_images: properties.reduce((sum, prop) => sum + prop.total_images, 0),
    average_images_per_property: properties.length > 0 
      ? Math.round(properties.reduce((sum, prop) => sum + prop.total_images, 0) / properties.length)
      : 0,
    most_recent: properties.length > 0 
      ? new Date(Math.max(...properties.map(p => new Date(p.created_at).getTime())))
      : null
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100'
      case 'offline': return 'text-red-600 bg-red-100'
      default: return 'text-yellow-600 bg-yellow-100'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'Online'
      case 'offline': return 'Offline'
      default: return 'Verificando...'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Dashboard - Processamento de Imagens
            </h1>
            <p className="text-gray-600">
              Gerencie as galerias de fotos dos imóveis
            </p>
          </div>
          
          {/* API Status */}
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(apiStatus)}`}>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  apiStatus === 'online' ? 'bg-green-500' : 
                  apiStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
                }`}></div>
                {getStatusText(apiStatus)}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 mb-6">
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            Fazer Upload
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total de Imóveis</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total_properties}</p>
            </div>
            <HomeIcon className="w-8 h-8 text-blue-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total de Imagens</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total_images}</p>
            </div>
            <PhotoIcon className="w-8 h-8 text-green-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Média por Imóvel</p>
              <p className="text-3xl font-bold text-gray-900">{stats.average_images_per_property}</p>
            </div>
            <ChartBarIcon className="w-8 h-8 text-purple-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Última Atividade</p>
              <p className="text-sm font-bold text-gray-900">
                {stats.most_recent ? formatDate(stats.most_recent.toISOString()) : 'N/A'}
              </p>
            </div>
            <HomeIconSolid className="w-8 h-8 text-orange-600" />
          </div>
        </motion.div>
      </div>

      {/* Properties Grid */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Galerias de Imóveis ({filteredProperties.length})
            </h2>
            
            {/* Search */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar imóveis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="p-6">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <HomeIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">
                {searchTerm 
                  ? 'Nenhum imóvel encontrado para sua busca' 
                  : 'Nenhum imóvel cadastrado'
                }
              </p>
              {searchTerm ? (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Limpar busca
                </button>
              ) : (
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <PlusIcon className="w-4 h-4" />
                  Fazer Primeiro Upload
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.property_id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/property/${property.property_id}`}>
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                      {/* Cover Image */}
                      <div className="relative h-48 bg-gray-100">
                        {property.cover_image ? (
                          <img
                            src={property.cover_image}
                            alt={`Capa do imóvel ${property.property_id}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <PhotoIcon className="w-12 h-12 text-gray-400" />
                          </div>
                        )}
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <EyeIcon className="w-8 h-8 text-white" />
                          </div>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {property.property_id}
                          </h3>
                          <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <PhotoIcon className="w-4 h-4" />
                            {property.total_images} imagem{property.total_images !== 1 ? 'ns' : ''}
                          </span>
                        </div>
                        
                        <p className="text-xs text-gray-500 mt-2">
                          Criado em {formatDate(property.created_at)}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard