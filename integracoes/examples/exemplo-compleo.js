/**
 * Exemplo de Uso: Integração Completa
 * Demonstra como usar todas as integrações em conjunto
 */

const axios = require('axios');

// Configuração base
const API_BASE = 'http://localhost:3000';

// Classe para gerenciar integrações
class IntegracaoManager {
  constructor(baseUrl = API_BASE) {
    this.baseUrl = baseUrl;
    this.token = null; // Implementar autenticação se necessário
  }

  // Headers padrão
  getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }
    return headers;
  }

  // ===== ESPOCRM EXAMPLES =====

  async criarContatoExemplo() {
    console.log('🔄 Criando contato no EspoCRM...');
    
    try {
      const response = await axios.post(`${this.baseUrl}/api/espocrm/contacts`, {
        firstName: 'João',
        lastName: 'Silva',
        email: 'joao.silva@email.com',
        phone: '(11) 99999-9999',
        description: 'Cliente potencial interessado em apartamento'
      }, { headers: this.getHeaders() });

      console.log('✅ Contato criado:', response.data.data.id);
      return response.data.data;

    } catch (error) {
      console.error('❌ Erro ao criar contato:', error.response?.data || error.message);
      throw error;
    }
  }

  async criarLeadQualificado() {
    console.log('🔄 Criando lead qualificado...');
    
    try {
      const lead = await axios.post(`${this.baseUrl}/api/espocrm/leads`, {
        firstName: 'Maria',
        lastName: 'Santos',
        email: 'maria.santos@email.com',
        phone: '(11) 88888-8888',
        company: 'Empresa ABC',
        title: 'Diretora',
        source: 'ManyChat',
        description: 'Lead qualificado via chatbot - interesse em casa 3 quartos'
      }, { headers: this.getHeaders() });

      console.log('✅ Lead criado:', lead.data.data.id);
      return lead.data.data;

    } catch (error) {
      console.error('❌ Erro ao criar lead:', error.response?.data || error.message);
      throw error;
    }
  }

  async criarOportunidadeImobiliaria() {
    console.log('🔄 Criando oportunidade imobiliária...');
    
    try {
      const opportunity = await axios.post(`${this.baseUrl}/api/espocrm/opportunities`, {
        name: 'Apartamento Centro - Maria Santos',
        stage: 'Qualification',
        amount: 450000,
        probability: 25,
        closeDate: '2025-03-15',
        description: 'Interessada em apartamento de 3 quartos no centro',
        
        // Campos imobiliários
        propertyType: 'Venda',
        propertyValue: 450000,
        propertyAddress: 'Av. Paulista, 1000 - São Paulo',
        propertyBedrooms: 3,
        propertyBathrooms: 2,
        propertyArea: 85
      }, { headers: this.getHeaders() });

      console.log('✅ Oportunidade criada:', opportunity.data.data.id);
      return opportunity.data.data;

    } catch (error) {
      console.error('❌ Erro ao criar oportunidade:', error.response?.data || error.message);
      throw error;
    }
  }

  // ===== MANYCHAT EXAMPLES =====

  async processarWebhookExample() {
    console.log('🔄 Simulando webhook do ManyChat...');
    
    try {
      const webhook = await axios.post(`${this.baseUrl}/webhooks/test/manychat`, {
        event: 'lead',
        data: {
          id: 'test_subscriber_123',
          first_name: 'Carlos',
          last_name: 'Oliveira',
          email: 'carlos.oliveira@email.com',
          last_seen_at: new Date().toISOString(),
          page_id: 'test_page_456',
          conversation_id: 'test_conversation_789',
          lead_data: {
            interest: 'Apartamento 2 quartos',
            budget: 'R$ 300.000',
            location: 'Zona Sul'
          }
        }
      }, { headers: this.getHeaders() });

      console.log('✅ Webhook processado:', webhook.data.data.result);
      return webhook.data.data;

    } catch (error) {
      console.error('❌ Erro no webhook:', error.response?.data || error.message);
      throw error;
    }
  }

  async criarLeadManualManyChat() {
    console.log('🔄 Criando lead manual no ManyChat...');
    
    try {
      const lead = await axios.post(`${this.baseUrl}/api/manychat/leads`, {
        subscriberData: {
          id: 'sub_456',
          first_name: 'Ana',
          last_name: 'Costa',
          email: 'ana.costa@email.com',
          last_seen_at: new Date().toISOString(),
          lead_data: {
            interest: 'Casa com quintal',
            budget: 'R$ 500.000',
            timeline: '3 meses'
          }
        },
        source: 'api',
        isQualified: true
      }, { headers: this.getHeaders() });

      console.log('✅ Lead ManyChat criado:', lead.data.data.leadData);
      return lead.data.data;

    } catch (error) {
      console.error('❌ Erro ao criar lead ManyChat:', error.response?.data || error.message);
      throw error;
    }
  }

  // ===== LISTMONK EXAMPLES =====

  async criarListaNewsletter() {
    console.log('🔄 Criando lista de newsletter...');
    
    try {
      const lista = await axios.post(`${this.baseUrl}/api/listmonk/lists`, {
        name: 'Newsletter Imobiliária',
        description: 'Inscritos para receber novidades sobre imóveis',
        tags: ['newsletter', 'imobiliario', 'news']
      }, { headers: this.getHeaders() });

      console.log('✅ Lista criada:', lista.data.data.id);
      return lista.data.data;

    } catch (error) {
      console.error('❌ Erro ao criar lista:', error.response?.data || error.message);
      throw error;
    }
  }

  async adicionarSubscriber() {
    console.log('🔄 Adicionando subscriber...');
    
    try {
      const subscriber = await axios.post(`${this.baseUrl}/api/listmonk/subscribers`, {
        listId: 'lista_id_exemplo', // Substituir por ID real
        subscriberData: {
          email: 'cliente@email.com',
          name: 'Pedro Alvares',
          firstName: 'Pedro',
          lastName: 'Alvares',
          phone: '(11) 77777-7777',
          source: 'Website',
          customAttributes: {
            source_detail: 'Formulário de contato',
            interested_properties: 'Apartamento 2q',
            created_via: 'espocrm'
          }
        }
      }, { headers: this.getHeaders() });

      console.log('✅ Subscriber adicionado:', subscriber.data.data.id);
      return subscriber.data.data;

    } catch (error) {
      console.error('❌ Erro ao adicionar subscriber:', error.response?.data || error.message);
      throw error;
    }
  }

  async criarCampanhaNovosImoveis() {
    console.log('🔄 Criando campanha de novos imóveis...');
    
    try {
      const campanha = await axios.post(`${this.baseUrl}/api/listmonk/campaigns/real-estate`, {
        type: 'new_properties',
        properties: [
          {
            title: 'Apartamento Moderno - Vila Madalena',
            price: 'R$ 420.000',
            address: 'Rua Harmonia, 789 - Vila Madalena',
            features: '2 quartos, 1 vaga, 75m², varanda gourmet',
            image: 'https://exemplo.com/imagem1.jpg'
          },
          {
            title: 'Casa Garden - Campo Belo',
            price: 'R$ 650.000',
            address: 'Alameda Santos, 456 - Campo Belo',
            features: '3 quartos, 2 vagas, 120m², quintal privativo',
            image: 'https://exemplo.com/imagem2.jpg'
          }
        ],
        listIds: ['lista_newsletter_id'], // Substituir por IDs reais
        recipientData: {
          companyName: 'Imobiliária Exemplo',
          phone: '(11) 3333-4444',
          email: 'contato@imobiliaria.com',
          website: 'https://imobiliaria-exemplo.com'
        }
      }, { headers: this.getHeaders() });

      console.log('✅ Campanha criada:', campanha.data.data.id);
      return campanha.data.data;

    } catch (error) {
      console.error('❌ Erro ao criar campanha:', error.response?.data || error.message);
      throw error;
    }
  }

  // ===== SINCRONIZAÇÃO EXAMPLES =====

  async sincronizarManyChatParaEspoCRM() {
    console.log('🔄 Sincronizando ManyChat → EspoCRM...');
    
    try {
      const sync = await axios.post(`${this.baseUrl}/api/sync/manychat-to-espocrm`, {
        dateFrom: '2025-01-01',
        dateTo: new Date().toISOString().split('T')[0],
        limit: 50
      }, { headers: this.getHeaders() });

      console.log('✅ Sincronização concluída:', sync.data.data);
      return sync.data.data;

    } catch (error) {
      console.error('❌ Erro na sincronização:', error.response?.data || error.message);
      throw error;
    }
  }

  async sincronizarCompleta() {
    console.log('🔄 Iniciando sincronização completa...');
    
    try {
      const sync = await axios.post(`${this.baseUrl}/api/sync/all`, {}, { headers: this.getHeaders() });

      console.log('✅ Sincronização completa iniciada:', sync.data.data);
      return sync.data.data;

    } catch (error) {
      console.error('❌ Erro na sincronização completa:', error.response?.data || error.message);
      throw error;
    }
  }

  // ===== RELATÓRIOS EXAMPLES =====

  async obterDashboardGeral() {
    console.log('🔄 Obtendo dashboard geral...');
    
    try {
      const dashboard = await axios.get(`${this.baseUrl}/api/admin/dashboard`, { headers: this.getHeaders() });

      console.log('✅ Dashboard obtido:', dashboard.data.data);
      return dashboard.data.data;

    } catch (error) {
      console.error('❌ Erro ao obter dashboard:', error.response?.data || error.message);
      throw error;
    }
  }

  async obterEstatisticasEspoCRM() {
    console.log('🔄 Obtendo estatísticas EspoCRM...');
    
    try {
      const stats = await axios.get(`${this.baseUrl}/api/espocrm/statistics?period=month`, { 
        headers: this.getHeaders() 
      });

      console.log('✅ Estatísticas EspoCRM:', stats.data.data);
      return stats.data.data;

    } catch (error) {
      console.error('❌ Erro ao obter estatísticas:', error.response?.data || error.message);
      throw error;
    }
  }

  // ===== FLUXO COMPLETO DE EXEMPLO =====

  async executarFluxoCompleto() {
    console.log('🚀 Executando fluxo completo de integração...\n');

    try {
      // 1. Dashboard inicial
      console.log('1️⃣ Verificando status dos serviços...');
      await this.obterDashboardGeral();

      // 2. Criar contato no EspoCRM
      console.log('\n2️⃣ Criando contato no EspoCRM...');
      await this.criarContatoExemplo();

      // 3. Criar lead qualificado
      console.log('\n3️⃣ Criando lead qualificado...');
      await this.criarLeadQualificado();

      // 4. Criar oportunidade
      console.log('\n4️⃣ Criando oportunidade imobiliária...');
      await this.criarOportunidadeImobiliaria();

      // 5. Simular webhook ManyChat
      console.log('\n5️⃣ Simulando captura de lead via ManyChat...');
      await this.processarWebhookExample();

      // 6. Criar campanha de email
      console.log('\n6️⃣ Criando campanha de novos imóveis...');
      await this.criarCampanhaNovosImoveis();

      // 7. Sincronização
      console.log('\n7️⃣ Executando sincronização...');
      await this.sincronizarManyChatParaEspoCRM();

      // 8. Estatísticas finais
      console.log('\n8️⃣ Obtendo estatísticas finais...');
      await this.obterEstatisticasEspoCRM();

      console.log('\n✅ Fluxo completo executado com sucesso!');

    } catch (error) {
      console.error('\n❌ Erro no fluxo completo:', error.message);
      throw error;
    }
  }
}

// Executar exemplo se chamado diretamente
if (require.main === module) {
  const integracao = new IntegracaoManager();
  
  console.log('🎯 Exemplo de Integração Completa\n');
  
  // Executar apenas alguns exemplos ou o fluxo completo
  integracao.obterDashboardGeral()
    .then(() => integracao.criarContatoExemplo())
    .then(() => integracao.criarCampanhaNovosImoveis())
    .then(() => {
      console.log('\n🎉 Exemplos executados com sucesso!');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n💥 Erro nos exemplos:', error.message);
      process.exit(1);
    });
}

module.exports = IntegracaoManager;