import axios from 'axios'

// Configuração base da API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000'

// Criar instância do axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 segundos para uploads grandes
})

// Interceptor para logging de requests
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('❌ API Request Error:', error)
    return Promise.reject(error)
  }
)

// Interceptor para logging de responses
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

class ImageProcessorAPI {
  // Upload de imagem
  static async uploadImage(
    formData: FormData, 
    onProgress?: (progress: number) => void
  ) {
    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent: any) => {
          if (onProgress && progressEvent.total) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            )
            onProgress(percentCompleted)
          }
        },
      }

      const response = await api.post('/api/upload', formData, config)
      return response
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'Erro no upload da imagem'
      )
    }
  }

  // Obter galeria do imóvel
  static async getGallery(propertyId: string) {
    try {
      const response = await api.get(`/api/gallery/${propertyId}`)
      return response
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'Erro ao carregar galeria'
      )
    }
  }

  // Listar todos os imóveis
  static async listProperties() {
    try {
      const response = await api.get('/api/properties')
      return response
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'Erro ao listar imóveis'
      )
    }
  }

  // Deletar imagem
  static async deleteImage(propertyId: string, filename: string) {
    try {
      const response = await api.delete(`/api/image/${propertyId}/${filename}`)
      return response
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'Erro ao deletar imagem'
      )
    }
  }

  // Atualizar configuração de marca d'água
  static async updateWatermarkConfig(config: any) {
    try {
      const response = await api.put('/api/watermark-config', config)
      return response
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'Erro ao atualizar configuração'
      )
    }
  }

  // Verificar saúde da API
  static async healthCheck() {
    try {
      const response = await api.get('/api/health')
      return response
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'API não disponível'
      )
    }
  }

  // Download de imagem
  static async downloadImage(url: string, filename: string) {
    try {
      const response = await api.get(url, {
        responseType: 'blob',
      })
      
      // Criar link de download
      const blob = new Blob([response.data])
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
      
      return true
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        'Erro no download'
      )
    }
  }

  // Upload múltiplo
  static async uploadMultipleImages(
    files: File[], 
    propertyId: string, 
    watermarkConfig?: any,
    platforms?: string[],
    onProgress?: (fileIndex: number, progress: number) => void
  ) {
    const results = []
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const formData = new FormData()
      formData.append('file', file)
      formData.append('property_id', propertyId)
      
      if (watermarkConfig) {
        formData.append('watermark_config', JSON.stringify(watermarkConfig))
      }
      
      if (platforms) {
        formData.append('platforms', JSON.stringify(platforms))
      }
      
      formData.append('add_watermark', 'true')
      formData.append('optimize', 'true')
      
      try {
        const result = await this.uploadImage(formData, (progress) => {
          if (onProgress) {
            onProgress(i, progress)
          }
        })
        results.push({ file, success: true, data: result.data })
      } catch (error: any) {
        results.push({ 
          file, 
          success: false, 
          error: error.message 
        })
      }
    }
    
    return results
  }

  // Verificar se a API está disponível
  static async isApiAvailable(): Promise<boolean> {
    try {
      await this.healthCheck()
      return true
    } catch {
      return false
    }
  }

  // Obter estatísticas da galeria
  static async getGalleryStats(propertyId: string) {
    try {
      const gallery = await this.getGallery(propertyId)
      const images = gallery.data.images || []
      
      const stats = {
        total_images: images.length,
        with_description: images.filter(img => img.description?.trim()).length,
        with_tags: images.filter(img => img.tags?.length > 0).length,
        cover_image: gallery.data.cover_image,
        file_sizes: [] as number[],
        image_types: {} as Record<string, number>
      }
      
      // Análise dos tipos de arquivo
      images.forEach(img => {
        const extension = img.filename.split('.').pop()?.toLowerCase() || 'unknown'
        stats.image_types[extension] = (stats.image_types[extension] || 0) + 1
      })
      
      return stats
    } catch (error: any) {
      throw new Error('Erro ao obter estatísticas da galeria')
    }
  }
}

export default ImageProcessorAPI