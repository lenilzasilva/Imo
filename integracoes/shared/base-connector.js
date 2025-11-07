/**
 * Conector Base para Integrações
 * Classe abstrata que define interface comum para todos os conectores
 */

const axios = require('axios');
const { logger, logOperationStart, logOperationComplete, logApiError } = require('./logger');
const { config } = require('./config');

class BaseConnector {
  constructor(serviceName, serviceConfig) {
    this.serviceName = serviceName;
    this.config = serviceConfig;
    this.client = null;
    this.isInitialized = false;
    
    // Configurar cliente HTTP
    this.setupHttpClient();
  }

  /**
   * Configura o cliente HTTP com configurações padrão
   */
  setupHttpClient() {
    this.client = axios.create({
      timeout: this.config.timeout || 30000,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Integracoes-Platform/1.0'
      }
    });

    // Interceptor para request
    this.client.interceptors.request.use(
      (requestConfig) => {
        logOperationStart(this.serviceName, 'HTTP Request', {
          method: requestConfig.method,
          url: this.maskUrl(requestConfig.url),
          headers: this.sanitizeHeaders(requestConfig.headers)
        });
        return requestConfig;
      },
      (error) => {
        logger.error(`Erro na configuração da request: ${error.message}`, {
          integration: this.serviceName,
          error: error.message
        });
        return Promise.reject(error);
      }
    );

    // Interceptor para response
    this.client.interceptors.response.use(
      (response) => {
        const duration = Date.now() - response.config.startTime;
        logOperationComplete(this.serviceName, 'HTTP Request', {
          success: true,
          statusCode: response.status,
          dataSize: response.data ? JSON.stringify(response.data).length : 0
        }, duration);
        return response;
      },
      (error) => {
        const duration = error.config ? Date.now() - error.config.startTime : 0;
        const statusCode = error.response ? error.response.status : 'NO_RESPONSE';
        const message = error.message || 'Erro desconhecido';
        
        logApiError(this.serviceName, error.config ? error.config.url : 'unknown', statusCode, message, error);
        
        logOperationComplete(this.serviceName, 'HTTP Request', {
          success: false,
          statusCode,
          error: message
        }, duration);
        
        return Promise.reject(error);
      }
    );

