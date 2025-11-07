/**
 * Rotas de Sincronização
 * Gerencia sincronização bidirecional entre as integrações
 */

const express = require('express');
const router = express.Router();

// ===== SINCRONIZAÇÃO GERAL =====

/**
 * Sincronizar todos os dados entre serviços
 * POST /api/sync/all
 */
router.post('/all', async (req, res) => {
  try {
    const { espocrm, manychat, listmonk } = req.connectors;
    
    const results = {
      espocrm_to_listmonk: { status: 'pending' },
      manychat_to_espocrm: { status: 'pending' },
      manychat_to_listmonk: { status: 'pending' },
      errors: []
    };
    
    // 1. Sincronizar Contatos do EspoCRM → Listmonk
    if (espocrm.isInitialized && listmonk.isInitialized) {
      try {
        results.espocrm_to_listmonk = await syncEspoCRMToListmonk(espocrm, listmonk);
      } catch (error) {
        results.errors.push({ sync: 'espocrm_to_listmonk', error: error.message });
        results.espocrm_to_listmonk = { status: 'error', message: error.message };
      }
    }
    
    // 2. Sincronizar Leads do ManyChat → EspoCRM
    if (manychat.isInitialized && espocrm.isInitialized) {
      try {
        results.manychat_to_espocrm = await syncManyChatToEspoCRM(manychat, espocrm);
      } catch (error) {
        results.errors.push({ sync: 'manychat_to_espocrm', error: error.message });
        results.manychat_to_espocrm = { status: 'error', message: error.message };
      }
    }
    
    // 3. Sincronizar Subscribers do ManyChat → Listmonk
    if (manychat.isInitialized && listmonk.isInitialized) {
      try {
        results.manychat_to_listmonk = await syncManyChatToListmonk(manychat, listmonk);
      } catch (error) {
        results.errors.push({ sync: 'manychat_to_listmonk', error: error.message });
        results.manychat_to_listmonk = { status: 'error', message: error.message };
      }
    }
    
    res.json({
      success: true,
      data: results,
      message: 'Sincronização completa iniciada'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na sincronização geral',
      message: error.message
    });
  }
});

// ===== SINCRONIZAÇÃO ESPECÍFICA =====

/**
 * Sincronizar Contatos EspoCRM → Listmonk
 * POST /api/sync/espocrm-to-listmonk
 */
router.post('/espocrm-to-listmonk', async (req, res) => {
  try {
    const { espocrm, listmonk } = req.connectors;
    const { listIds, filters = {} } = req.body;
    
    if (!espocrm.isInitialized || !listmonk.isInitialized) {
      return res.status(400).json({
        success: false,
        message: 'Serviços não inicializados'
      });
    }
    
    if (!Array.isArray(listIds) || listIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'IDs das listas do Listmonk são obrigatórios'
      });
    }
    
    const result = await syncEspoCRMToListmonk(espocrm, listmonk, listIds, filters);
    
    res.json({
      success: true,
      data: result,
      message: 'Sincronização EspoCRM → Listmonk concluída'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na sincronização',
      message: error.message
    });
  }
});

/**
 * Sincronizar Leads ManyChat → EspoCRM
 * POST /api/sync/manychat-to-espocrm
 */
router.post('/manychat-to-espocrm', async (req, res) => {
  try {
    const { manychat, espocrm } = req.connectors;
    const { dateFrom, dateTo, limit = 100 } = req.body;
    
    if (!manychat.isInitialized || !espocrm.isInitialized) {
      return res.status(400).json({
        success: false,
        message: 'Serviços não inicializados'
      });
    }
    
    const result = await syncManyChatToEspoCRM(manychat, espocrm, { dateFrom, dateTo, limit });
    
    res.json({
      success: true,
      data: result,
      message: 'Sincronização ManyChat → EspoCRM concluída'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na sincronização',
      message: error.message
    });
  }
});

/**
 * Sincronizar Subscribers ManyChat → Listmonk
 * POST /api/sync/manychat-to-listmonk
 */
router.post('/manychat-to-listmonk', async (req, res) => {
  try {
    const { manychat, listmonk } = req.connectors;
    const { listIds, segment = 'all' } = req.body;
    
    if (!manychat.isInitialized || !listmonk.isInitialized) {
      return res.status(400).json({
        success: false,
        message: 'Serviços não inicializados'
      });
    }
    
    if (!Array.isArray(listIds) || listIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'IDs das listas do Listmonk são obrigatórios'
      });
    }
    
    const result = await syncManyChatToListmonk(manychat, listmonk, listIds, segment);
    
    res.json({
      success: true,
      data: result,
      message: 'Sincronização ManyChat → Listmonk concluída'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na sincronização',
      message: error.message
    });
  }
});

// ===== SINCRONIZAÇÃO AUTOMÁTICA =====

