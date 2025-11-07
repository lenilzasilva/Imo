import React, { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  XMarkIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  MagnifyingGlassIcon,
  ShareIcon,
  DownloadIcon,
  EyeIcon,
  TrashIcon
} from '@heroicons/react/24/outline'
import ImageGallery from 'react-image-gallery'
import Masonry from 'react-masonry-css'
import toast from 'react-hot-toast'
import axios from 'axios'

import 'react-image-gallery/styles/css/image-gallery.css'
import './ImageGallery.css'

import ImageProcessorAPI from '../services/api'

interface GalleryImage {
  id: string
  filename: string
  original_path: string
  watermarked_path: string
  platforms: Record<string, string>
  order: number
  is_cover: boolean
  description: string
  tags: string[]
  exif_data: Record<string, any>
}

interface GalleryData {
  property_id: string
  total_images: number
  cover_image: string
  images: GalleryImage[]
}

const PropertyGallery: React.FC = () => {
  const { propertyId } = useParams<{ propertyId: string }>()
  const [galleryData, setGalleryData] = useState<GalleryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImageIndex, setSelectedImageIndex] = useState(-1)
  const [viewMode, setViewMode] = useState<'grid' | 'slideshow'>('grid')
  const [selectedPlatform, setSelectedPlatform] = useState<string>('watermarked')
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredImages, setFilteredImages] = useState<GalleryImage[]>([])

  // Carregar dados da galeria
  useEffect(() => {
    const loadGallery = async () => {
      if (!propertyId) return

      try {
        setLoading(true)
        const response = await ImageProcessorAPI.getGallery(propertyId)
        setGalleryData(response.data)
        setFilteredImages(response.data.images || [])
      } catch (error) {
        console.error('Erro ao carregar galeria:', error)
        toast.error('Erro ao carregar galeria')
      } finally {
        setLoading(false)
      }
    }

    loadGallery()
  }, [propertyId])

  // Filtrar imagens por termo de busca
  useEffect(() => {
    if (!galleryData?.images) return

    if (!searchTerm.trim()) {
      setFilteredImages(galleryData.images)
    } else {
      const filtered = galleryData.images.filter(img =>
        img.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
      setFilteredImages(filtered)
    }
  }, [searchTerm, galleryData])

  // Configurar imagens para o slideshow
  const slideshowImages = React.useMemo(() => {
    if (!filteredImages.length) return []

    return filteredImages.map(img => ({
      original: getImageUrl(img, selectedPlatform),
      thumbnail: getImageUrl(img, 'watermarked'),
      description: img.description || img.filename,
      tags: img.tags,
      originalAlt: img.filename
    }))
  }, [filteredImages, selectedPlatform])

  // Obter URL da imagem baseada no tipo
  const getImageUrl = (image: GalleryImage, type: string): string => {
    switch (type) {
      case 'original':
        return image.original_path
      case 'watermarked':
        return image.watermarked_path
      default:
        // Para plataformas, tentar encontrar a imagem específica
        const platformImages = image.platforms || {}
        return platformImages[type] || image.watermarked_path
    }
  }

  // Navegar no slideshow
  const handleSlideChange = useCallback((index: number) => {
    setSelectedImageIndex(index)
  }, [])

  // Deletar imagem
  const deleteImage = async (image: GalleryImage) => {
    if (!confirm(`Tem certeza que deseja deletar a imagem "${image.filename}"?`)) {
      return
    }

    try {
      await ImageProcessorAPI.deleteImage(propertyId!, image.filename)
      
      // Atualizar galeria local
      if (galleryData) {
        const updatedImages = galleryData.images.filter(img => img.id !== image.id)
        const updatedData = {
          ...galleryData,
          images: updatedImages,
          total_images: updatedImages.length,
          cover_image: updatedImages.length > 0 ? updatedImages[0].watermarked_path : ''
        }
        setGalleryData(updatedData)
        setFilteredImages(updatedImages)
      }
      
      toast.success('Imagem deletada com sucesso')
    } catch (error) {
      console.error('Erro ao deletar imagem:', error)
      toast.error('Erro ao deletar imagem')
    }
  }

  // Download da imagem
  const downloadImage = async (image: GalleryImage, type: string = 'watermarked') => {
    try {
      const url = getImageUrl(image, type)
      const response = await axios.get(url, { responseType: 'blob' })
      
      const blob = new Blob([response.data])
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `${type}_${image.filename}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
      
      toast.success('Download iniciado')
    } catch (error) {
      console.error('Erro no download:', error)
      toast.error('Erro ao fazer download')
    }
  }

  // Configuração do Masonry
  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando galeria...</p>
        </div>
      </div>
    )
  }

  if (!galleryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Galeria não encontrada</p>
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Voltar
          </button>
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
              Galeria do Imóvel {propertyId}
            </h1>
            <p className="text-gray-600">
              {galleryData.total_images} imagem{galleryData.total_images !== 1 ? 'ns' : ''} disponível{galleryData.total_images !== 1 ? 's' : ''}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar imagens..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Platform Filter */}
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="watermarked">Com Marca d'água</option>
              <option value="original">Original</option>
              <option value="instagram_square">Instagram</option>
              <option value="facebook_post">Facebook</option>
              <option value="site_hero">Site Hero</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Grade
              </button>
              <button
                onClick={() => setViewMode('slideshow')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'slideshow' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Slideshow
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      {filteredImages.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">
            {searchTerm ? 'Nenhuma imagem encontrada para sua busca' : 'Nenhuma imagem disponível'}
          </p>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-blue-600 hover:text-blue-800"
            >
              Limpar busca
            </button>
          )}
        </div>
      ) : viewMode === 'slideshow' ? (
        // Slideshow View
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <ImageGallery
            items={slideshowImages}
            showThumbnails={true}
            showFullscreenButton={true}
            showPlayButton={false}
            showBullets={true}
            startIndex={selectedImageIndex}
            onSlide={handleSlideChange}
            additionalClass="image-gallery-custom"
          />
        </div>
      ) : (
        // Grid View
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex -ml-4 w-auto"
          columnClassName="pl-4 bg-clip-padding"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-4 group"
            >
              <div className="relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {/* Image */}
                <div className="relative">
                  <img
                    src={getImageUrl(image, selectedPlatform)}
                    alt={image.filename}
                    className="w-full h-64 object-cover cursor-pointer"
                    onClick={() => {
                      setSelectedImageIndex(index)
                      setViewMode('slideshow')
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedImageIndex(index)
                          setViewMode('slideshow')
                        }}
                        className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all"
                      >
                        <EyeIcon className="w-5 h-5 text-gray-700" />
                      </button>
                      <button
                        onClick={() => downloadImage(image, selectedPlatform)}
                        className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all"
                      >
                        <DownloadIcon className="w-5 h-5 text-gray-700" />
                      </button>
                      <button
                        onClick={() => deleteImage(image)}
                        className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all"
                      >
                        <TrashIcon className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>

                  {/* Cover Badge */}
                  {image.is_cover && (
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded">
                        Capa
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 truncate mb-1">
                    {image.filename}
                  </h3>
                  {image.description && (
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {image.description}
                    </p>
                  )}
                  {image.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {image.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {image.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{image.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </Masonry>
      )}
    </div>
  )
}

export default PropertyGallery