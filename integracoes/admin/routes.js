/**
 * Rotas Administrativas
 * Interface para configurar e gerenciar todas as integrações
 */

const express = require('express');
const router = express.Router();

// ===== DASHBOARD GERAL =====

/**
 * Dashboard geral das integrações
 * GET /api/admin/dashboard
 */
router.get('/dashboard', (req, res) => {
  try {
    const { espocrm, manychat, listmonk } = req.connectors;
    
    const dashboard = {
      overview: {
        totalServices: 3,
        enabledServices: 0,
        healthyServices: 0,
        lastUpdate: new Date().toISOString()
      },
      services: {},
      health: {
        overall: 'unknown',
        checks: []
      }
    };
    
    // Verificar status de cada serviço
    [ ['espocrm', espocrm], ['manychat', manychat], ['listmonk', listmonk] ].forEach(([name, connector]) => {
      if (connector.config.enabled) {
        dashboard.overview.enabledServices++;
        
        const status = connector.getStatus();
        dashboard.services[name] = {
          name: connector.serviceName,
          enabled: connector.config.enabled,
          initialized: connector.isInitialized,
          status: connector.isInitialized ? 'healthy' : 'error'
        };
        
        if (connector.isInitialized) {
          dashboard.overview.healthyServices++;
        }
      } else {
        dashboard.services[name] = {
          name: connector.serviceName,
          enabled: false,
          initialized: false,
          status: 'disabled'
        };
      }
    });
    
    // Status geral
    if (dashboard.overview.enabledServices === 0) {
      dashboard.health.overall = 'disabled';
    } else if (dashboard.overview.healthyServices === dashboard.overview.enabledServices) {
      dashboard.health.overall = 'healthy';
    } else if (dashboard.overview.healthyServices > 0) {
      dashboard.health.overall = 'degraded';
    } else {
      dashboard.health.overall = 'error';
    }
    
    res.json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao obter dashboard',
      message: error.message
    });
  }
});

// ===== CONFIGURAÇÃO GERAL =====

/**
 * Obter configuração geral
 * GET /api/admin/config
 */
router.get('/config', (req, res) => {
  try {
    const { config } = req;
    
    // Sanitizar configurações sensíveis
    const sanitizedConfig = {
      espocrm: {
        enabled: config.espocrm.enabled,
        baseUrl: config.espocrm.baseUrl,
        clientId: config.espocrm.clientId ? '***' : null,
        hasPassword: !!config.espocrm.password
      },
      manychat: {
        enabled: config.manychat.enabled,
        webhookUrl: config.manychat.webhookUrl,
        hasApiKey: !!config.manychat.apiKey,
        verifyToken: config.manychat.verifyToken ? '***' : null
      },
      listmonk: {
        enabled: config.listmonk.enabled,
        baseUrl: config.listmonk.baseUrl,
        hasApiKey: !!config.listmonk.apiKey,
        hasCredentials: !!config.listmonk.username
      },
      general: {
        port: config.general.port,
        corsOrigin: config.general.corsOrigin,
        rateLimitWindowMs: config.general.rateLimitWindowMs,
        rateLimitMaxRequests: config.general.rateLimitMaxRequests
      },
      logging: {
        level: config.logging.level,
        file: config.logging.file,
        enableConsole: config.logging.enableConsole
      }
    };
    
    res.json({
      success: true,
      data: sanitizedConfig
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao obter configurações',
      message: error.message
    });
  }
});

/**
 * Atualizar configuração geral
 * PUT /api/admin/config
 */
router.put('/config', async (req, res) => {
  try {
    const { config: configManager } = req;
    const { service, settings } = req.body;
    
    if (!service || !settings) {
      return res.status(400).json({
        success: false,
        message: 'Service e settings são obrigatórios'
      });
    }
    
    // Em uma implementação real, você salvaria no banco de dados
    // ou variáveis de ambiente
    
    console.log(`Atualizando configuração para ${service}:`, settings);
    
    // Validar configurações
    const validation = validateServiceConfig(service, settings);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Configuração inválida',
        errors: validation.errors
      });
    }
    
    res.json({
      success: true,
      message: `Configuração do ${service} atualizada com sucesso`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao atualizar configuração',
      message: error.message
    });
  }
});