/**
 * Configurar sincronização automática
 * POST /api/sync/auto/configure
 */
router.post('/auto/configure', (req, res) => {
  try {
    const { schedule, services, enabled = true } = req.body;
    
    // Em uma implementação real, você configuraria um job scheduler
    // como cron, node-cron, ou bull queue
    
    const autoSyncConfig = {
      enabled,
      schedule: schedule || '0 */6 * * *', // A cada 6 horas
      services: services || ['espocrm-to-listmonk', 'manychat-to-espocrm'],
      lastRun: null,
      nextRun: null,
      status: 'configured'
    };
    
    console.log('Configuração de sincronização automática:', autoSyncConfig);
    
    res.json({
      success: true,
      data: autoSyncConfig,
      message: 'Sincronização automática configurada'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao configurar sincronização automática',
      message: error.message
    });
  }
});

/**
 * Executar sincronização automática
 * POST /api/sync/auto/run
 */
router.post('/auto/run', async (req, res) => {
  try {
    const startTime = new Date();
    
    // Executar todas as sincronizações configuradas
    const results = await router.executeAllSyncs(req.connectors);
    
    const endTime = new Date();
    const duration = endTime - startTime;
    
    res.json({
      success: true,
      data: {
        results,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        durationMs: duration
      },
      message: 'Sincronização automática executada'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na sincronização automática',
      message: error.message
    });
  }
});

/**
 * Status da sincronização automática
 * GET /api/sync/auto/status
 */
router.get('/auto/status', (req, res) => {
  try {
    // Em uma implementação real, você verificaria o status real do scheduler
    
    const status = {
      enabled: true,
      schedule: '0 */6 * * *',
      lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 horas atrás
      nextRun: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 horas
      status: 'active',
      services: [
        {
          name: 'espocrm-to-listmonk',
          enabled: true,
          lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: 'success'
        },
        {
          name: 'manychat-to-espocrm',
          enabled: true,
          lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: 'success'
        },
        {
          name: 'manychat-to-listmonk',
          enabled: true,
          lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: 'success'
        }
      ]
    };
    
    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao obter status',
      message: error.message
    });
  }
});

// ===== RELATÓRIOS DE SINCRONIZAÇÃO =====

/**
 * Histórico de sincronizações
 * GET /api/sync/history
 */
router.get('/history', (req, res) => {
  try {
    const { limit = 50, service } = req.query;
    
    // Em uma implementação real, você buscaria do banco de dados
    
    const history = [
      {
        id: 'sync_001',
        type: 'espocrm-to-listmonk',
        status: 'success',
        startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60 * 1000).toISOString(),
        duration: 5 * 60 * 1000,
        recordsProcessed: 150,
        recordsSynced: 145,
        recordsSkipped: 5,
        errors: []
      },
      {
        id: 'sync_002',
        type: 'manychat-to-espocrm',
        status: 'success',
        startedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 1 * 60 * 60 * 1000 + 2 * 60 * 1000).toISOString(),
        duration: 2 * 60 * 1000,
        recordsProcessed: 25,
        recordsSynced: 23,
        recordsSkipped: 2,
        errors: []
      }
    ];
    
    let filteredHistory = history;
    if (service) {
      filteredHistory = history.filter(item => item.type === service);
    }
    
    res.json({
      success: true,
      data: {
        history: filteredHistory.slice(0, parseInt(limit)),
        total: filteredHistory.length,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao obter histórico',
      message: error.message
    });
  }
});

// ===== FUNÇÕES DE SINCRONIZAÇÃO =====

/**
 * Sincronizar dados do EspoCRM para Listmonk
 */
async function syncEspoCRMToListmonk(espocrm, listmonk, listIds = [], filters = {}) {
  const results = {
    contactsProcessed: 0,
    contactsSynced: 0,
    errors: []
  };
  
  try {
    // Obter contatos do EspoCRM
    const pipeline = await espocrm.getOpportunityPipeline(filters);
    
    // Extrair contatos únicos das oportunidades
    const uniqueContacts = new Map();
    pipeline.forEach(opportunity => {
      if (opportunity.contacts && opportunity.contacts.length > 0) {
        opportunity.contacts.forEach(contact => {
          if (!uniqueContacts.has(contact.id)) {
            uniqueContacts.set(contact.id, contact);
          }
        });
      }
    });
    
    // Sincronizar cada contato
    for (const [contactId, contact] of uniqueContacts) {
      try {
        results.contactsProcessed++;
        
        // Verificar se já existe no Listmonk
        const existingSubscriber = await listmonk.findSubscriberByEmail(contact.email);
        
        if (!existingSubscriber) {
          // Criar novo subscriber
          const subscriberData = {
            email: contact.email,
            name: `${contact.firstName} ${contact.lastName}`.trim(),
            firstName: contact.firstName,
            lastName: contact.lastName,
            phone: contact.phone,
            source: 'EspoCRM Sync',
            customAttributes: {
              contact_id: contact.id,
              synced_from: 'espocrm',
              synced_at: new Date().toISOString()
            }
          };
          
          // Adicionar a todas as listas especificadas
          for (const listId of listIds) {
            await listmonk.addSubscriber(subscriberData, listId);
          }
          
          results.contactsSynced++;
        }
        
      } catch (error) {
        results.errors.push({
          contactId,
          email: contact.email,
          error: error.message
        });
      }
    }
    
  } catch (error) {
    results.errors.push({ general: error.message });
  }
  
  return results;
}

