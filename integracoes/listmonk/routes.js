/**
 * Rotas da API Listmonk
 * Endpoints para gerenciamento de listas, subscribers e campanhas de email
 */

const express = require('express');
const router = express.Router();

// ===== LISTAS =====

/**
 * Criar nova lista
 * POST /api/listmonk/lists
 */
router.post('/lists', async (req, res, next) => {
  try {
    const listData = req.body;
    const list = await req.connector.createList(listData);
    
    res.status(201).json({
      success: true,
      data: list,
      message: 'Lista criada com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Listar todas as listas
 * GET /api/listmonk/lists
 */
router.get('/lists', async (req, res, next) => {
  try {
    const { page = 1, perPage = 10, search } = req.query;
    
    const filters = {
      page: parseInt(page),
      perPage: parseInt(perPage)
    };
    
    if (search) filters.search = search;
    
    const lists = await req.connector.getLists(filters);
    
    res.json({
      success: true,
      data: lists,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: lists.length
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Obter lista específica
 * GET /api/listmonk/lists/:id
 */
router.get('/lists/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const list = await req.connector.getList(id);
    
    res.json({
      success: true,
      data: list
    });
  } catch (error) {
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'Lista não encontrada'
      });
    }
    next(error);
  }
});

/**
 * Atualizar lista
 * PUT /api/listmonk/lists/:id
 */
router.put('/lists/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const list = await req.connector.updateList(id, updateData);
    
    res.json({
      success: true,
      data: list,
      message: 'Lista atualizada com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Excluir lista
 * DELETE /api/listmonk/lists/:id
 */
router.delete('/lists/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    await req.connector.deleteList(id);
    
    res.json({
      success: true,
      message: 'Lista excluída com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

// ===== SUBSCRIBERS =====

/**
 * Adicionar subscriber a lista
 * POST /api/listmonk/subscribers
 */
router.post('/subscribers', async (req, res, next) => {
  try {
    const { subscriberData, listId } = req.body;
    
    if (!listId) {
      return res.status(400).json({
        success: false,
        message: 'ID da lista é obrigatório'
      });
    }
    
    const subscriber = await req.connector.addSubscriber(subscriberData, listId);
    
    res.status(201).json({
      success: true,
      data: subscriber,
      message: 'Subscriber adicionado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Adicionar subscriber a múltiplas listas
 * POST /api/listmonk/subscribers/multiple
 */
router.post('/subscribers/multiple', async (req, res, next) => {
  try {
    const { subscriberData, listIds } = req.body;
    
    if (!Array.isArray(listIds) || listIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'IDs das listas são obrigatórios'
      });
    }
    
    const results = await req.connector.addSubscriberToMultipleLists(subscriberData, listIds);
    
    res.json({
      success: true,
      data: results,
      message: 'Processamento concluído'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Buscar subscriber por email
 * GET /api/listmonk/subscribers/email/:email
 */
router.get('/subscribers/email/:email', async (req, res, next) => {
  try {
    const { email } = req.params;
    const subscriber = await req.connector.findSubscriberByEmail(email);
    
    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Subscriber não encontrado'
      });
    }
    
    res.json({
      success: true,
      data: subscriber
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Atualizar subscriber
 * PUT /api/listmonk/subscribers/:id
 */
router.put('/subscribers/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const subscriber = await req.connector.updateSubscriber(id, updateData);
    
    res.json({
      success: true,
      data: subscriber,
      message: 'Subscriber atualizado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Remover subscriber de lista
 * DELETE /api/listmonk/lists/:listId/subscribers/:subscriberId
 */
router.delete('/lists/:listId/subscribers/:subscriberId', async (req, res, next) => {
  try {
    const { listId, subscriberId } = req.params;
    
    await req.connector.removeSubscriberFromList(subscriberId, listId);
    
    res.json({
      success: true,
      message: 'Subscriber removido da lista com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

// ===== CAMPANHAS =====

/**
 * Criar nova campanha
 * POST /api/listmonk/campaigns
 */
router.post('/campaigns', async (req, res, next) => {
  try {
    const campaignData = req.body;
    const campaign = await req.connector.createCampaign(campaignData);
    
    res.status(201).json({
      success: true,
      data: campaign,
      message: 'Campanha criada com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Criar campanha imobiliária automatizada
 * POST /api/listmonk/campaigns/real-estate
 */
router.post('/campaigns/real-estate', async (req, res, next) => {
  try {
    const campaignData = req.body;
    const campaign = await req.connector.createRealEstateCampaign(campaignData);
    
    res.status(201).json({
      success: true,
      data: campaign,
      message: 'Campanha imobiliária criada com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Templates de campanhas imobiliárias
 * GET /api/listmonk/campaigns/templates
 */
router.get('/campaigns/templates', (req, res) => {
  const templates = {
    new_properties: {
      name: 'Novos Imóveis',
      description: 'Campanha para novos imóveis disponíveis',
      subject: '🆕 Novos imóveis disponíveis para você!',
      type: 'new_properties',
      requiredFields: ['properties', 'listIds'],
      preview: 'Email apresentando novos imóveis com fotos e características'
    },
    price_drop: {
      name: 'Redução de Preço',
      description: 'Campanha para imóveis com redução de preço',
      subject: '💰 Redução de preço em imóveis que você pode gostar!',
      type: 'price_drop',
      requiredFields: ['properties', 'listIds'],
      preview: 'Email destacando oportunidades de compra com desconto'
    },
    market_update: {
      name: 'Atualização de Mercado',
      description: 'Newsletter com análise de mercado',
      subject: '📈 Atualização do mercado imobiliário',
      type: 'market_update',
      requiredFields: ['listIds'],
      preview: 'Email informativo com tendências e análises do mercado'
    },
    newsletter: {
      name: 'Newsletter',
      description: 'Newsletter geral da imobiliária',
      subject: '📰 Newsletter Imobiliária - Conteúdo Especial',
      type: 'newsletter',
      requiredFields: ['listIds'],
      preview: 'Newsletter com dicas, notícias e conteúdos exclusivos'
    }
  };
  
  res.json({
    success: true,
    data: templates
  });
});

/**
 * Obter estatísticas de campanha
 * GET /api/listmonk/campaigns/:id/stats
 */
router.get('/campaigns/:id/stats', async (req, res, next) => {
  try {
    const { id } = req.params;
    const stats = await req.connector.getCampaignStats(id);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
});

// ===== SINCRONIZAÇÃO =====

/**
 * Importar subscribers em lote
 * POST /api/listmonk/import/subscribers
 */
router.post('/import/subscribers', async (req, res, next) => {
  try {
    const { subscribers, listId, skipDuplicates = true } = req.body;
    
    if (!Array.isArray(subscribers) || subscribers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Array de subscribers é obrigatório'
      });
    }
    
    if (!listId) {
      return res.status(400).json({
        success: false,
        message: 'ID da lista é obrigatório'
      });
    }
    
    const results = {
      total: subscribers.length,
      processed: 0,
      skipped: 0,
      errors: []
    };
    
    // Processar em lotes para evitar sobrecarga
    const batchSize = 50;
    for (let i = 0; i < subscribers.length; i += batchSize) {
      const batch = subscribers.slice(i, i + batchSize);
      
      await Promise.all(batch.map(async (subscriber) => {
        try {
          if (skipDuplicates) {
            // Verificar se já existe
            const existing = await req.connector.findSubscriberByEmail(subscriber.email);
            if (existing) {
              results.skipped++;
              return;
            }
          }
          
          await req.connector.addSubscriber(subscriber, listId);
          results.processed++;
        } catch (error) {
          results.errors.push({
            email: subscriber.email,
            error: error.message
          });
        }
      }));
    }
    
    res.json({
      success: true,
      data: results,
      message: 'Importação concluída'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Sincronizar leads de outras fontes
 * POST /api/listmonk/sync/leads
 */
router.post('/sync/leads', async (req, res, next) => {
  try {
    const { leads, listIds } = req.body;
    
    if (!Array.isArray(leads) || leads.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Array de leads é obrigatório'
      });
    }
    
    if (!Array.isArray(listIds) || listIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'IDs das listas são obrigatórios'
      });
    }
    
    const results = {
      total: leads.length,
      added: 0,
      skipped: 0,
      errors: []
    };
    
    for (const lead of leads) {
      try {
        // Converter lead para formato de subscriber
        const subscriberData = {
          email: lead.email,
          name: `${lead.firstName || ''} ${lead.lastName || ''}`.trim(),
          firstName: lead.firstName,
          lastName: lead.lastName,
          phone: lead.phone,
          customAttributes: {
            source: lead.source || 'Import',
            lead_id: lead.id,
            created_at: lead.createdAt || new Date().toISOString(),
            ...lead.customAttributes
          }
        };
        
        // Adicionar a todas as listas
        const syncResults = await req.connector.addSubscriberToMultipleLists(
          subscriberData,
          listIds
        );
        
        if (syncResults.successes.length > 0) {
          results.added++;
        } else {
          results.skipped++;
        }
        
      } catch (error) {
        results.errors.push({
          email: lead.email,
          error: error.message
        });
      }
    }
    
    res.json({
      success: true,
      data: results,
      message: 'Sincronização concluída'
    });
  } catch (error) {
    next(error);
  }
});

// ===== RELATÓRIOS =====

/**
 * Dashboard geral
 * GET /api/listmonk/dashboard
 */
router.get('/dashboard', async (req, res, next) => {
  try {
    const [lists, stats] = await Promise.all([
      req.connector.getLists(),
      req.connector.getGeneralStats()
    ]);
    
    const dashboard = {
      lists,
      statistics: stats,
      overview: {
        totalLists: stats.totalLists,
        totalSubscribers: stats.totalSubscribers,
        totalCampaigns: stats.totalCampaigns,
        averageSubscribersPerList: stats.totalLists > 0 
          ? Math.round(stats.totalSubscribers / stats.totalLists)
          : 0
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

/**
 * Estatísticas gerais
 * GET /api/listmonk/statistics
 */
router.get('/statistics', async (req, res, next) => {
  try {
    const { period = 'month' } = req.query;
    const stats = await req.connector.getGeneralStats({ period });
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
});

// ===== TESTES E STATUS =====

/**
 * Testar conexão com Listmonk
 * GET /api/listmonk/test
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
 * GET /api/listmonk/status
 */
router.get('/status', (req, res) => {
  res.json({
    success: true,
    data: {
      service: req.connector.serviceName,
      initialized: req.connector.isInitialized,
      baseUrl: req.connector.baseUrl,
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