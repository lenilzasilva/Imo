import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { 
  CloudArrowUpIcon, 
  XMarkIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  CogIcon
} from '@heroicons/react/24/outline'
import { UploadIcon, ImageIcon, SparklesIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'
import ImageProcessorAPI from '../services/api'

interface UploadedFile {
  file: File
  id: string
  preview: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  progress: number
  result?: any
}

interface WatermarkConfig {
  opacity: number
  position: string
  scale: number
  margin: number
  marginPercent: boolean
}

const ImageUpload: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [propertyId, setPropertyId] = useState('')
  const [watermarkConfig, setWatermarkConfig] = useState<WatermarkConfig>({
    opacity: 0.3,
    position: 'bottom-right',
    scale: 0.15,
    margin: 20,
    marginPercent: true
  })
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'instagram', 'facebook', 'site', 'portal'
  ])
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      preview: URL.createObjectURL(file),
      status: 'pending',
      progress: 0
    }))

    setUploadedFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: true
  })

  const removeFile = (id: string) => {
    setUploadedFiles(prev => {
      const file = prev.find(f => f.id === id)
      if (file) {
        URL.revokeObjectURL(file.preview)
      }
      return prev.filter(f => f.id !== id)
    })
  }

  const updateFileStatus = (id: string, status: UploadedFile['status'], progress = 0, result?: any) => {
    setUploadedFiles(prev => prev.map(f => 
      f.id === id ? { ...f, status, progress, result } : f
    ))
  }

  const processImage = async (uploadedFile: UploadedFile) => {
    if (!propertyId.trim()) {
      toast.error('Por favor, insira o ID do imóvel')
      return
    }

    updateFileStatus(uploadedFile.id, 'processing', 0)

    try {
      const formData = new FormData()
      formData.append('file', uploadedFile.file)
      formData.append('property_id', propertyId)
      formData.append('watermark_config', JSON.stringify(watermarkConfig))
      formData.append('platforms', JSON.stringify(selectedPlatforms))
      formData.append('add_watermark', 'true')
      formData.append('optimize', 'true')

      const response = await ImageProcessorAPI.uploadImage(formData, (progress) => {
        updateFileStatus(uploadedFile.id, 'processing', progress)
      })

      updateFileStatus(uploadedFile.id, 'completed', 100, response.data)
      toast.success(`Imagem ${uploadedFile.file.name} processada com sucesso!`)
    } catch (error) {
      console.error('Erro no processamento:', error)
      updateFileStatus(uploadedFile.id, 'error', 0)
      toast.error(`Erro ao processar ${uploadedFile.file.name}`)
    }
  }

  const processAllImages = async () => {
    if (uploadedFiles.length === 0) {
      toast.error('Selecione pelo menos uma imagem')
      return
    }

    setIsProcessing(true)
    try {
      await Promise.all(
        uploadedFiles.map(file => processImage(file))
      )
    } finally {
      setIsProcessing(false)
    }
  }

  const clearAll = () => {
    uploadedFiles.forEach(file => URL.revokeObjectURL(file.preview))
    setUploadedFiles([])
  }

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'pending':
        return <ImageIcon className="w-5 h-5 text-gray-400" />
      case 'processing':
        return <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <SparklesIcon className="w-5 h-5 text-blue-500" />
        </motion.div>
      case 'completed':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />
      case 'error':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
    }
  }

  const getStatusColor = (status: UploadedFile['status']) => {
    switch (status) {
      case 'pending': return 'border-gray-200 bg-gray-50'
      case 'processing': return 'border-blue-200 bg-blue-50'
      case 'completed': return 'border-green-200 bg-green-50'
      case 'error': return 'border-red-200 bg-red-50'
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Upload e Processamento de Imagens
        </h1>
        <p className="text-gray-600">
          Faça upload das fotos do imóvel para processamento automático com marca d'água e otimização
        </p>
      </div>

      {/* Configurações */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Configurações</h2>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <CogIcon className="w-4 h-4" />
            {showSettings ? 'Ocultar' : 'Mostrar'} Configurações
          </button>
        </div>

        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* ID do Imóvel */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ID do Imóvel *
              </label>
              <input
                type="text"
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                placeholder="Ex: apto-001, casa-002"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Posição da Marca d'água */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Posição da Marca d'água
              </label>
              <select
                value={watermarkConfig.position}
                onChange={(e) => setWatermarkConfig(prev => ({ ...prev, position: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="bottom-right">Inferior Direita</option>
                <option value="bottom-left">Inferior Esquerda</option>
                <option value="top-right">Superior Direita</option>
                <option value="top-left">Superior Esquerda</option>
                <option value="center">Centro</option>
              </select>
            </div>

            {/* Opacidade */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opacidade da Marca d'água
              </label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={watermarkConfig.opacity}
                onChange={(e) => setWatermarkConfig(prev => ({ ...prev, opacity: parseFloat(e.target.value) }))}
                className="w-full"
              />
              <div className="text-sm text-gray-600 mt-1">
                {Math.round(watermarkConfig.opacity * 100)}%
              </div>
            </div>

            {/* Escala */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tamanho da Marca d'água
              </label>
              <input
                type="range"
                min="0.05"
                max="0.3"
                step="0.05"
                value={watermarkConfig.scale}
                onChange={(e) => setWatermarkConfig(prev => ({ ...prev, scale: parseFloat(e.target.value) }))}
                className="w-full"
              />
              <div className="text-sm text-gray-600 mt-1">
                {Math.round(watermarkConfig.scale * 100)}% da imagem
              </div>
            </div>

            {/* Plataformas */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plataformas para Redimensionamento
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'instagram', label: 'Instagram' },
                  { id: 'facebook', label: 'Facebook' },
                  { id: 'site', label: 'Site' },
                  { id: 'portal', label: 'Portal' }
                ].map(platform => (
                  <label key={platform.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.includes(platform.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedPlatforms(prev => [...prev, platform.id])
                        } else {
                          setSelectedPlatforms(prev => prev.filter(p => p !== platform.id))
                        }
                      }}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{platform.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Upload Area */}
      <div className="mb-6">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          <UploadIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          {isDragActive ? (
            <p className="text-blue-600 font-medium">
              Solte as imagens aqui...
            </p>
          ) : (
            <div>
              <p className="text-gray-600 mb-2">
                Arraste e solte imagens aqui, ou clique para selecionar
              </p>
              <p className="text-sm text-gray-500">
                Suporte para JPEG, PNG, WebP - Máximo 10MB por arquivo
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Files List */}
      {uploadedFiles.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Imagens Selecionadas ({uploadedFiles.length})
            </h2>
            <button
              onClick={clearAll}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Limpar Todas
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {uploadedFiles.map((uploadedFile) => (
              <motion.div
                key={uploadedFile.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`border rounded-lg p-4 ${getStatusColor(uploadedFile.status)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(uploadedFile.status)}
                    <div>
                      <h3 className="font-medium text-sm text-gray-900 truncate">
                        {uploadedFile.file.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(uploadedFile.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </div>

                {/* Preview */}
                <div className="mb-3">
                  <img
                    src={uploadedFile.preview}
                    alt="Preview"
                    className="w-full h-32 object-cover rounded"
                  />
                </div>

                {/* Progress */}
                {uploadedFile.status === 'processing' && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Processando...</span>
                      <span>{uploadedFile.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${uploadedFile.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  {uploadedFile.status === 'pending' && (
                    <button
                      onClick={() => processImage(uploadedFile)}
                      className="flex-1 px-3 py-2 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Processar
                    </button>
                  )}
                  {uploadedFile.status === 'completed' && (
                    <button
                      onClick={() => processImage(uploadedFile)}
                      className="flex-1 px-3 py-2 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Reprocessar
                    </button>
                  )}
                  {uploadedFile.status === 'error' && (
                    <button
                      onClick={() => processImage(uploadedFile)}
                      className="flex-1 px-3 py-2 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Tentar Novamente
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Process All Button */}
      {uploadedFiles.length > 0 && (
        <div className="text-center">
          <button
            onClick={processAllImages}
            disabled={isProcessing || !propertyId.trim()}
            className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <SparklesIcon className="w-5 h-5" />
                </motion.div>
                Processando Todas as Imagens...
              </div>
            ) : (
              `Processar ${uploadedFiles.length} Imagem${uploadedFiles.length > 1 ? 'ns' : ''}`
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default ImageUpload