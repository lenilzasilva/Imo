/**
 * Sistema de Configuração Centralizado para Integrações
 * Gerencia configurações para todas as ferramentas externas
 */

const config = {
  // Configurações do EspoCRM
  espocrm: {
    enabled: process.env.ESPOCRM_ENABLED === 'true',
    baseUrl: process.env.ESPOCRM_BASE_URL || 'https://seu-esposrm.com',
    apiUrl: process.env.ESPOCRM_API_URL || 'https://seu-esposrm.com/api/v1',
    username: process.env.ESPOCRM_USERNAME || '',
    password: process.env.ESPOCRM_PASSWORD || '',
    clientId: process.env.ESPOCRM_CLIENT_ID || '',
    clientSecret: process.env.ESPOCRM_CLIENT_SECRET || '',
    timeout: parseInt(process.env.ESPOCRM_TIMEOUT) || 30000,
    retryAttempts: parseInt(process.env.ESPOCRM_RETRY_ATTEMPTS) || 3,
    retryDelay: parseInt(process.env.ESPOCRM_RETRY_DELAY) || 2000
  },

  // Configurações do ManyChat
  manychat: {
    enabled: process.env.MANYCHAT_ENABLED === 'true',
    webhookUrl: process.env.MANYCHAT_WEBHOOK_URL || 'https://seu-site.com/webhooks/manychat',
    apiKey: process.env.MANYCHAT_API_KEY || '',
    verifyToken: process.env.MANYCHAT_VERIFY_TOKEN || '',
    timeout: parseInt(process.env.MANYCHAT_TIMEOUT) || 30000,
    retryAttempts: parseInt(process.env.MANYCHAT_RETRY_ATTEMPTS) || 3,
    maxMessageLength: parseInt(process.env.MANYCHAT_MAX_MESSAGE_LENGTH) || 320
  },

  // Configurações do Listmonk
  listmonk: {
    enabled: process.env.LISTMONK_ENABLED === 'true',
    baseUrl: process.env.LISTMONK_BASE_URL || 'https://seu-listmonk.com',
    username: process.env.LISTMONK_USERNAME || '',
    password: process.env.LISTMONK_PASSWORD || '',
    apiKey: process.env.LISTMONK_API_KEY || '',
    timeout: parseInt(process.env.LISTMONK_TIMEOUT) || 30000,
    retryAttempts: parseInt(process.env.LISTMONK_RETRY_ATTEMPTS) || 3
  },

  // Configurações de Log
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    file: process.env.LOG_FILE || './logs/integracoes.log',
    maxFiles: parseInt(process.env.LOG_MAX_FILES) || 5,
    maxSize: process.env.LOG_MAX_SIZE || '10m',
    datePattern: process.env.LOG_DATE_PATTERN || 'YYYY-MM-DD',
    enableConsole: process.env.LOG_ENABLE_CONSOLE !== 'false'
  },

  // Configurações Gerais
  general: {
    port: parseInt(process.env.PORT) || 3000,
    corsOrigin: process.env.CORS_ORIGIN || '*',
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
    rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    enableHealthCheck: process.env.ENABLE_HEALTH_CHECK !== 'false',
    databaseUrl: process.env.DATABASE_URL || 'sqlite://./data/integracoes.db'
  }
};

/**
 * Valida configurações obrigatórias
 * @param {string} service - Nome do serviço (espocrm, manychat, listmonk)
 * @returns {Object} Resultado da validação
 */
function validateConfig(service) {
  const serviceConfig = config[service];
  if (!serviceConfig || !serviceConfig.enabled) {
    return { valid: false, error: `Serviço ${service} não está habilitado` };
  }

  const errors = [];
  
  switch (service) {
    case 'espocrm':
      if (!serviceConfig.baseUrl) errors.push('ESPOCRM_BASE_URL é obrigatório');
      if (!serviceConfig.clientId) errors.push('ESPOCRM_CLIENT_ID é obrigatório');
      if (!serviceConfig.clientSecret) errors.push('ESPOCRM_CLIENT_SECRET é obrigatório');
      break;
      
    case 'manychat':
      if (!serviceConfig.apiKey) errors.push('MANYCHAT_API_KEY é obrigatório');
      if (!serviceConfig.webhookUrl) errors.push('MANYCHAT_WEBHOOK_URL é obrigatório');
      break;
      
    case 'listmonk':
      if (!serviceConfig.baseUrl) errors.push('LISTMONK_BASE_URL é obrigatório');
      if (!serviceConfig.apiKey && (!serviceConfig.username || !serviceConfig.password)) {
        errors.push('LISTMONK_API_KEY ou LISTMONK_USERNAME/LISTMONK_PASSWORD são obrigatórios');
      }
      break;
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Obter configuração do serviço
 * @param {string} service - Nome do serviço
 * @returns {Object} Configuração do serviço
 */
function getServiceConfig(service) {
  return config[service] || null;
}

/**
 * Verificar se serviço está habilitado e válido
 * @param {string} service - Nome do serviço
 * @returns {boolean} Status do serviço
 */
function isServiceEnabled(service) {
  const validation = validateConfig(service);
  return validation.valid;
}

module.exports = {
  config,
  validateConfig,
  getServiceConfig,
  isServiceEnabled
};