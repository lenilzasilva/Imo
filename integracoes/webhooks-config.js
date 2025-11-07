// Webhooks Configuration - Plataforma Imobiliária
// Arquivo: /workspace/integracoes/webhooks-config.js

import { createClient } from '@supabase/supabase-js';

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// 1. MANYCHAT WEBHOOK
// ===================

export async function handleManyChatWebhook(req, res) {
  try {
    const { data, event, user } = req.body;
    
    console.log('ManyChat Webhook Received:', { event, user });

    switch (event) {
      case 'lead_generated':
        await processManyChatLead(data);
        break;
      
      case 'subscriber_added':
        await processManyChatSubscriber(data);
        break;
      
      case 'message_sent':
        await logManyChatMessage(data);
        break;
      
      default:
        console.log('Unhandled ManyChat event:', event);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('ManyChat Webhook Error:', error);
    res.status(500).json({ error: error.message });
  }
}

async function processManyChatLead(leadData) {
  const lead = {
    name: leadData.first_name || 'WhatsApp User',
    email: leadData.email || null,
    phone: leadData.phone,
    source: 'whatsapp',
    score: 85, // Alta prioridade
    status: 'new',
    lead_source: 'manychat',
    notes: `Lead qualificado via WhatsApp/ManyChat. 
            Interest: ${leadData.field_values?.property_interest || 'N/A'}
            Budget: ${leadData.field_values?.budget || 'N/A'}
            Location: ${leadData.field_values?.location || 'N/A'}`,
    created_at: new Date().toISOString()
  };

  // Salvar no Supabase
  const { data, error } = await supabase
    .from('leads')
    .insert([lead])
    .select()
    .single();

  if (error) throw error;

  // Log da atividade
  await logLeadActivity(data.id, 'lead_created', 'Lead criado automaticamente via ManyChat');
  
  // Disparar sequência de email
  await triggerWelcomeSequence(data.id);
  
  console.log('ManyChat Lead Processed:', data.id);
}

async function processManyChatSubscriber(subscriberData) {
  // Atualizar ou criar lead com informações básicas
  const lead = {
    name: subscriberData.first_name || 'WhatsApp User',
    phone: subscriberData.phone,
    source: 'whatsapp',
    lead_source: 'manychat',
    status: 'subscriber',
    updated_at: new Date().toISOString()
  };

  // Upsert (insert or update)
  const { error } = await supabase
    .from('leads')
    .upsert(lead, { onConflict: 'phone' });

  if (error) throw error;
}

async function logManyChatMessage(messageData) {
  // Log da conversa para análise
  const logEntry = {
    type: 'whatsapp_message',
    user_id: messageData.user_id,
    content: messageData.content,
    direction: 'outbound',
    channel: 'manychat',
    created_at: new Date().toISOString()
  };

  const { error } = await supabase
    .from('activity_logs')
    .insert([logEntry]);

  if (error) throw error;
}

// 2. LISTMONK WEBHOOK
// ===================

export async function handleListmonkWebhook(req, res) {
  try {
    const { type, data } = req.body;
    
    console.log('Listmonk Webhook Received:', { type, data });

    switch (type) {
      case 'subscriber.created':
        await processListmonkSubscriber(data);
        break;
      
      case 'campaign.sent':
        await logCampaignSent(data);
        break;
      
      case 'link.clicked':
        await trackEmailClick(data);
        break;
      
      default:
        console.log('Unhandled Listmonk event:', type);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Listmonk Webhook Error:', error);
    res.status(500).json({ error: error.message });
  }
}

async function processListmonkSubscriber(subscriberData) {
  // Verificar se já existe no sistema
  const { data: existingLead } = await supabase
    .from('leads')
    .select('*')
    .eq('email', subscriberData.email)
    .single();

  if (existingLead) {
    // Atualizar status se necessário
    const { error } = await supabase
      .from('leads')
      .update({ 
        email_subscribed: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', existingLead.id);

    if (error) throw error;
  } else {
    // Criar novo lead
    const lead = {
      name: subscriberData.name || 'Newsletter Subscriber',
      email: subscriberData.email,
      source: 'email',
      lead_source: 'listmonk',
      status: 'subscriber',
      email_subscribed: true,
      notes: 'Inscrito via newsletter',
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select()
      .single();

    if (error) throw error;
    
    await logLeadActivity(data.id, 'email_subscription', 'Inscrição na newsletter');
  }
}

async function logCampaignSent(campaignData) {
  const logEntry = {
    type: 'campaign_sent',
    campaign_id: campaignData.campaign_id,
    content: `Campanha "${campaignData.subject}" enviada`,
    metadata: {
      subject: campaignData.subject,
      recipients: campaignData.recipients
    },
    created_at: new Date().toISOString()
  };

  const { error } = await supabase
    .from('activity_logs')
    .insert([logEntry]);

  if (error) throw error;
}

async function trackEmailClick(clickData) {
  // Rastrear cliques em emails para analytics
  const { error } = await supabase
    .from('activity_logs')
    .insert([{
      type: 'email_click',
      lead_id: clickData.subscriber_id,
      content: `Clique em link: ${clickData.link}`,
      metadata: {
        link: clickData.link,
        campaign_id: clickData.campaign_id
      },
      created_at: new Date().toISOString()
    }]);

  if (error) throw error;
}

// 3. ESPOCRM WEBHOOK
// ==================

export async function handleEspoCRMWebhook(req, res) {
  try {
    const { data } = req.body;
    
    console.log('EspoCRM Webhook Received:', data);

    // Processar mudanças de status do lead
    if (data.entityType === 'Lead') {
      await syncEspoCRMLead(data);
    }

    // Processar mudanças na propriedade
    if (data.entityType === 'Property') {
      await syncEspoCRMProperty(data);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('EspoCRM Webhook Error:', error);
    res.status(500).json({ error: error.message });
  }
}

async function syncEspoCRMLead(crmLead) {
  // Mapear campos do CRM para nossa estrutura
  const leadUpdate = {
    status: mapCRMStatus(crmLead.stage),
    estimated_value: crmLead.amount,
    next_action: crmLead.nextStep,
    assigned_broker: crmLead.assignedUserId,
    updated_at: new Date().toISOString()
  };

  // Atualizar no Supabase
  const { error } = await supabase
    .from('leads')
    .update(leadUpdate)
    .eq('email', crmLead.emailAddress);

  if (error) throw error;

  // Log da sincronização
  await logLeadActivity(
    crmLead.id, 
    'crm_sync', 
    `Sincronizado com EspoCRM - Status: ${crmLead.stage}`
  );
}

async function syncEspoCRMProperty(crmProperty) {
  const propertyUpdate = {
    status: mapCRMPropertyStatus(crmProperty.status),
    updated_at: new Date().toISOString()
  };

  const { error } = await supabase
    .from('properties')
    .update(propertyUpdate)
    .eq('title', crmProperty.name);

  if (error) throw error;
}

// 4. UTILITÁRIOS
// ==============

async function logLeadActivity(leadId, action, description) {
  const { error } = await supabase
    .from('lead_activities')
    .insert([{
      lead_id: leadId,
      type: action,
      description: description,
      created_at: new Date().toISOString()
    }]);

  if (error) throw error;
}

async function triggerWelcomeSequence(leadId) {
  // Disparar sequência de email de boas-vindas
  const { error } = await supabase
    .from('campaigns')
    .insert([{
      name: `Welcome Sequence - Lead ${leadId}`,
      type: 'email',
      status: 'scheduled',
      target_leads: [leadId],
      scheduled_at: new Date(Date.now() + 300000).toISOString(), // 5 minutos
      template: 'welcome_sequence',
      created_at: new Date().toISOString()
    }]);

  if (error) throw error;
}

function mapCRMStatus(crmStage) {
  const statusMap = {
    'New': 'new',
    'Qualified': 'qualified',
    'Proposal': 'proposal',
    'Negotiation': 'negotiation',
    'Closed Won': 'closed_won',
    'Closed Lost': 'closed_lost'
  };

  return statusMap[crmStage] || 'new';
}

function mapCRMPropertyStatus(crmStatus) {
  const statusMap = {
    'Available': 'available',
    'Under Contract': 'pending',
    'Sold': 'sold',
    'Withdrawn': 'withdrawn'
  };

  return statusMap[crmStatus] || 'available';
}

// 5. TESTE DOS WEBHOOKS
// ====================

export async function testWebhook(webhookType, testData) {
  const testFunctions = {
    manychat: handleManyChatWebhook,
    listmonk: handleListmonkWebhook,
    espocrm: handleEspoCRMWebhook
  };

  const handler = testFunctions[webhookType];
  if (!handler) {
    throw new Error(`Webhook type ${webhookType} not found`);
  }

  // Simular request
  const mockReq = { body: testData };
  const mockRes = {
    status: (code) => ({ json: (data) => ({ code, data }) }),
    json: (data) => ({ code: 200, data })
  };

  return await handler(mockReq, mockRes);
}

// 6. CONFIGURAÇÃO DOS ENDPOINTS
// =============================

export const webhookEndpoints = {
  // ManyChat: https://axmohiczjbpv.space.minimax.io/webhooks/manychat
  manychat: {
    url: '/webhooks/manychat',
    method: 'POST',
    handler: handleManyChatWebhook,
    events: ['lead_generated', 'subscriber_added', 'message_sent']
  },

  // Listmonk: https://axmohiczjbpv.space.minimax.io/webhooks/listmonk
  listmonk: {
    url: '/webhooks/listmonk',
    method: 'POST',
    handler: handleListmonkWebhook,
    events: ['subscriber.created', 'campaign.sent', 'link.clicked']
  },

  // EspoCRM: https://axmohiczjbpv.space.minimax.io/webhooks/espocrm
  espocrm: {
    url: '/webhooks/espocrm',
    method: 'POST',
    handler: handleEspoCRMWebhook,
    events: ['entity.updated', 'lead.stage_changed', 'property.status_changed']
  }
};

// 7. VALIDAÇÃO DE WEBHOOKS
// ========================

export function validateWebhookSignature(req, service) {
  const signature = req.headers['x-webhook-signature'];
  
  switch (service) {
    case 'manychat':
      return req.headers['x-manychat-signature'] === req.body.signature;
    
    case 'listmonk':
      return req.headers['x-listmonk-signature'] === req.body.signature;
    
    case 'espocrm':
      return req.headers['x-espocrm-signature'] === req.body.signature;
    
    default:
      return true; // Permitir se não há validação configurada
  }
}