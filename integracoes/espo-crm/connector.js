/**
 * Conector EspoCRM - Integração Bidirecional via API REST
 * Gerencia contatos, leads, oportunidades e dados imobiliários
 */

const BaseConnector = require('../shared/base-connector');
const { logger, logOperationStart, logOperationComplete } = require('../shared/logger');

class EspoCRMConnector extends BaseConnector {
  constructor(serviceConfig) {
    super('EspoCRM', serviceConfig);
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Inicializa conector e obtém token de acesso
   */
  async initialize() {
    try {
      logOperationStart('EspoCRM', 'Inicialização');
      
      // Verificar se configurações estão válidas
      if (!this.config.clientId || !this.config.clientSecret) {
        throw new Error('Client ID e Client Secret são obrigatórios');
      }

      // Obter token de acesso
      await this.authenticate();
      
      this.isInitialized = true;
      
      logOperationComplete('EspoCRM', 'Inicialização', {
        success: true,
        message: 'Conector EspoCRM inicializado com sucesso'
      }, Date.now());

    } catch (error) {
      logOperationComplete('EspoCRM', 'Inicialização', {
        success: false,
        error: error.message
      }, Date.now());
      
      throw error;
    }
  }

  /**
   * Autentica com EspoCRM usando OAuth2
   */
  async authenticate() {
    try {
      const response = await this.client.post(`${this.config.apiUrl}/oauth2/token`, {
        grant_type: 'client_credentials',
        client_id: this.config.clientId,
        client_secret: this.config.clientSecret
      });

      this.accessToken = response.data.access_token;
      this.tokenExpiry = new Date(Date.now() + (response.data.expires_in * 1000));
      
      logger.info('Autenticação EspoCRM bem-sucedida', {
        integration: 'EspoCRM',
        expiresIn: response.data.expires_in
      });

    } catch (error) {
      logger.error('Erro na autenticação EspoCRM', {
        integration: 'EspoCRM',
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Renova token se expirado
   */
  async refreshToken() {
    if (!this.tokenExpiry || new Date() >= this.tokenExpiry) {
      await this.authenticate();
    }
  }

  /**
   * Valida credenciais do EspoCRM
   */
  async validateCredentials() {
    try {
      await this.refreshToken();
      
      // Teste com requisição simples
      const response = await this.get('/User');
      
      return response.status === 200;
    } catch (error) {
      logger.error('Credenciais EspoCRM inválidas', {
        integration: 'EspoCRM',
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
      'Authorization': `Bearer ${this.accessToken}`,
      'Content-Type': 'application/json'
    };
  }

  /**
   * ===== OPERAÇÕES DE CONTATOS =====

  /**
   * Criar contato no EspoCRM
   * @param {Object} contactData - Dados do contato
   * @returns {Promise<Object>} Contato criado
   */
  async createContact(contactData) {
    await this.refreshToken();
    
    logOperationStart('EspoCRM', 'Criar Contato', contactData);
    
    try {
      const response = await this.post('/Contact', {
        firstName: contactData.firstName,
        lastName: contactData.lastName,
        email: contactData.email,
        phone: contactData.phone,
        description: contactData.description,
        source: 'Website',
        createdAt: new Date().toISOString()
      });

      logOperationComplete('EspoCRM', 'Criar Contato', {
        success: true,
        contactId: response.data.id,
        email: contactData.email
      });

      return response.data;

    } catch (error) {
      logOperationComplete('EspoCRM', 'Criar Contato', {
        success: false,
        error: error.message,
        email: contactData.email
      });
      throw error;
    }
  }

  /**
   * Buscar contato por email
   * @param {string} email - Email do contato
   * @returns {Promise<Object|null>} Contato encontrado
   */
  async findContactByEmail(email) {
    await this.refreshToken();
    
    try {
      const response = await this.get('/Contact', {
        'where[0][attribute]': 'email',
        'where[0][operator]': 'equals',
        'where[0][value]': email,
        'maxSize': 1
      });

      return response.data.list && response.data.list.length > 0 ? response.data.list[0] : null;

    } catch (error) {
      logger.error('Erro ao buscar contato por email', {
        integration: 'EspoCRM',
        email,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Atualizar contato
   * @param {string} contactId - ID do contato
   * @param {Object} updateData - Dados para atualização
   * @returns {Promise<Object>} Contato atualizado
   */
  async updateContact(contactId, updateData) {
    await this.refreshToken();
    
    try {
      const response = await this.put(`/Contact/${contactId}`, updateData);
      return response.data;

    } catch (error) {
      logger.error('Erro ao atualizar contato', {
        integration: 'EspoCRM',
        contactId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== OPERAÇÕES DE LEADS =====

  /**
   * Criar lead no EspoCRM
   * @param {Object} leadData - Dados do lead
   * @returns {Promise<Object>} Lead criado
   */
  async createLead(leadData) {
    await this.refreshToken();
    
    logOperationStart('EspoCRM', 'Criar Lead', leadData);
    
    try {
      const response = await this.post('/Lead', {
        name: leadData.name || `${leadData.firstName} ${leadData.lastName}`,
        firstName: leadData.firstName,
        lastName: leadData.lastName,
        email: leadData.email,
        phone: leadData.phone,
        company: leadData.company,
        title: leadData.title,
        source: leadData.source || 'Website',
        status: 'New',
        description: leadData.description,
        createdAt: new Date().toISOString(),
        customFields: leadData.customFields || {}
      });

      logOperationComplete('EspoCRM', 'Criar Lead', {
        success: true,
        leadId: response.data.id,
        email: leadData.email
      });

      return response.data;

    } catch (error) {
      logOperationComplete('EspoCRM', 'Criar Lead', {
        success: false,
        error: error.message,
        email: leadData.email
      });
      throw error;
    }
  }

  /**
   * Converter lead em oportunidade
   * @param {string} leadId - ID do lead
   * @param {Object} opportunityData - Dados da oportunidade
   * @returns {Promise<Object>} Oportunidade criada
   */
  async convertLeadToOpportunity(leadId, opportunityData) {
    await this.refreshToken();
    
    try {
      // 1. Buscar dados do lead
      const leadResponse = await this.get(`/Lead/${leadId}`);
      const lead = leadResponse.data;

      // 2. Criar oportunidade
      const opportunity = await this.createOpportunity({
        ...opportunityData,
        contactId: lead.id,
        name: opportunityData.name || `Oportunidade - ${lead.firstName} ${lead.lastName}`
      });

      // 3. Atualizar status do lead
      await this.put(`/Lead/${leadId}`, {
        status: 'Converted',
        convertedOpportunityId: opportunity.id
      });

      logger.info('Lead convertido em oportunidade', {
        integration: 'EspoCRM',
        leadId,
        opportunityId: opportunity.id
      });

      return opportunity;

    } catch (error) {
      logger.error('Erro ao converter lead', {
        integration: 'EspoCRM',
        leadId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== OPERAÇÕES DE OPORTUNIDADES =====

  /**
   * Criar oportunidade imobiliária
   * @param {Object} opportunityData - Dados da oportunidade
   * @returns {Promise<Object>} Oportunidade criada
   */
  async createOpportunity(opportunityData) {
    await this.refreshToken();
    
    logOperationStart('EspoCRM', 'Criar Oportunidade', opportunityData);
    
    try {
      const response = await this.post('/Opportunity', {
        name: opportunityData.name,
        stage: opportunityData.stage || 'Prospecting',
        amount: opportunityData.amount,
        probability: opportunityData.probability || 10,
        closeDate: opportunityData.closeDate,
        description: opportunityData.description,
        leadSource: opportunityData.leadSource || 'Website',
        
        // Campos específicos imobiliários
        propertyType: opportunityData.propertyType, // 'Venda' ou 'Locação'
        propertyValue: opportunityData.propertyValue,
        propertyAddress: opportunityData.propertyAddress,
        propertyBedrooms: opportunityData.propertyBedrooms,
        propertyBathrooms: opportunityData.propertyBathrooms,
        propertyArea: opportunityData.propertyArea,
        
        contactId: opportunityData.contactId,
        createdAt: new Date().toISOString()
      });

      logOperationComplete('EspoCRM', 'Criar Oportunidade', {
        success: true,
        opportunityId: response.data.id,
        name: opportunityData.name
      });

      return response.data;

    } catch (error) {
      logOperationComplete('EspoCRM', 'Criar Oportunidade', {
        success: false,
        error: error.message,
        name: opportunityData.name
      });
      throw error;
    }
  }

  /**
   * Atualizar estágio da oportunidade
   * @param {string} opportunityId - ID da oportunidade
   * @param {string} stage - Novo estágio
   * @param {number} amount - Valor atualizado (opcional)
   * @returns {Promise<Object>} Oportunidade atualizada
   */
  async updateOpportunityStage(opportunityId, stage, amount = null) {
    await this.refreshToken();
    
    const updateData = { stage };
    if (amount !== null) {
      updateData.amount = amount;
    }

    try {
      const response = await this.put(`/Opportunity/${opportunityId}`, updateData);
      
      logger.info('Estágio da oportunidade atualizado', {
        integration: 'EspoCRM',
        opportunityId,
        stage,
        amount
      });

      return response.data;

    } catch (error) {
      logger.error('Erro ao atualizar estágio da oportunidade', {
        integration: 'EspoCRM',
        opportunityId,
        stage,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== OPERAÇÕES DE RELATÓRIOS =====

  /**
   * Obter pipeline de oportunidades
   * @param {Object} filters - Filtros opcionais
   * @returns {Promise<Array>} Lista de oportunidades
   */
  async getOpportunityPipeline(filters = {}) {
    await this.refreshToken();
    
    try {
      const params = {
        'where[0][attribute]': 'stage',
        'where[0][operator]': 'notEquals',
        'where[0][value]': 'Closed Won',
        'where[1][attribute]': 'stage',
        'where[1][operator]': 'notEquals',
        'where[1][value]': 'Closed Lost',
        'orderBy': 'createdAt',
        'order': 'DESC',
        'maxSize': 100
      };

      // Adicionar filtros adicionais
      if (filters.stage) {
        params['where[2][attribute]'] = 'stage';
        params['where[2][operator]'] = 'equals';
        params['where[2][value]'] = filters.stage;
      }

      if (filters.dateFrom) {
        params['where[3][attribute]'] = 'createdAt';
        params['where[3][operator]'] = 'greaterEquals';
        params['where[3][value]'] = filters.dateFrom;
      }

      if (filters.dateTo) {
        params['where[4][attribute]'] = 'createdAt';
        params['where[4][operator]'] = 'lessEquals';
        params['where[4][value]'] = filters.dateTo;
      }

      const response = await this.get('/Opportunity', params);
      
      return response.data.list || [];

    } catch (error) {
      logger.error('Erro ao obter pipeline', {
        integration: 'EspoCRM',
        filters,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Obter estatísticas de vendas
   * @param {string} period - Período ('day', 'week', 'month', 'quarter', 'year')
   * @returns {Promise<Object>} Estatísticas
   */
  async getSalesStatistics(period = 'month') {
    await this.refreshToken();
    
    try {
      const dateFrom = this.getDateFrom(period);
      
      const pipeline = await this.getOpportunityPipeline({
        dateFrom,
        stage: 'Closed Won'
      });

      const statistics = {
        period,
        dateFrom,
        totalOpportunities: pipeline.length,
        totalValue: pipeline.reduce((sum, opp) => sum + (opp.amount || 0), 0),
        averageValue: 0,
        conversionRate: 0,
        topPerformers: []
      };

      statistics.averageValue = statistics.totalOpportunities > 0 
        ? statistics.totalValue / statistics.totalOpportunities 
        : 0;

      logger.info('Estatísticas de vendas obtidas', {
        integration: 'EspoCRM',
        period,
        totalOpportunities: statistics.totalOpportunities,
        totalValue: statistics.totalValue
      });

      return statistics;

    } catch (error) {
      logger.error('Erro ao obter estatísticas', {
        integration: 'EspoCRM',
        period,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Calcular data inicial baseado no período
   * @param {string} period - Período
   * @returns {string} Data em formato ISO
   */
  getDateFrom(period) {
    const now = new Date();
    
    switch (period) {
      case 'day':
        return new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
      case 'week':
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - now.getDay());
        return new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate()).toISOString();
      case 'month':
        return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      case 'quarter':
        const quarterStart = Math.floor(now.getMonth() / 3) * 3;
        return new Date(now.getFullYear(), quarterStart, 1).toISOString();
      case 'year':
        return new Date(now.getFullYear(), 0, 1).toISOString();
      default:
        return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    }
  }

  /**
   * ===== SINCRONIZAÇÃO BIDIRECIONAL =====

  /**
   * Sincronizar dados do website com EspoCRM
   * @param {Array} data - Dados do website
   * @returns {Promise<Object>} Resultado da sincronização
   */
  async syncFromWebsite(data) {
    const results = {
      contactsCreated: 0,
      leadsCreated: 0,
      opportunitiesCreated: 0,
      errors: []
    };

    for (const item of data) {
      try {
        // Verificar se contato já existe
        let contact = null;
        if (item.email) {
          contact = await this.findContactByEmail(item.email);
        }

        if (!contact) {
          // Criar novo contato
          contact = await this.createContact(item);
          results.contactsCreated++;
        }

        // Criar lead se especificado
        if (item.createLead) {
          await this.createLead({
            ...item,
            contactId: contact.id
          });
          results.leadsCreated++;
        }

        // Criar oportunidade se especificado
        if (item.createOpportunity) {
          await this.createOpportunity({
            ...item.opportunityData,
            contactId: contact.id
          });
          results.opportunitiesCreated++;
        }

      } catch (error) {
        results.errors.push({
          item: item.email || item.name,
          error: error.message
        });
      }
    }

    logger.info('Sincronização concluída', {
      integration: 'EspoCRM',
      results
    });

    return results;
  }
}

module.exports = EspoCRMConnector;