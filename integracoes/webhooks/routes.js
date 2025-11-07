/**
 * Rotas de Webhooks
 * Gerencia webhooks do ManyChat e outros serviços
 */

const express = require('express');
const router = express.Router();
const crypto = require('crypto');

// ===== WEBHOOKS MANYCHAT =====

/**
 * Webhook principal do ManyChat
 * POST /webhooks/manychat
 */
router.post('/manychat', async (req, res) => {
  try {
    const payload = req.body;
    const signature = req.get('X-ManyChat-Signature');
    
    // Log do webhook recebido
    console.log('Webhook ManyChat recebido:', {
      event: payload.event,
      timestamp: new Date().toISOString(),
      data: payload.data
    });
    
    // Processar webhook usando o conector ManyChat
    const result = await req.manychatConnector.processWebhook(payload, signature);
    
    // Responder baseado no resultado
    if (result.processed) {
      res.json({
        success: true,
        message: 'Webhook processado com sucesso',
        data: result
      });
    } else {
      res.status(200).json({
        success: true,
        message: 'Webhook recebido mas não processado',
        reason: result.reason,
        data: result
      });
    }
    
  } catch (error) {
    console.error('Erro no webhook ManyChat:', error);
    
    res.status(500).json({
      success: false,
      error: 'Erro interno no processamento do webhook',
      message: error.message
    });
  }
});

/**
 * Verificação do webhook do ManyChat
 * GET /webhooks/manychat/verify
 */
router.get('/manychat/verify', (req, res) => {
  const { 'hub.verify_token': verifyToken, 'hub.challenge': challenge } = req.query;
  
  // Verificar se o token de verificação corresponde ao configurado
  if (verifyToken === req.manychatConnector.config.verifyToken) {
    res.status(200).send(challenge);
  } else {
    res.status(403).json({
      success: false,
      error: 'Token de verificação inválido'
    });
  }
});

// ===== WEBHOOKS ESPOCRM =====

/**
 * Webhook do EspoCRM para atualizações
 * POST /webhooks/espo-crm
 */
router.post('/espo-crm', async (req, res) => {
  try {
    const payload = req.body;
    
    console.log('Webhook EspoCRM recebido:', {
      event: payload.event,
      entity: payload.entity,
      entityId: payload.entityId,
      timestamp: new Date().toISOString()
    });
    
    // Processar evento do EspoCRM
    let result = { processed: false };
    
    switch (payload.event) {
      case 'entity.create':
        result = await handleEspoCRMCreate(payload);
        break;
      case 'entity.update':
        result = await handleEspoCRMUpdate(payload);
        break;
      case 'entity.delete':
        result = await handleEspoCRMDelete(payload);
        break;
      default:
        console.log(`Evento EspoCRM não tratado: ${payload.event}`);
        result = { processed: false, reason: 'unsupported_event' };
    }
    
    res.json({
      success: true,
      processed: result.processed,
      data: result
    });
    
  } catch (error) {
    console.error('Erro no webhook EspoCRM:', error);
    
    res.status(500).json({
      success: false,
      error: 'Erro interno no processamento do webhook',
      message: error.message
    });
  }
});

// ===== WEBHOOKS LISTMONK =====

/**
 * Webhook do Listmonk para eventos de email
 * POST /webhooks/listmonk
 */
router.post('/listmonk', async (req, res) => {
  try {
    const payload = req.body;
    
    console.log('Webhook Listmonk recebido:', {
      event: payload.event,
      campaignId: payload.campaignId,
      timestamp: new Date().toISOString()
    });
    
    // Processar evento do Listmonk
    let result = { processed: false };
    
    switch (payload.event) {
      case 'campaign.sent':
        result = await handleListmonkCampaignSent(payload);
        break;
      case 'email.open':
        result = await handleListmonkEmailOpen(payload);
        break;
      case 'email.click':
        result = await handleListmonkEmailClick(payload);
        break;
      case 'email.bounce':
        result = await handleListmonkEmailBounce(payload);
        break;
      case 'email.unsubscribe':
        result = await handleListmonkUnsubscribe(payload);
        break;
      default:
        console.log(`Evento Listmonk não tratado: ${payload.event}`);
        result = { processed: false, reason: 'unsupported_event' };
    }
    
    res.json({
      success: true,
      processed: result.processed,
      data: result
    });
    
  } catch (error) {
    console.error('Erro no webhook Listmonk:', error);
    
    res.status(500).json({
      success: false,
      error: 'Erro interno no processamento do webhook',
      message: error.message
    });
  }
});

