/**
 * Conector Listmonk - Integração para Campanhas de Email
 * Gerencia listas, subscribers e campanhas de email marketing
 */

const BaseConnector = require('../shared/base-connector');
const { logger, logOperationStart, logOperationComplete } = require('../shared/logger');

class ListmonkConnector extends BaseConnector {
  constructor(serviceConfig) {
    super('Listmonk', serviceConfig);
    this.baseUrl = serviceConfig.baseUrl.replace(/\/$/, '');
  }

  /**
   * Inicializa conector Listmonk
   */
  async initialize() {
    try {
      logOperationStart('Listmonk', 'Inicialização');
      
      // Validar configuração
      if (!this.baseUrl) {
        throw new Error('URL base do Listmonk é obrigatória');
      }

      if (!this.config.apiKey && (!this.config.username || !this.config.password)) {
        throw new Error('API Key ou credenciais (username/password) são obrigatórias');
      }

      this.isInitialized = true;
      
      logOperationComplete('Listmonk', 'Inicialização', {
        success: true,
        message: 'Conector Listmonk inicializado com sucesso'
      });

    } catch (error) {
      logOperationComplete('Listmonk', 'Inicialização', {
        success: false,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Valida credenciais do Listmonk
   */
  async validateCredentials() {
    try {
      const response = await this.get('/api/health');
      return response.status === 200;

    } catch (error) {
      logger.error('Credenciais Listmonk inválidas', {
        integration: 'Listmonk',
        error: error.message
      });
      return false;
    }
  }

  /**
   * Obtém headers de autenticação
   */
  getAuthHeaders() {
    if (this.config.apiKey) {
      return {
        'X-API-Key': this.config.apiKey,
        'Content-Type': 'application/json'
      };
    } else {
      // Autenticação básica
      const credentials = Buffer.from(`${this.config.username}:${this.config.password}`).toString('base64');
      return {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      };
    }
  }

  /**
   * ===== OPERAÇÕES DE LISTAS =====

  /**
   * Criar nova lista
   * @param {Object} listData - Dados da lista
   * @returns {Promise<Object>} Lista criada
   */
  async createList(listData) {
    await this.ensureInitialized();
    
    logOperationStart('Listmonk', 'Criar Lista', listData);
    
    try {
      const response = await this.post('/api/lists', {
        name: listData.name,
        description: listData.description,
        tags: listData.tags || []
      });

      logOperationComplete('Listmonk', 'Criar Lista', {
        success: true,
        listId: response.data.id,
        listName: listData.name
      });

      return response.data;

    } catch (error) {
      logOperationComplete('Listmonk', 'Criar Lista', {
        success: false,
        error: error.message,
        listName: listData.name
      });
      throw error;
    }
  }

  /**
   * Obter todas as listas
   * @param {Object} filters - Filtros opcionais
   * @returns {Promise<Array>} Lista de listas
   */
  async getLists(filters = {}) {
    await this.ensureInitialized();
    
    try {
      const params = {};
      if (filters.page) params.page = filters.page;
      if (filters.perPage) params.per_page = filters.perPage;
      if (filters.search) params.search = filters.search;

      const response = await this.get('/api/lists', params);
      
      logger.info('Listas obtidas', {
        integration: 'Listmonk',
        count: response.data.data?.length || 0,
        filters
      });

      return response.data.data || [];

    } catch (error) {
      logger.error('Erro ao obter listas', {
        integration: 'Listmonk',
        filters,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Obter lista por ID
   * @param {string} listId - ID da lista
   * @returns {Promise<Object>} Dados da lista
   */
  async getList(listId) {
    await this.ensureInitialized();
    
    try {
      const response = await this.get(`/api/lists/${listId}`);
      return response.data;

    } catch (error) {
      logger.error('Erro ao obter lista', {
        integration: 'Listmonk',
        listId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Atualizar lista
   * @param {string} listId - ID da lista
   * @param {Object} updateData - Dados para atualização
   * @returns {Promise<Object>} Lista atualizada
   */
  async updateList(listId, updateData) {
    await this.ensureInitialized();
    
    try {
      const response = await this.put(`/api/lists/${listId}`, updateData);
      
      logger.info('Lista atualizada', {
        integration: 'Listmonk',
        listId,
        changes: Object.keys(updateData)
      });

      return response.data;

    } catch (error) {
      logger.error('Erro ao atualizar lista', {
        integration: 'Listmonk',
        listId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Excluir lista
   * @param {string} listId - ID da lista
   * @returns {Promise<boolean>} True se excluída
   */
  async deleteList(listId) {
    await this.ensureInitialized();
    
    try {
      await this.delete(`/api/lists/${listId}`);
      
      logger.info('Lista excluída', {
        integration: 'Listmonk',
        listId
      });

      return true;

    } catch (error) {
      logger.error('Erro ao excluir lista', {
        integration: 'Listmonk',
        listId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== OPERAÇÕES DE SUBSCRIBERS =====

  /**
   * Adicionar subscriber à lista
   * @param {Object} subscriberData - Dados do subscriber
   * @param {string} listId - ID da lista
   * @returns {Promise<Object>} Subscriber criado
   */
  async addSubscriber(subscriberData, listId) {
    await this.ensureInitialized();
    
    logOperationStart('Listmonk', 'Adicionar Subscriber', { subscriberData, listId });
    
    try {
      const payload = {
        email: subscriberData.email,
        name: subscriberData.name || '',
        status: subscriberData.status || 'enabled',
        tags: subscriberData.tags || [],
        attributes: {
          first_name: subscriberData.firstName || '',
          last_name: subscriberData.lastName || '',
          phone: subscriberData.phone || '',
          company: subscriberData.company || '',
          source: subscriberData.source || 'Website',
          ...subscriberData.customAttributes
        }
      };

      const response = await this.post(`/api/lists/${listId}/members`, payload);

      logOperationComplete('Listmonk', 'Adicionar Subscriber', {
        success: true,
        subscriberId: response.data.id,
        email: subscriberData.email,
        listId
      });

      return response.data;

    } catch (error) {
      logOperationComplete('Listmonk', 'Adicionar Subscriber', {
        success: false,
        error: error.message,
        email: subscriberData.email,
        listId
      });
      throw error;
    }
  }

  /**
   * Adicionar subscriber múltiplas listas
   * @param {Object} subscriberData - Dados do subscriber
   * @param {Array} listIds - IDs das listas
   * @returns {Promise<Object>} Subscriber criado
   */
  async addSubscriberToMultipleLists(subscriberData, listIds) {
    await this.ensureInitialized();
    
    const results = {
      successes: [],
      failures: []
    };

    for (const listId of listIds) {
      try {
        const subscriber = await this.addSubscriber(subscriberData, listId);
        results.successes.push({ listId, subscriberId: subscriber.id });
      } catch (error) {
        results.failures.push({ listId, error: error.message });
      }
    }

    logger.info('Subscriber adicionado a múltiplas listas', {
      integration: 'Listmonk',
      email: subscriberData.email,
      totalLists: listIds.length,
      successes: results.successes.length,
      failures: results.failures.length
    });

    return results;
  }

  /**
   * Buscar subscriber por email
   * @param {string} email - Email do subscriber
   * @returns {Promise<Object|null>} Subscriber encontrado
   */
  async findSubscriberByEmail(email) {
    await this.ensureInitialized();
    
    try {
      const response = await this.get('/api/subscribers', {
        query: email,
        page: 1,
        per_page: 10
      });

      const subscribers = response.data.data || [];
      return subscribers.find(sub => sub.email.toLowerCase() === email.toLowerCase()) || null;

    } catch (error) {
      logger.error('Erro ao buscar subscriber por email', {
        integration: 'Listmonk',
        email,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Atualizar subscriber
   * @param {string} subscriberId - ID do subscriber
   * @param {Object} updateData - Dados para atualização
   * @returns {Promise<Object>} Subscriber atualizado
   */
  async updateSubscriber(subscriberId, updateData) {
    await this.ensureInitialized();
    
    try {
      const payload = {
        email: updateData.email,
        name: updateData.name,
        status: updateData.status,
        tags: updateData.tags,
        attributes: updateData.attributes
      };

      const response = await this.put(`/api/subscribers/${subscriberId}`, payload);
      
      logger.info('Subscriber atualizado', {
        integration: 'Listmonk',
        subscriberId,
        changes: Object.keys(updateData)
      });

      return response.data;

    } catch (error) {
      logger.error('Erro ao atualizar subscriber', {
        integration: 'Listmonk',
        subscriberId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Remover subscriber da lista
   * @param {string} subscriberId - ID do subscriber
   * @param {string} listId - ID da lista
   * @returns {Promise<boolean>} True se removido
   */
  async removeSubscriberFromList(subscriberId, listId) {
    await this.ensureInitialized();
    
    try {
      await this.delete(`/api/lists/${listId}/members/${subscriberId}`);
      
      logger.info('Subscriber removido da lista', {
        integration: 'Listmonk',
        subscriberId,
        listId
      });

      return true;

    } catch (error) {
      logger.error('Erro ao remover subscriber da lista', {
        integration: 'Listmonk',
        subscriberId,
        listId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * ===== OPERAÇÕES DE CAMPANHAS =====

  /**
   * Criar nova campanha
   * @param {Object} campaignData - Dados da campanha
   * @returns {Promise<Object>} Campanha criada
   */
  async createCampaign(campaignData) {
    await this.ensureInitialized();
    
    logOperationStart('Listmonk', 'Criar Campanha', campaignData);
    
    try {
      const payload = {
        name: campaignData.name,
        subject: campaignData.subject,
        from_name: campaignData.fromName,
        from_email: campaignData.fromEmail,
        reply_to: campaignData.replyTo,
        content_type: campaignData.contentType || 'html',
        content: campaignData.content,
        list_ids: campaignData.listIds || [],
        send_at: campaignData.sendAt || new Date().toISOString(),
        type: campaignData.type || 'regular', // 'regular', 'rss', 'transactional'
        tags: campaignData.tags || [],
        status: campaignData.status || 'draft'
      };

      const response = await this.post('/api/campaigns', payload);

      logOperationComplete('Listmonk', 'Criar Campanha', {
        success: true,
        campaignId: response.data.id,
        campaignName: campaignData.name
      });

      return response.data;

    } catch (error) {
      logOperationComplete('Listmonk', 'Criar Campanha', {
        success: false,
        error: error.message,
        campaignName: campaignData.name
      });
      throw error;
    }
  }

  /**
   * Criar campanha de email imobiliário
   * @param {Object} campaignData - Dados da campanha
   * @returns {Promise<Object>} Campanha criada
   */
  async createRealEstateCampaign(campaignData) {
    const {
      type, // 'new_properties', 'price_drop', 'market_update', 'newsletter'
      properties,
      listIds,
      recipientData
    } = campaignData;

    // Gerar conteúdo baseado no tipo
    let emailContent = '';
    let subject = '';

    switch (type) {
      case 'new_properties':
        subject = '🆕 Novos imóveis disponíveis para você!';
        emailContent = this.generateNewPropertiesEmail(properties, recipientData);
        break;
      case 'price_drop':
        subject = '💰 Redução de preço em imóveis que você pode gostar!';
        emailContent = this.generatePriceDropEmail(properties, recipientData);
        break;
      case 'market_update':
        subject = '📈 Atualização do mercado imobiliário';
        emailContent = this.generateMarketUpdateEmail(recipientData);
        break;
      case 'newsletter':
        subject = '📰 Newsletter Imobiliária - Conteúdo Especial';
        emailContent = this.generateNewsletterEmail(recipientData);
        break;
      default:
        subject = 'Atualizações da sua imobiliária';
        emailContent = this.generateGenericEmail(recipientData);
    }

    return await this.createCampaign({
      name: `Campanha ${type} - ${new Date().toLocaleDateString('pt-BR')}`,
      subject,
      fromName: recipientData.companyName || 'Imobiliária',
      fromEmail: recipientData.companyEmail || 'contato@imobiliaria.com',
      content: emailContent,
      contentType: 'html',
      listIds,
      type: 'regular',
      tags: [type, 'imobiliario']
    });
  }

  /**
   * Gerar email de novos imóveis
   */
  generateNewPropertiesEmail(properties, recipientData) {
    let html = `
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Novos Imóveis</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #2c5aa0;">Olá ${recipientData.firstName || 'Cliente'},</h2>
            <p>Temos o prazer de apresentar novos imóveis que podem ser do seu interesse!</p>
            
            <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #2c5aa0; margin-top: 0;">Novos Imóveis em Destaque</h3>
    `;

    properties.forEach(property => {
      html += `
        <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #2c5aa0;">
          <h4 style="margin: 0 0 10px 0;">${property.title}</h4>
          <p><strong>Preço:</strong> ${property.price}</p>
          <p><strong>Localização:</strong> ${property.address}</p>
          <p><strong>Características:</strong> ${property.features}</p>
          ${property.image ? `<img src="${property.image}" alt="${property.title}" style="max-width: 100%; height: auto; border-radius: 5px;">` : ''}
        </div>
      `;
    });

    html += `
            </div>
            
            <p>Para mais informações ou agendar uma visita, entre em contato conosco:</p>
            <p>
              📞 <strong>Telefone:</strong> ${recipientData.phone || '(11) 9999-9999'}<br>
              📧 <strong>Email:</strong> ${recipientData.email || 'contato@imobiliaria.com'}
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${recipientData.website || '#'}" style="background: #2c5aa0; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Ver Todos os Imóveis
              </a>
            </div>
            
            <p style="font-size: 12px; color: #666; text-align: center;">
              Se não deseja mais receber nossos emails, <a href="*|UNSUB|*">clique aqui</a>
            </p>
          </div>
        </body>
      </html>
    `;

    return html;
  }

  /**
   * Gerar email de redução de preço
   */
  generatePriceDropEmail(properties, recipientData) {
    // Similar ao método acima, mas com foco em preço
    let html = `
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Redução de Preço</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #e74c3c;">🔥 Oportunidade Imperdível!</h2>
            <p>Olá ${recipientData.firstName || 'Cliente'},</p>
            <p>Alguns imóveis que podem ser do seu interesse tiveram redução de preço!</p>
            
            <div style="background: #fff5f5; padding: 20px; border-radius: 8px; margin: 20px 0; border: 2px solid #e74c3c;">
              <h3 style="color: #e74c3c; margin-top: 0;">Imóveis com Desconto</h3>
    `;

    properties.forEach(property => {
      html += `
        <div style="background: white; padding: 15px; margin: 10px 0; border-radius: 5px; border: 1px solid #ddd;">
          <h4 style="margin: 0 0 10px 0; color: #e74c3c;">${property.title}</h4>
          <p style="text-decoration: line-through; color: #999;"><strong>Preço Anterior:</strong> ${property.oldPrice}</p>
          <p style="color: #e74c3c; font-size: 18px;"><strong>Novo Preço:</strong> ${property.newPrice}</p>
          <p><strong>Localização:</strong> ${property.address}</p>
          <p><strong>Economia:</strong> ${property.savings}</p>
        </div>
      `;
    });

    html += `
            </div>
            <p style="background: #e74c3c; color: white; padding: 15px; border-radius: 5px; text-align: center;">
              <strong>Não perca essa oportunidade!</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    return html;
  }

  /**
   * Gerar email de atualização de mercado
   */
  generateMarketUpdateEmail(recipientData) {
    return `
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Atualização do Mercado</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #27ae60;">📈 Atualização do Mercado Imobiliário</h2>
            <p>Olá ${recipientData.firstName || 'Cliente'},</p>
            <p>Trazemos para você as principais atualizações do mercado imobiliário:</p>
            
            <div style="background: #f0f8f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #27ae60; margin-top: 0;">Tendências do Mercado</h3>
              <ul>
                <li>Preços médios na região: dados atualizados</li>
                <li>Número de transações: estatísticas recentes</li>
                <li>Tipos de imóveis mais procurados</li>
                <li>Regiões em alta</li>
              </ul>
            </div>
            
            <p>Mantenha-se informado sobre as oportunidades do mercado!</p>
          </div>
        </body>
      </html>
    `;
  }

  /**
   * Gerar newsletter genérica
   */
  generateNewsletterEmail(recipientData) {
    return `
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Newsletter Imobiliária</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #3498db;">📰 Newsletter Imobiliária</h2>
            <p>Olá ${recipientData.firstName || 'Cliente'},</p>
            <p>Confira as novidades da nossa imobiliária:</p>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #3498db; margin-top: 0;">Conteúdo Especial</h3>
              <p>• Dicas de compra e venda</p>
              <p>• Análises de mercado</p>
              <p>• Novidades em imóveis</p>
              <p>• Entrevistas e conteúdos exclusivos</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  /**
   * ===== RELATÓRIOS E ESTATÍSTICAS =====

  /**
   * Obter estatísticas de campanha
   * @param {string} campaignId - ID da campanha
   * @returns {Promise<Object>} Estatísticas da campanha
   */
  async getCampaignStats(campaignId) {
    await this.ensureInitialized();
    
    try {
      const response = await this.get(`/api/campaigns/${campaignId}/stats`);
      
      logger.info('Estatísticas da campanha obtidas', {
        integration: 'Listmonk',
        campaignId
      });

      return response.data;

    } catch (error) {
      logger.error('Erro ao obter estatísticas da campanha', {
        integration: 'Listmonk',
        campaignId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Obter estatísticas gerais
   * @param {Object} filters - Filtros opcionais
   * @returns {Promise<Object>} Estatísticas gerais
   */
  async getGeneralStats(filters = {}) {
    await this.ensureInitialized();
    
    try {
      const stats = {
        totalSubscribers: 0,
        totalLists: 0,
        totalCampaigns: 0,
        recentCampaigns: []
      };

      // Obter listas
      const lists = await this.getLists();
      stats.totalLists = lists.length;

      // Calcular total de subscribers
      stats.totalSubscribers = lists.reduce((sum, list) => sum + (list.member_count || 0), 0);

      logger.info('Estatísticas gerais obtidas', {
        integration: 'Listmonk',
        stats
      });

      return stats;

    } catch (error) {
      logger.error('Erro ao obter estatísticas gerais', {
        integration: 'Listmonk',
        error: error.message
      });
      throw error;
    }
  }
}

module.exports = ListmonkConnector;