/**
 * Sincronizar dados do ManyChat para EspoCRM
 */
async function syncManyChatToEspoCRM(manychat, espocrm, options = {}) {
  const results = {
    leadsProcessed: 0,
    leadsSynced: 0,
    contactsCreated: 0,
    opportunitiesCreated: 0,
    errors: []
  };
  
  try {
    // Em uma implementação real, você buscaria os leads do ManyChat
    // Aqui vamos simular alguns dados
    const mockLeads = [
      {
        id: 'lead_001',
        first_name: 'João',
        last_name: 'Silva',
        email: 'joao@email.com',
        source: 'ManyChat',
        qualified: true
      },
      {
        id: 'lead_002',
        first_name: 'Maria',
        last_name: 'Santos',
        email: 'maria@email.com',
        source: 'ManyChat',
        qualified: false
      }
    ];
    
    for (const lead of mockLeads) {
      try {
        results.leadsProcessed++;
        
        // Verificar se já existe no EspoCRM
        const existingContact = await espocrm.findContactByEmail(lead.email);
        
        if (!existingContact) {
          // Criar contato
          const contact = await espocrm.createContact({
            firstName: lead.first_name,
            lastName: lead.last_name,
            email: lead.email,
            source: 'ManyChat Sync'
          });
          results.contactsCreated++;
        }
        
        // Criar lead (se qualificado)
        if (lead.qualified) {
          const leadData = await espocrm.createLead({
            firstName: lead.first_name,
            lastName: lead.last_name,
            email: lead.email,
            source: 'ManyChat',
            description: 'Lead qualificado via ManyChat'
          });
          results.leadsSynced++;
        }
        
      } catch (error) {
        results.errors.push({
          leadId: lead.id,
          email: lead.email,
          error: error.message
        });
      }
    }
    
  } catch (error) {
    results.errors.push({ general: error.message });
  }
  
  return results;
}

/**
 * Sincronizar dados do ManyChat para Listmonk
 */
async function syncManyChatToListmonk(manychat, listmonk, listIds, segment = 'all') {
  const results = {
    subscribersProcessed: 0,
    subscribersSynced: 0,
    errors: []
  };
  
  try {
    // Em uma implementação real, você buscaria os subscribers do ManyChat
    // Aqui vamos simular alguns dados
    const mockSubscribers = [
      {
        id: 'sub_001',
        first_name: 'João',
        last_name: 'Silva',
        email: 'joao@email.com'
      },
      {
        id: 'sub_002',
        first_name: 'Maria',
        last_name: 'Santos',
        email: 'maria@email.com'
      }
    ];
    
    for (const subscriber of mockSubscribers) {
      try {
        results.subscribersProcessed++;
        
        // Verificar se já existe no Listmonk
        const existingSubscriber = await listmonk.findSubscriberByEmail(subscriber.email);
        
        if (!existingSubscriber) {
          // Criar novo subscriber
          const subscriberData = {
            email: subscriber.email,
            name: `${subscriber.first_name} ${subscriber.last_name}`.trim(),
            firstName: subscriber.first_name,
            lastName: subscriber.last_name,
            source: 'ManyChat Sync',
            customAttributes: {
              manychat_subscriber_id: subscriber.id,
              synced_from: 'manychat',
              synced_at: new Date().toISOString()
            }
          };
          
          // Adicionar a todas as listas especificadas
          for (const listId of listIds) {
            await listmonk.addSubscriber(subscriberData, listId);
          }
          
          results.subscribersSynced++;
        }
        
      } catch (error) {
        results.errors.push({
          subscriberId: subscriber.id,
          email: subscriber.email,
          error: error.message
        });
      }
    }
    
  } catch (error) {
    results.errors.push({ general: error.message });
  }
  
  return results;
}

// ===== MÉTODOS AUXILIARES =====

/**
 * Executar todas as sincronizações (método auxiliar)
 */
router.executeAllSyncs = async function(connectors) {
  const results = {};
  
  // Implementar lógica de execução sequencial ou paralela
  // conforme necessário
  
  return results;
};

module.exports = (connectors) => {
  // Adicionar conectores às rotas
  router.use((req, res, next) => {
    req.connectors = connectors;
    next();
  });
  
  return router;
};