// ===== HANDLERS ESPOCRM =====

/**
 * Handler para criação de entidades no EspoCRM
 */
async function handleEspoCRMCreate(payload) {
  const { entity, data } = payload;
  
  console.log(`Processando criação de ${entity}:`, data);
  
  // Implementar lógica específica baseada no tipo de entidade
  switch (entity) {
    case 'Contact':
      // Sincronizar com outras ferramentas
      if (req.listmonkConnector) {
        await req.listmonkConnector.addSubscriber({
          email: data.email,
          name: `${data.firstName} ${data.lastName}`,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone
        }, 'default_list_id');
      }
      break;
      
    case 'Lead':
      // Disparar sequência de email onboarding
      console.log('Lead criado, disparando sequência de onboarding');
      break;
      
    case 'Opportunity':
      // Notificar equipe de vendas
      console.log('Oportunidade criada, notificando equipe');
      break;
  }
  
  return { processed: true, action: 'create', entity };
}

/**
 * Handler para atualização de entidades no EspoCRM
 */
async function handleEspoCRMUpdate(payload) {
  const { entity, data, changes } = payload;
  
  console.log(`Processando atualização de ${entity}:`, changes);
  
  // Implementar lógica específica baseada nas mudanças
  if (entity === 'Opportunity' && changes.stage) {
    // Disparar ações baseadas no novo estágio
    switch (changes.stage) {
      case 'Closed Won':
        console.log('Oportunidade ganha, disparando sequência de onboarding de cliente');
        break;
      case 'Closed Lost':
        console.log('Oportunidade perdida, iniciando sequência de reativação');
        break;
    }
  }
  
  return { processed: true, action: 'update', entity, changes };
}

/**
 * Handler para exclusão de entidades no EspoCRM
 */
async function handleEspoCRMDelete(payload) {
  const { entity, entityId } = payload;
  
  console.log(`Processando exclusão de ${entity}:`, entityId);
  
  // Implementar lógica de limpeza/sincronização
  return { processed: true, action: 'delete', entity, entityId };
}

// ===== HANDLERS LISTMONK =====

/**
 * Handler para campanha enviada
 */
async function handleListmonkCampaignSent(payload) {
  const { campaignId, sentCount, timestamp } = payload;
  
  console.log(`Campanha ${campaignId} enviada para ${sentCount} destinatários`);
  
  // Atualizar métricas da campanha
  // Disparar notificações se necessário
  
  return { processed: true, action: 'campaign_sent', campaignId, sentCount };
}

/**
 * Handler para abertura de email
 */
async function handleListmonkEmailOpen(payload) {
  const { campaignId, subscriberId, timestamp } = payload;
  
  console.log(`Email aberto - Campanha: ${campaignId}, Subscriber: ${subscriberId}`);
  
  // Atualizar scoring do lead
  // Disparar emails de follow-up
  
  return { processed: true, action: 'email_opened', campaignId, subscriberId };
}

/**
 * Handler para clique em email
 */
async function handleListmonkEmailClick(payload) {
  const { campaignId, subscriberId, link, timestamp } = payload;
  
  console.log(`Link clicado - Campanha: ${campaignId}, Link: ${link}`);
  
  // Atualizar scoring do lead
  // Disparar ações baseadas no tipo de link
  
  return { processed: true, action: 'email_clicked', campaignId, subscriberId, link };
}

/**
 * Handler para bounce de email
 */
