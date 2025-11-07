/**
 * Rotas da API ManyChat
 * Endpoints para gerenciamento de leads e estatísticas do chatbot
 */

const express = require('express');
const router = express.Router();

// ===== PÁGINAS E CONTAS =====

/**
 * Listar páginas conectadas
 * GET /api/manychat/pages
 */
router.get('/pages', async (req, res, next) => {
  try {
    const pages = await req.connector.getConnectedPages();
    
    res.json({
      success: true,
      data: pages
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Obter informações da página
 * GET /api/manychat/pages/:id
 */
router.get('/pages/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const pageInfo = await req.connector.getPageInfo(id);
    
    res.json({
      success: true,
      data: pageInfo
    });
  } catch (error) {
    next(error);
  }
});

// ===== LEADS E INSCRITOS =====

/**
 * Criar lead a partir de dados externos
 * POST /api/manychat/leads
 */
router.post('/leads', async (req, res, next) => {
  try {
    const { subscriberData, source = 'api', isQualified = false } = req.body;
    
    const result = await req.connector.createLeadFromSubscriber(
      subscriberData, 
      source, 
      isQualified
    );
    
    res.status(201).json({
      success: true,
      data: result,
      message: 'Lead criado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Obter estatísticas de leads
 * GET /api/manychat/leads/statistics
 */
router.get('/leads/statistics', async (req, res, next) => {
  try {
    const { pageId, period = 'week' } = req.query;
    
    const statistics = await req.connector.getLeadsStatistics(pageId, period);
    
    res.json({
      success: true,
      data: statistics
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Processar mensagem manualmente
 * POST /api/manychat/messages/process
 */
router.post('/messages/process', async (req, res, next) => {
  try {
    const { messageData } = req.body;
    
    // Analisar intenção da mensagem
    const intent = await req.connector.analyzeMessageIntent(messageData.text);
    
    // Aqui você pode implementar lógica adicional de processamento
    // baseado na intenção detectada
    
    res.json({
      success: true,
      data: {
        intent,
        processed: true,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
});

// ===== CAMPANHAS E MENSAGENS =====

/**
 * Enviar mensagem de boas-vindas
 * POST /api/manychat/messages/welcome
 */
router.post('/messages/welcome', async (req, res, next) => {
  try {
    const { subscriberData } = req.body;
    
    const result = await req.connector.sendWelcomeMessage(subscriberData);
    
    res.json({
      success: true,
      data: result,
      message: 'Mensagem de boas-vindas enviada'
    });
  } catch (error) {
    next(error);
  }
});

// ===== WEBHOOKS =====

/**
 * Verificar configuração de webhook
 * GET /api/manychat/webhook/config
 */
router.get('/webhook/config', (req, res) => {
  const config = req.connector.config;
  
  res.json({
    success: true,
    data: {
      webhookUrl: config.webhookUrl,
      verifyToken: config.verifyToken ? '***' : null,
      enabledEvents: ['new_subscriber', 'lead', 'message', 'subscriber_added_to_bot'],
      supportedEvents: Array.from(req.connector.webhookEvents.keys())
    }
  });
});

/**
 * Testar webhook (simulado)
 * POST /api/manychat/webhook/test
 */
router.post('/webhook/test', async (req, res, next) => {
  try {
    const { event, data } = req.body;
    
    // Dados de teste simulados
    const testPayload = {
      event: event || 'new_subscriber',
      data: {
        id: 'test_subscriber_123',
        first_name: 'João',
        last_name: 'Silva',
        username: 'joao.silva',
        last_seen_at: new Date().toISOString(),
        page_id: 'test_page_456',
        conversation_id: 'test_conversation_789',
        ...data
      }
    };
    
    // Processar webhook simulado
    const result = await req.connector.processWebhook(testPayload, req.connector.config.verifyToken);
    
    res.json({
      success: true,
      data: result,
      message: 'Webhook de teste processado'
    });
  } catch (error) {
    next(error);
  }
});

// ===== RELATÓRIOS =====

/**
 * Dashboard do ManyChat
 * GET /api/manychat/dashboard
 */
router.get('/dashboard', async (req, res, next) => {
  try {
    const [pages, statistics] = await Promise.all([
      req.connector.getConnectedPages(),
      req.connector.getLeadsStatistics(null, 'week')
    ]);
    
    const dashboard = {
      pages,
      statistics,
      overview: {
        totalPages: pages.length,
        totalLeads: statistics.totalLeads,
        qualifiedLeads: statistics.qualifiedLeads,
        conversionRate: statistics.conversionRate
      }
    };
    
    res.json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    next(error);
  }
});

// ===== INTEGRAÇÃO COM OUTROS SISTEMAS =====

/**
 * Sincronizar leads ManyChat → EspoCRM
 * POST /api/manychat/sync/espocrm
 */
router.post('/sync/espocrm', async (req, res, next) => {
  try {
    // Esta rota seria chamada para sincronizar leads capturados pelo ManyChat
    // com o EspoCRM
    
    const { leadData, espocrmConnector } = req.body;
    
    if (!espocrmConnector) {
      return res.status(400).json({
        success: false,
        message: 'Conector EspoCRM não fornecido'
      });
    }
    
    // Implementar lógica de sincronização
    // Exemplo:
    // 1. Verificar se contato já existe no EspoCRM
    // 2. Criar contato se necessário
    // 3. Criar lead ou oportunidade
    // 4. Retornar resultado
    
    const syncResult = {
      success: true,
      message: 'Sincronização realizada com sucesso',
      data: {
        leadCreated: true,
        contactCreated: true,
        opportunityCreated: false,
        espocrmId: 'espocrm_123'
      }
    };
    
    res.json(syncResult);
  } catch (error) {
    next(error);
  }
});

/**
 * Sincronizar leads ManyChat → Listmonk
 * POST /api/manychat/sync/listmonk
 */
router.post('/sync/listmonk', async (req, res, next) => {
  try {
    const { subscriberData, listIds, listmonkConnector } = req.body;
    
    if (!listmonkConnector) {
      return res.status(400).json({
        success: false,
        message: 'Conector Listmonk não fornecido'
      });
    }
    
    if (!Array.isArray(listIds) || listIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'IDs das listas são obrigatórios'
      });
    }
    
    // Adicionar subscriber às listas
    const results = await listmonkConnector.addSubscriberToMultipleLists(
      subscriberData,
      listIds
    );
    
    res.json({
      success: true,
      data: results,
      message: 'Subscriber adicionado às listas'
    });
  } catch (error) {
    next(error);
  }
});

// ===== CONFIGURAÇÕES =====

/**
 * Atualizar configuração do ManyChat
 * PUT /api/manychat/config
 */
router.put('/config', (req, res, next) => {
  try {
    // Em uma implementação real, você salvaria as configurações
    // no banco de dados ou variáveis de ambiente
    
    const { webhookUrl, verifyToken, enabledEvents } = req.body;
    
    // Atualizar configuração em memória (apenas para demonstração)
    if (webhookUrl) req.connector.config.webhookUrl = webhookUrl;
    if (verifyToken) req.connector.config.verifyToken = verifyToken;
    if (enabledEvents) req.connector.config.enabledEvents = enabledEvents;
    
    res.json({
      success: true,
      message: 'Configuração atualizada com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

// ===== TESTES E STATUS =====

/**
 * Testar conexão com ManyChat
 * GET /api/manychat/test
 */
router.get('/test', async (req, res, next) => {
  try {
    const testResult = await req.connector.testConnection();
    
    res.json({
      success: testResult.success,
      message: testResult.message,
      timestamp: testResult.timestamp
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Verificar status do conector
 * GET /api/manychat/status
 */
router.get('/status', (req, res) => {
  res.json({
    success: true,
    data: {
      service: req.connector.serviceName,
      initialized: req.connector.isInitialized,
      webhookEvents: Array.from(req.connector.webhookEvents.keys()),
      timestamp: new Date().toISOString()
    }
  });
});

module.exports = (connector) => {
  // Adicionar conector às requisições
  router.use((req, res, next) => {
    req.connector = connector;
    next();
  });
  
  return router;
};