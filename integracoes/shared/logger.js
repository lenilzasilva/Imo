/**
 * Sistema de Logs para Integrações
 * Gerencia logs centralizados para troubleshooting
 */

const winston = require('winston');
const path = require('path');
const fs = require('fs');
const { config } = require('./config');

// Criar diretório de logs se não existir
const logDir = path.dirname(config.logging.file);
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// Configuração do logger
const logger = winston.createLogger({
  level: config.logging.level,
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: {
    service: 'integracoes'
  },
  transports: [
    // Arquivo de logs com rotação
    new winston.transports.File({
      filename: config.logging.file,
      maxsize: parseSize(config.logging.maxSize),
      maxFiles: config.logging.maxFiles,
      tailable: true
    }),
    
    // Logs de erros separados
    new winston.transports.File({
      filename: config.logging.file.replace('.log', '-error.log'),
      level: 'error',
      maxsize: parseSize(config.logging.maxSize),
      maxFiles: config.logging.maxFiles,
      tailable: true
    })
  ],
  
  // Exceções não capturadas
  exceptionHandlers: [
    new winston.transports.File({
      filename: config.logging.file.replace('.log', '-exceptions.log')
    })
  ],
  
  // Promisses rejeitadas
  rejectionHandlers: [
    new winston.transports.File({
      filename: config.logging.file.replace('.log', '-rejections.log')
    })
  ]
});

// Adicionar console se habilitado
if (config.logging.enableConsole) {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }));
}

/**
 * Converte string de tamanho para bytes
 * @param {string} size - Tamanho em formato string (ex: '10m', '1g')
 * @returns {number} Tamanho em bytes
 */
function parseSize(size) {
  if (typeof size === 'number') return size;
  
  const units = {
    'b': 1,
    'k': 1024,
    'm': 1024 * 1024,
    'g': 1024 * 1024 * 1024
  };
  
  const match = size.toLowerCase().match(/^(\d+)([kmg]?)$/);
  if (!match) return 10 * 1024 * 1024; // Default 10MB
  
  const value = parseInt(match[1]);
  const unit = match[2] || 'b';
  
  return value * (units[unit] || 1);
}

/**
 * Log estruturado para integração específica
 * @param {string} service - Nome da integração
 * @param {string} level - Nível do log
 * @param {string} message - Mensagem
 * @param {Object} data - Dados adicionais
 */
function logIntegration(service, level, message, data = {}) {
  logger.log(level, message, {
    integration: service,
    timestamp: new Date().toISOString(),
    ...data
  });
}

/**
 * Log para início de operação
 * @param {string} service - Nome da integração
 * @param {string} operation - Nome da operação
 * @param {Object} params - Parâmetros da operação
 */
function logOperationStart(service, operation, params = {}) {
  logIntegration(service, 'info', `Iniciando operação: ${operation}`, {
    operation,
    params: sanitizeParams(params)
  });
}

/**
 * Log para conclusão de operação
 * @param {string} service - Nome da integração
 * @param {string} operation - Nome da operação
 * @param {Object} result - Resultado da operação
 * @param {number} duration - Duração em milliseconds
 */
function logOperationComplete(service, operation, result, duration) {
  const status = result.success ? 'sucesso' : 'erro';
  const level = result.success ? 'info' : 'error';
  
  logIntegration(service, level, `Operação concluída: ${operation} - ${status}`, {
    operation,
    duration,
    result: sanitizeResult(result),
    status
  });
}

/**
 * Log para erros de API
 * @param {string} service - Nome da integração
 * @param {string} endpoint - Endpoint da API
 * @param {number} statusCode - Código de status HTTP
 * @param {string} message - Mensagem de erro
 * @param {Object} error - Objeto de erro
 */
function logApiError(service, endpoint, statusCode, message, error = {}) {
  logIntegration(service, 'error', `Erro de API: ${endpoint}`, {
    endpoint,
    statusCode,
    message,
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack
    },
    severity: statusCode >= 500 ? 'high' : 'medium'
  });
}

/**
 * Log para webhooks
 * @param {string} service - Nome da integração
 * @param {string} event - Nome do evento
 * @param {Object} payload - Dados do webhook
 * @param {string} status - Status do processamento
 */
function logWebhook(service, event, payload, status = 'received') {
  logIntegration(service, 'info', `Webhook ${event} - ${status}`, {
    event,
    status,
    payload: sanitizePayload(payload)
  });
}

/**
 * Sanitiza parâmetros sensíveis para logs
 * @param {Object} params - Parâmetros
 * @returns {Object} Parâmetros sanitizados
 */
function sanitizeParams(params) {
  const sensitiveKeys = ['password', 'token', 'key', 'secret', 'auth'];
  const sanitized = { ...params };
  
  Object.keys(sanitized).forEach(key => {
    if (sensitiveKeys.some(sensitive => key.toLowerCase().includes(sensitive))) {
      sanitized[key] = '***';
    }
  });
  
  return sanitized;
}

/**
 * Sanitiza resultado para logs
 * @param {Object} result - Resultado
 * @returns {Object} Resultado sanitizado
 */
function sanitizeResult(result) {
  if (!result) return result;
  
  const sanitized = { ...result };
  
  // Remove dados sensíveis do resultado
  if (sanitized.data) {
    sanitized.data = sanitizeData(sanitized.data);
  }
  
  return sanitized;
}

/**
 * Sanitiza payload de webhook
 * @param {Object} payload - Payload
 * @returns {Object} Payload sanitizado
 */
function sanitizePayload(payload) {
  if (!payload) return payload;
  
  const sanitized = { ...payload };
  const sensitiveFields = ['email', 'phone', 'password', 'token'];
  
  Object.keys(sanitized).forEach(key => {
    if (sensitiveFields.includes(key.toLowerCase())) {
      sanitized[key] = '***';
    }
  });
  
  return sanitized;
}

/**
 * Sanitiza dados sensíveis
 * @param {*} data - Dados
 * @returns {*} Dados sanitizados
 */
function sanitizeData(data) {
  if (Array.isArray(data)) {
    return data.map(item => sanitizeData(item));
  }
  
  if (typeof data === 'object' && data !== null) {
    const sanitized = {};
    Object.keys(data).forEach(key => {
      if (key.toLowerCase().includes('email') || key.toLowerCase().includes('phone')) {
        sanitized[key] = '***';
      } else {
        sanitized[key] = sanitizeData(data[key]);
      }
    });
    return sanitized;
  }
  
  return data;
}

/**
 * Cria middleware de log para Express
 * @param {string} service - Nome da integração
 * @returns {Function} Middleware Express
 */
function createExpressLogger(service) {
  return (req, res, next) => {
    const start = Date.now();
    
    // Log da requisição
    logIntegration(service, 'info', `Request: ${req.method} ${req.path}`, {
      method: req.method,
      path: req.path,
      query: req.query,
      userAgent: req.get('User-Agent'),
      ip: req.ip
    });
    
    // Intercepta response para log da resposta
    const originalSend = res.send;
    res.send = function(data) {
      const duration = Date.now() - start;
      const level = res.statusCode >= 400 ? 'error' : 'info';
      
      logIntegration(service, level, `Response: ${req.method} ${req.path}`, {
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        duration,
        contentLength: data ? data.length : 0
      });
      
      originalSend.call(this, data);
    };
    
    next();
  };
}

module.exports = {
  logger,
  logIntegration,
  logOperationStart,
  logOperationComplete,
  logApiError,
  logWebhook,
  createExpressLogger,
  parseSize
};