    // Adicionar timestamp para cálculo de duração
    this.client.interceptors.request.use((config) => {
      config.startTime = Date.now();
      return config;
    });
  }

  /**
   * Inicializa o conector (deve ser implementado pela subclasse)
   */
  async initialize() {
    throw new Error('Método initialize() deve ser implementado pela subclasse');
  }

  /**
   * Verifica se o conector está inicializado
   */
  ensureInitialized() {
    if (!this.isInitialized) {
      throw new Error(`Conector ${this.serviceName} não foi inicializado`);
    }
  }

  /**
   * Executa operação com retry
   * @param {Function} operation - Função da operação
   * @param {Object} options - Opções de retry
   * @returns {Promise} Resultado da operação
   */
  async executeWithRetry(operation, options = {}) {
    const {
      maxAttempts = this.config.retryAttempts || 3,
      delay = this.config.retryDelay || 2000,
      backoff = false
    } = options;

    let lastError;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const result = await operation();
        return result;
      } catch (error) {
        lastError = error;
        
        // Não retry para erros 4xx (exceto 429)
        if (error.response && error.response.status >= 400 && error.response.status < 500 && error.response.status !== 429) {
          throw error;
        }
        
        if (attempt < maxAttempts) {
          const waitTime = backoff ? delay * Math.pow(2, attempt - 1) : delay;
          logger.warn(`Tentativa ${attempt} falhou, tentando novamente em ${waitTime}ms`, {
            integration: this.serviceName,
            error: error.message,
            attempt,
            maxAttempts
          });
          
          await this.sleep(waitTime);
        }
      }
    }

    throw lastError;
  }

  /**
   * Valida credenciais do serviço
   * @returns {Promise<boolean>} True se válido
   */
  async validateCredentials() {
    throw new Error('Método validateCredentials() deve ser implementado pela subclasse');
  }

  /**
   * Testa conexão com o serviço
   * @returns {Promise<Object>} Resultado do teste
   */
  async testConnection() {
    try {
      const isValid = await this.validateCredentials();
      return {
        success: true,
        message: `Conexão com ${this.serviceName} estabelecida com sucesso`,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        message: `Erro na conexão com ${this.serviceName}: ${error.message}`,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Realiza requisição HTTP
   * @param {Object} options - Opções da requisição
   * @returns {Promise} Resposta da requisição
   */
  async makeRequest(options) {
    this.ensureInitialized();
    
    return await this.executeWithRetry(() => this.client.request(options));
  }

  /**
   * GET request
   * @param {string} url - URL
   * @param {Object} params - Parâmetros
   * @param {Object} headers - Headers adicionais
   * @returns {Promise} Resposta
   */
  async get(url, params = {}, headers = {}) {
    return await this.makeRequest({
      method: 'GET',
      url,
      params,
      headers: { ...this.getAuthHeaders(), ...headers }
    });
  }

  /**
   * POST request
   * @param {string} url - URL
   * @param {Object} data - Dados
   * @param {Object} headers - Headers adicionais
   * @returns {Promise} Resposta
   */
  async post(url, data = {}, headers = {}) {
    return await this.makeRequest({
      method: 'POST',
      url,
      data,
      headers: { ...this.getAuthHeaders(), ...headers }
    });
  }

  /**
   * PUT request
   * @param {string} url - URL
   * @param {Object} data - Dados
   * @param {Object} headers - Headers adicionais
   * @returns {Promise} Resposta
   */
  async put(url, data = {}, headers = {}) {
    return await this.makeRequest({
      method: 'PUT',
      url,
      data,
      headers: { ...this.getAuthHeaders(), ...headers }
    });
  }

  /**
   * DELETE request
   * @param {string} url - URL
   * @param {Object} headers - Headers adicionais
   * @returns {Promise} Resposta
   */
  async delete(url, headers = {}) {
    return await this.makeRequest({
      method: 'DELETE',
      url,
      headers: { ...this.getAuthHeaders(), ...headers }
    });
  }

  /**
   * Obtém headers de autenticação (deve ser implementado pela subclasse)
   * @returns {Object} Headers de autenticação
   */
  getAuthHeaders() {
    throw new Error('Método getAuthHeaders() deve ser implementado pela subclasse');
  }

  /**
   * Mascarar URL sensível para logs
   * @param {string} url - URL
   * @returns {string} URL mascarada
   */
  maskUrl(url) {
    if (!url) return url;
    return url.replace(/([?&])(token|key|secret|password)=([^&]*)/gi, '$1$2=***');
  }

  /**
   * Sanitizar headers sensíveis
   * @param {Object} headers - Headers
   * @returns {Object} Headers sanitizados
   */
  sanitizeHeaders(headers) {
    const sanitized = { ...headers };
    const sensitiveKeys = ['authorization', 'x-api-key', 'token'];
    
    Object.keys(sanitized).forEach(key => {
      if (sensitiveKeys.includes(key.toLowerCase())) {
        sanitized[key] = '***';
      }
    });
    
    return sanitized;
  }

  /**
   * Delay/pause
   * @param {number} ms - Milissegundos
   * @returns {Promise} Promise que resolve após delay
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Verifica status do conector
   * @returns {Object} Status do conector
   */
  getStatus() {
    return {
      service: this.serviceName,
      initialized: this.isInitialized,
      configured: !!this.config,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Serializa objeto para logs
   * @param {*} obj - Objeto para serializar
   * @returns {string} String serializada
   */
  serializeForLog(obj) {
    try {
      return JSON.stringify(obj, (key, value) => {
        // Remove funções e valores circulares
        if (typeof value === 'function') return '[Function]';
        if (value instanceof Error) return value.message;
        return value;
      }, 2);
    } catch (error) {
      return '[Unserializable]';
    }
  }
}

module.exports = BaseConnector;