async function handleListmonkEmailBounce(payload) {
  const { campaignId, subscriberId, bounceType, timestamp } = payload;
  
  console.log(`Email bounce - Campanha: ${campaignId}, Tipo: ${bounceType}`);
  
  // Marcar email como inválido
  // Remover de listas automáticas
  
  if (bounceType === 'hard') {
    // Hard bounce - remover definitivamente
    console.log('Hard bounce detectado, removendo subscriber');
  }
  
  return { processed: true, action: 'email_bounced', campaignId, subscriberId, bounceType };
}

/**
 * Handler para unsubscribe
 */
async function handleListmonkUnsubscribe(payload) {
  const { campaignId, subscriberId, timestamp } = payload;
  
  console.log(`Unsubscribe - Campanha: ${campaignId}, Subscriber: ${subscriberId}`);
  
  // Marcar como opt-out em outros sistemas
  // Atualizar preferências
  
  return { processed: true, action: 'unsubscribed', campaignId, subscriberId };
}

// ===== WEBHOOKS GENÉRICOS =====

/**
 * Endpoint genérico para outros webhooks
 * POST /webhooks/generic/:service
 */
router.post('/generic/:service', async (req, res) => {
  try {
    const { service } = req.params;
    const payload = req.body;
    
    console.log(`Webhook genérico de ${service}:`, payload);
    
    // Aqui você pode implementar handlers específicos para cada serviço
    // ou redirecionar para conectores apropriados
    
    res.json({
      success: true,
      message: `Webhook ${service} processado`,
      processed: true
    });
    
  } catch (error) {
    console.error('Erro no webhook genérico:', error);
    
    res.status(500).json({
      success: false,
      error: 'Erro interno no processamento do webhook',
      message: error.message
    });
  }
});

// ===== TESTE DE WEBHOOKS =====

/**
 * Teste de webhook (simulado)
 * POST /webhooks/test/:service
 */
router.post('/test/:service', async (req, res) => {
  try {
    const { service } = req.params;
    const { event, data } = req.body;
    
    // Criar payload de teste
    const testPayload = {
      event: event || 'test_event',
      data: {
        id: 'test_' + Date.now(),
        timestamp: new Date().toISOString(),
        test: true,
        ...data
      }
    };
    
    let result;
    
    switch (service) {
      case 'manychat':
        result = await req.manychatConnector.processWebhook(testPayload, 'test_token');
        break;
      case 'espocrm':
        result = await handleEspoCRMCreate({ entity: 'Test', data: testPayload.data });
        break;
      case 'listmonk':
        result = await handleListmonkEmailOpen({ ...testPayload.data, campaignId: 'test' });
        break;
      default:
        result = { processed: false, reason: 'service_not_supported' };
    }
    
    res.json({
      success: true,
      message: `Teste de webhook ${service} concluído`,
      data: {
        service,
        testPayload,
        result
      }
    });
    
  } catch (error) {
    console.error('Erro no teste de webhook:', error);
    
    res.status(500).json({
      success: false,
      error: 'Erro interno no teste do webhook',
      message: error.message
    });
  }
});

// ===== CONFIGURAÇÃO DE WEBHOOKS =====

/**
 * Obter URLs de webhook configuradas
 * GET /webhooks/config
 */
router.get('/config', (req, res) => {
  const baseUrl = req.get('host');
  const protocol = req.get('X-Forwarded-Proto') || 'http';
  
  res.json({
    success: true,
    data: {
      baseUrl: `${protocol}://${baseUrl}`,
      webhooks: {
        manychat: `${protocol}://${baseUrl}/webhooks/manychat`,
        espocrm: `${protocol}://${baseUrl}/webhooks/espo-crm`,
        listmonk: `${protocol}://${baseUrl}/webhooks/listmonk`,
        generic: `${protocol}://${baseUrl}/webhooks/generic/:service`
      },
      verifyTokens: {
        manychat: req.manychatConnector.config.verifyToken ? 'configured' : 'not_configured'
      }
    }
  });
});

module.exports = (connectors) => {
  // Adicionar conectores às rotas
  router.use((req, res, next) => {
    req.manychatConnector = connectors.manychat;
    req.listmonkConnector = connectors.listmonk;
    req.espocrmConnector = connectors.espocrm;
    next();
  });
  
  return router;
};