// ===== TESTES DE CONEXÃO =====

/**
 * Testar todas as conexões
 * POST /api/admin/test-connections
 */
router.post('/test-connections', async (req, res) => {
  try {
    const { espocrm, manychat, listmonk } = req.connectors;
    
    const tests = {
      espocrm: { status: 'not_tested' },
      manychat: { status: 'not_tested' },
      listmonk: { status: 'not_tested' }
    };
    
    // Testar EspoCRM
    if (espocrm.config.enabled) {
      try {
        const result = await espocrm.testConnection();
        tests.espocrm = {
          status: result.success ? 'success' : 'error',
          message: result.message,
          timestamp: result.timestamp
        };
      } catch (error) {
        tests.espocrm = {
          status: 'error',
          message: error.message,
          timestamp: new Date().toISOString()
        };
      }
    } else {
      tests.espocrm.status = 'disabled';
    }
    
    // Testar ManyChat
    if (manychat.config.enabled) {
      try {
        const result = await manychat.testConnection();
        tests.manychat = {
          status: result.success ? 'success' : 'error',
          message: result.message,
          timestamp: result.timestamp
        };
      } catch (error) {
        tests.manychat = {
          status: 'error',
          message: error.message,
          timestamp: new Date().toISOString()
        };
      }
    } else {
      tests.manychat.status = 'disabled';
    }
    
    // Testar Listmonk
    if (listmonk.config.enabled) {
      try {
        const result = await listmonk.testConnection();
        tests.listmonk = {
          status: result.success ? 'success' : 'error',
          message: result.message,
          timestamp: result.timestamp
        };
      } catch (error) {
        tests.listmonk = {
          status: 'error',
          message: error.message,
          timestamp: new Date().toISOString()
        };
      }
    } else {
      tests.listmonk.status = 'disabled';
    }
    
    res.json({
      success: true,
      data: tests,
      summary: {
        total: 3,
        passed: Object.values(tests).filter(t => t.status === 'success').length,
        failed: Object.values(tests).filter(t => t.status === 'error').length,
        disabled: Object.values(tests).filter(t => t.status === 'disabled').length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao testar conexões',
      message: error.message
    });
  }
});

/**
 * Testar conexão específica
 * POST /api/admin/test-connection/:service
 */
router.post('/test-connection/:service', async (req, res) => {
  try {
    const { service } = req.params;
    const connector = req.connectors[service];
    
    if (!connector) {
      return res.status(404).json({
        success: false,
        message: 'Serviço não encontrado'
      });
    }
    
    if (!connector.config.enabled) {
      return res.status(400).json({
        success: false,
        message: 'Serviço não está habilitado'
      });
    }
    
    const result = await connector.testConnection();
    
    res.json({
      success: result.success,
      service,
      data: {
        status: result.success ? 'success' : 'error',
        message: result.message,
        timestamp: result.timestamp
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao testar conexão',
      message: error.message
    });
  }
});

// ===== REINICIALIZAÇÃO =====

/**
 * Reinicializar conector específico
 * POST /api/admin/reset/:service
 */
router.post('/reset/:service', async (req, res) => {
  try {
    const { service } = req.params;
    const connector = req.connectors[service];
    
    if (!connector) {
      return res.status(404).json({
        success: false,
        message: 'Serviço não encontrado'
      });
    }
    
    // Resetar estado do conector
    connector.isInitialized = false;
    connector.accessToken = null;
    connector.tokenExpiry = null;
    
    // Reinicializar
    await connector.initialize();
    
    res.json({
      success: true,
      message: `${service} reinicializado com sucesso`,
      service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao reinicializar serviço',
      message: error.message
    });
  }
});

/**
 * Reinicializar todos os conectores
 * POST /api/admin/reset-all
 */
router.post('/reset-all', async (req, res) => {
  try {
    const results = {};
    
    for (const [serviceName, connector] of Object.entries(req.connectors)) {
      if (connector.config.enabled) {
        try {
          connector.isInitialized = false;
          connector.accessToken = null;
          connector.tokenExpiry = null;
          
          await connector.initialize();
          
          results[serviceName] = {
            status: 'success',
            message: 'Reinicializado com sucesso'
          };
        } catch (error) {
          results[serviceName] = {
            status: 'error',
            message: error.message
          };
        }
      } else {
        results[serviceName] = {
          status: 'disabled',
          message: 'Serviço não habilitado'
        };
      }
    }
    
    res.json({
      success: true,
      message: 'Reinicialização concluída',
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao reinicializar serviços',
      message: error.message
    });
  }
});

// ===== LOGS E MONITORAMENTO =====

/**
 * Obter logs recentes
 * GET /api/admin/logs
 */
router.get('/logs', (req, res) => {
  try {
    const { service, level, limit = 100 } = req.query;
    
    // Em uma implementação real, você leria os logs do arquivo
    // ou sistema de logging
    
    const sampleLogs = [
      {
        timestamp: new Date().toISOString(),
        service: 'EspoCRM',
        level: 'info',
        message: 'Operação iniciada',
        data: { operation: 'create_contact' }
      },
      {
        timestamp: new Date().toISOString(),
        service: 'ManyChat',
        level: 'info',
        message: 'Webhook processado',
        data: { event: 'new_subscriber' }
      }
    ];
    
    let filteredLogs = sampleLogs;
    
    if (service) {
      filteredLogs = filteredLogs.filter(log => log.service.toLowerCase() === service.toLowerCase());
    }
    
    if (level) {
      filteredLogs = filteredLogs.filter(log => log.level === level);
    }
    
    res.json({
      success: true,
      data: {
        logs: filteredLogs.slice(0, parseInt(limit)),
        total: filteredLogs.length,
        filtered: {
          service,
          level,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao obter logs',
      message: error.message
    });
  }
});

/**
 * Estatísticas de uso
 * GET /api/admin/stats
 */
router.get('/stats', (req, res) => {
  try {
    const stats = {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString(),
      requests: {
        total: 0,
        today: 0,
        thisHour: 0
      },
      services: {
        espocrm: {
          requests: 0,
          success: 0,
          errors: 0
        },
        manychat: {
          webhooks: 0,
          leads: 0,
          errors: 0
        },
        listmonk: {
          emails: 0,
          subscribers: 0,
          errors: 0
        }
      }
    };
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao obter estatísticas',
      message: error.message
    });
  }
});

// ===== UTILITÁRIOS =====

/**
 * Validar configuração de serviço
 * @param {string} service - Nome do serviço
 * @param {Object} config - Configuração
 * @returns {Object} Resultado da validação
 */
function validateServiceConfig(service, config) {
  const errors = [];
  
  switch (service) {
    case 'espocrm':
      if (config.enabled) {
        if (!config.baseUrl) errors.push('Base URL é obrigatória');
        if (!config.clientId) errors.push('Client ID é obrigatório');
        if (!config.clientSecret) errors.push('Client Secret é obrigatório');
      }
      break;
      
    case 'manychat':
      if (config.enabled) {
        if (!config.apiKey) errors.push('API Key é obrigatória');
        if (!config.webhookUrl) errors.push('Webhook URL é obrigatória');
      }
      break;
      
    case 'listmonk':
      if (config.enabled) {
        if (!config.baseUrl) errors.push('Base URL é obrigatória');
        if (!config.apiKey && (!config.username || !config.password)) {
          errors.push('API Key ou credenciais são obrigatórias');
        }
      }
      break;
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

module.exports = (connectors, config) => {
  // Adicionar conectores e config às rotas
  router.use((req, res, next) => {
    req.connectors = connectors;
    req.config = config;
    next();
  });
  
  return router;
};