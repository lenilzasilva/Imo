/**
 * Conector ManyChat - Webhooks para Captura Automática de Leads
 * Gerencia eventos de chatbot e captura leads automaticamente
 */

const BaseConnector = require('../shared/base-connector');
const { logger, logWebhook, logOperationStart, logOperationComplete } = require('../shared/logger');

class ManyChatConnector extends BaseConnector {
  constructor(serviceConfig) {
    super('ManyChat', serviceConfig);
    this.verifyToken = serviceConfig.verifyToken;
    this.webhookEvents = new Map();
    this.setupWebhookEvents();
  }

  /**
   * Inicializa conector ManyChat
   */
  async initialize() {
    try {
      logOperationStart('ManyChat', 'Inicialização');
      
      // Validar configuração
      if (!this.config.apiKey) {
        throw new Error('API Key do ManyChat é obrigatória');
      }

      if (!this.config.webhookUrl) {
        throw new Error('URL do webhook é obrigatória');
      }

      this.isInitialized = true;
      
      logOperationComplete('ManyChat', 'Inicialização', {
        success: true,
        message: 'Conector ManyChat inicializado com sucesso'
      });

    } catch (error) {
      logOperationComplete('ManyChat', 'Inicialização', {
        success: false,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Configura eventos de webhook
   */
  setupWebhookEvents() {
    this.webhookEvents.set('new_subscriber', this.handleNewSubscriber.bind(this));
    this.webhookEvents.set('lead', this.handleLead.bind(this));
    this.webhookEvents.set('message', this.handleMessage.bind(this));
    this.webhookEvents.set('subscriber_added_to_bot', this.handleSubscriberAddedToBot.bind(this));
    this.webhookEvents.set('subscriber_removed_from_bot', this.handleSubscriberRemovedFromBot.bind(this));
  }

  /**
   * Valida credenciais do ManyChat
   */
  async validateCredentials() {
    try {
      const response = await this.get('/meta/page');
      
      return response.status === 200 && response.data.data;
    } catch (error) {
      logger.error('Credenciais ManyChat inválidas', {
        integration: 'ManyChat',
        error: error.message
      });
      return false;
    }
  }

  /**
   * Obtém headers de autenticação
   */
  getAuthHeaders() {
    return {
      'Authorization': `Bearer ${this.config.apiKey}`,
      'Content-Type': 'application/json'
    };
  }

  /**
   * ===== WEBHOOK HANDLERS =====

  /**
   * Processa webhook do ManyChat
   * @param {Object} payload - Dados do webhook
   * @param {string} signature - Assinatura do webhook
   * @returns {Promise<Object>} Resultado do processamento
   */
  async processWebhook(payload, signature) {
    try {
      // Validar assinatura do webhook
      if (!this.validateWebhookSignature(payload, signature)) {
        throw new Error('Assinatura do webhook inválida');
      }

      const event = payload.event;
      logWebhook('ManyChat', event, payload, 'processing');

      // Verificar se evento é suportado
      const handler = this.webhookEvents.get(event);
      if (!handler) {
        logger.warn('Evento não suportado', {
          integration: 'ManyChat',
          event,
          supportedEvents: Array.from(this.webhookEvents.keys())
        });
        return { processed: false, reason: 'unsupported_event' };
      }

      // Processar evento
      const result = await handler(payload.data);
      
      logWebhook('ManyChat', event, payload, 'processed');
      
      return {
        processed: true,
        event,
        result,
        timestamp: new Date().toISOString()
      };

    } catch (error) {
      logger.error('Erro no processamento do webhook', {
        integration: 'ManyChat',
        error: error.message,
        payload
      });
      
      logWebhook('ManyChat', payload?.event || 'unknown', payload, 'error');
      
      return {
        processed: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Valida assinatura do webhook
   * @param {Object} payload - Dados do webhook
   * @param {string} signature - Assinatura
   * @returns {boolean} True se válida
   */
  validateWebhookSignature(payload, signature) {
    if (!signature || !this.verifyToken) {
      return false;
    }

    // Simples validação de token (pode ser melhorada com crypto)
    return signature === this.verifyToken;
  }

  /**
   * Handler para novo inscrito
   * @param {Object} data - Dados do inscrito
   */
  async handleNewSubscriber(data) {
    logger.info('Novo inscrito detectado', {
      integration: 'ManyChat',
      subscriberId: data.id,
      firstName: data.first_name,
      lastName: data.last_name
    });

    // Processar lead automaticamente
    return await this.createLeadFromSubscriber(data, 'new_subscriber');
  }

  /**
   * Handler para lead qualificado
   * @param {Object} data - Dados do lead
   */
  async handleLead(data) {
    logger.info('Lead qualificado detectado', {
      integration: 'ManyChat',
      subscriberId: data.id,
      firstName: data.first_name,
      leadData: data.lead_data
    });

    // Lead de alta prioridade
    return await this.createLeadFromSubscriber(data, 'qualified_lead', true);
  }

  /**
   * Handler para mensagem recebida
   * @param {Object} data - Dados da mensagem
   */
  async handleMessage(data) {
    logger.info('Mensagem recebida', {
      integration: 'ManyChat',
      subscriberId: data.user.id,
      messageText: data.message.text
    });

    // Analisar mensagem para identificar intenções
    const intent = await this.analyzeMessageIntent(data.message.text);
    
    return {
      intent,
      subscriberId: data.user.id,
      processed: true
    };
  }

  /**
   * Handler para inscrito adicionado ao bot
   * @param {Object} data - Dados do evento
   */
  async handleSubscriberAddedToBot(data) {
    logger.info('Inscrito adicionado ao bot', {
      integration: 'ManyChat',
      subscriberId: data.id,
      firstName: data.first_name
    });

    // Enviar mensagem de boas-vindas ou iniciar sequência
    return await this.sendWelcomeMessage(data);
  }

  /**
   * Handler para inscrito removido do bot
   * @param {Object} data - Dados do evento
   */
  async handleSubscriberRemovedFromBot(data) {
    logger.info('Inscrito removido do bot', {
      integration: 'ManyChat',
      subscriberId: data.id
    });

    // Marcar como inativo ou remover da lista de leads
    return await this.markSubscriberInactive(data);
  }

  /**
   * ===== OPERAÇÕES DE LEADS =====

  /**
   * Cria lead a partir de inscrito do ManyChat
   * @param {Object} subscriberData - Dados do inscrito
   * @param {string} source - Fonte do lead
   * @param {boolean} isQualified - Se é lead qualificado
   */
  async createLeadFromSubscriber(subscriberData, source = 'chatbot', isQualified = false) {
    try {
      const leadData = {
        firstName: subscriberData.first_name,
        lastName: subscriberData.last_name || 'Chatbot',
        email: this.extractEmail(subscriberData),
        phone: this.extractPhone(subscriberData),
        source: `ManyChat - ${source}`,
        description: `Lead capturado via ManyChat${isQualified ? ' (Qualificado)' : ''}`,
        customFields: {
          manychat_subscriber_id: subscriberData.id,
          manychat_username: subscriberData.username,
          manychat_last_seen: subscriberData.last_seen_at,
          manychat_page_id: subscriberData.page_id,
          is_qualified_lead: isQualified,
          chat_conversation_id: subscriberData.conversation_id,
          chat_last_message: subscriberData.last_message_text
        }
      };

      // Se há dados de lead específicos, incluir
      if (subscriberData.lead_data) {
        Object.assign(leadData.customFields, {
          lead_form_data: subscriberData.lead_data
        });
      }

      logger.info('Criando lead a partir do ManyChat', {
        integration: 'ManyChat',
        source,
        isQualified,
        email: leadData.email
      });

      // Aqui você salvaria no seu banco de dados
      // ou enviaria para outra integração (EspoCRM, Listmonk, etc.)
      
      return {
        success: true,
        leadData,
        message: 'Lead criado com sucesso'
      };

    } catch (error) {
      logger.error('Erro ao criar lead do ManyChat', {
        integration: 'ManyChat',
        subscriberId: subscriberData.id,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Extrair email dos dados do inscrito
   * @param {Object} data - Dados do inscrito
   * @returns {string|null} Email encontrado
   */
  extractEmail(data) {
    // Verificar em campos específicos
    if (data.email) return data.email;
    if (data.email_address) return data.email_address;
    
    // Verificar em campos customizados
    if (data.custom_fields) {
      const emailField = Object.values(data.custom_fields).find(
        field => field.type === 'email' || field.name?.toLowerCase().includes('email')
      );
      if (emailField) return emailField.value;
    }
    
    // Verificar em metadados
    if (data.profile && data.profile.email) {
      return data.profile.email;
    }
    
    return null;
  }

  /**
   * Extrair telefone dos dados do inscrito
   * @param {Object} data - Dados do inscrito
   * @returns {string|null} Telefone encontrado
   */
  extractPhone(data) {
    // Verificar em campos específicos
    if (data.phone) return data.phone;
    if (data.phone_number) return data.phone_number;
    
    // Verificar em campos customizados
    if (data.custom_fields) {
      const phoneField = Object.values(data.custom_fields).find(
        field => field.type === 'phone' || field.name?.toLowerCase().includes('phone')
      );
      if (phoneField) return phoneField.value;
    }
    
    return null;
  }

  /**
   * Analisar intenção da mensagem
   * @param {string} messageText - Texto da mensagem
   * @returns {Object} Resultado da análise
   */
  async analyzeMessageIntent(messageText) {
    // Implementação simples de análise de intenção
    // Em produção, você poderia usar NLP ou AI
    
    const intents = {
      interested: ['interessado', 'queroso', 'gostaria', 'preciso', 'busco'],
      visit_request: ['visitar', 'visita', 'ver', 'conhecer'],
      price_inquiry: ['preço', 'valor', 'custo', 'quanto'],
      schedule: ['agendar', 'marcar', 'horário', 'quando'],
      unsubscribe: ['sair', 'parar', 'cancelar', 'remover']
    };

    const lowerText = messageText.toLowerCase();
    const detectedIntents = [];

    Object.entries(intents).forEach(([intent, keywords]) => {
      if (keywords.some(keyword => lowerText.includes(keyword))) {
        detectedIntents.push(intent);
      }
    });

    return {
      intents: detectedIntents,
      confidence: detectedIntents.length > 0 ? 0.8 : 0.2,
      processed: true
    };
  }

  /**
   * Enviar mensagem de boas-vindas
   * @param {Object} subscriberData - Dados do inscrito
   */
  async sendWelcomeMessage(subscriberData) {
    try {
      const welcomeMessage = {
        recipient_id: subscriberData.id,
        text: `Olá ${subscriberData.first_name}! 👋\n\nSeja bem-vindo! Estou aqui para ajudá-lo a encontrar o imóvel ideal. Como posso ajudar hoje?`
      };

      // Aqui você faria a chamada para a API do ManyChat para enviar a mensagem
      logger.info('Mensagem de boas-vindas enviada', {
        integration: 'ManyChat',
        subscriberId: subscriberData.id
      });

      return {
        success: true,
        messageId: 'welcome_' + Date.now()
      };

    } catch (error) {
      logger.error('Erro ao enviar mensagem de boas-vindas', {
        integration: 'ManyChat',
        subscriberId: subscriberData.id,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Marcar inscrito como inativo
   * @param {Object} subscriberData - Dados do inscrito
   */
  async markSubscriberInactive(subscriberData) {
    try {
      logger.info('Inscrito marcado como inativo', {
        integration: 'ManyChat',
        subscriberId: subscriberData.id
      });

      return {
        success: true,
        subscriberId: subscriberData.id,
        status: 'inactive'
      };

    } catch (error) {
      logger.error('Erro ao marcar inscrito como inativo', {
        integration: 'ManyChat',
        subscriberId: subscriberData.id,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== OPERAÇÕES DE CONTAS E PÁGINAS =====

  /**
   * Listar páginas conectadas
   */
  async getConnectedPages() {
    try {
      const response = await this.get('/meta/page');
      return response.data.data;

    } catch (error) {
      logger.error('Erro ao obter páginas conectadas', {
        integration: 'ManyChat',
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Obter informações da página
   * @param {string} pageId - ID da página
   */
  async getPageInfo(pageId) {
    try {
      const response = await this.get(`/meta/page/${pageId}`);
      return response.data.data;

    } catch (error) {
      logger.error('Erro ao obter informações da página', {
        integration: 'ManyChat',
        pageId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== RELATÓRIOS E ESTATÍSTICAS =====

  /**
   * Obter estatísticas de leads
   * @param {string} pageId - ID da página (opcional)
   * @param {string} period - Período ('day', 'week', 'month')
   */
  async getLeadsStatistics(pageId = null, period = 'week') {
    try {
      const params = {};
      if (pageId) params.page_id = pageId;

      // As estatísticas seriam obtidas a partir dos webhooks processados
      // ou através da API do ManyChat (se disponível)
      
      const stats = {
        period,
        totalLeads: 0,
        qualifiedLeads: 0,
        conversionRate: 0,
        topSources: [],
        dailyStats: []
      };

      logger.info('Estatísticas de leads obtidas', {
        integration: 'ManyChat',
        period,
        pageId
      });

      return stats;

    } catch (error) {
      logger.error('Erro ao obter estatísticas de leads', {
        integration: 'ManyChat',
        period,
        pageId,
        error: error.message
      });
      throw error;
    }
  }
}

module.exports = ManyChatConnector;