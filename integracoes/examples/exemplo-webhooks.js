/**
 * Exemplo: Webhook ManyChat para Captura de Leads
 * Demonstra como processar webhooks em tempo real
 */

const axios = require('axios');

class WebhookExample {
  constructor(baseUrl = 'http://localhost:3000') {
    this.baseUrl = baseUrl;
  }

  // ===== EXEMPLOS DE WEBHOOKS MANYCHAT =====

  /**
   * Simular webhook: Novo inscrito
   */
  async simularWebhookNovoInscrito() {
    console.log('📩 Simulando webhook: Novo inscrito');
    
    const webhookData = {
      event: 'new_subscriber',
      data: {
        id: 'subscriber_001',
        first_name: 'João',
        last_name: 'Silva',
        email: 'joao.silva@email.com',
        username: 'joao.silva',
        last_seen_at: new Date().toISOString(),
        page_id: 'page_123456789',
        conversation_id: 'conv_987654321',
        profile: {
          first_name: 'João',
          last_name: 'Silva'
        },
        custom_fields: [
          {
            id: 'phone',
            title: 'Telefone',
            type: 'phone',
            value: '(11) 99999-9999'
          }
        ],
        tags: ['novo', 'website', 'interessado'],
        opt_in: true,
        subscribed: true
      },
      generated_at: new Date().toISOString()
    };

    try {
      const response = await axios.post(`${this.baseUrl}/webhooks/manychat`, webhookData, {
        headers: {
          'Content-Type': 'application/json',
          'X-ManyChat-Signature': 'valid_signature'
        }
      });

      console.log('✅ Webhook processado:', response.data);
      return response.data;

    } catch (error) {
      console.error('❌ Erro no webhook:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Simular webhook: Lead qualificado
   */
  async simularWebhookLeadQualificado() {
    console.log('🎯 Simulando webhook: Lead qualificado');
    
    const webhookData = {
      event: 'lead',
      data: {
        id: 'lead_001',
        first_name: 'Maria',
        last_name: 'Santos',
        email: 'maria.santos@email.com',
        username: 'maria.santos',
        last_seen_at: new Date().toISOString(),
        page_id: 'page_123456789',
        conversation_id: 'conv_123456789',
        
        lead_data: {
          interest: 'Apartamento 3 quartos',
          budget: 'R$ 400.000 - R$ 500.000',
          location: 'Zona Sul - São Paulo',
          timeline: '1-3 meses',
          financing: 'Financiamento',
          urgency: 'Alta',
          notes: 'Tem urgência para mudança, mora de aluguel'
        },
        
        source_action: 'completed_form',
        utm_source: 'google_ads',
        utm_medium: 'cpc',
        utm_campaign: 'imoveis_sao_paulo',
        
        custom_fields: {
          phone: '(11) 88888-8888',
          preferred_contact: 'whatsapp',
          property_type: 'apartamento',
          bedrooms: 3,
          bathrooms: 2,
          garage: 1,
          area_min: 70,
          area_max: 100
        },

        tags: ['qualificado', 'alta_intenção', 'financiamento'],
        score: 85,
        assigned_agent: 'agent_001'
      },
      generated_at: new Date().toISOString()
    };

    try {
      const response = await axios.post(`${this.baseUrl}/webhooks/manychat`, webhookData);
      console.log('✅ Lead qualificado processado:', response.data);
      return response.data;

    } catch (error) {
      console.error('❌ Erro no webhook de lead:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Simular webhook: Mensagem com intenção
   */
  async simularWebhookMensagemIntencao() {
    console.log('💬 Simulando webhook: Mensagem com intenção');
    
    const webhookData = {
      event: 'message',
      data: {
        message_id: 'msg_001',
        chat_id: 'chat_123456789',
        user: {
          id: 'user_001',
          first_name: 'Carlos',
          last_name: 'Oliveira',
          email: 'carlos.oliveira@email.com',
          username: 'carlos.oliveira'
        },
        message: {
          type: 'text',
          text: 'Olá! Gostaria de visitar alguns apartamentos na Vila Madalena. Vocês têm algum de 3 quartos por volta de 400mil?'
        },
        intent: {
          detected: true,
          entities: [
            {
              entity: 'property_type',
              value: 'apartamento',
              confidence: 0.95
            },
            {
              entity: 'location',
              value: 'Vila Madalena',
              confidence: 0.90
            },
            {
              entity: 'bedrooms',
              value: 3,
              confidence: 0.85
            },
            {
              entity: 'budget',
              value: 'R$ 400.000',
              confidence: 0.80
            }
          ],
          intent: 'property_inquiry',
          confidence: 0.88
        },
        timestamp: new Date().toISOString()
      },
      generated_at: new Date().toISOString()
    };

    try {
      const response = await axios.post(`${this.baseUrl}/webhooks/manychat`, webhookData);
      console.log('✅ Mensagem processada:', response.data);
      return response.data;

    } catch (error) {
      console.error('❌ Erro no webhook de mensagem:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Simular webhook: Inscrito removido
   */
  async simularWebhookInscritoRemovido() {
    console.log('🚪 Simulando webhook: Inscrito removido");
    
    const webhookData = {
      event: 'subscriber_removed_from_bot',
      data: {
        id: 'subscriber_002',
        first_name: 'Ana',
        last_name: 'Costa',
        page_id: 'page_123456789',
        removal_reason: 'unsubscribe',
        unsubscribed_at: new Date().toISOString(),
        tags_removed: ['newsletter', 'leads'],
        suppression_reason: 'user_request'
      },
      generated_at: new Date().toISOString()
    };

    try {
      const response = await axios.post(`${this.baseUrl}/webhooks/manychat`, webhookData);
      console.log('✅ Inscrito removido processado:', response.data);
      return response.data;

    } catch (error) {
      console.error('❌ Erro no webhook de remoção:', error.response?.data || error.message);
      throw error;
    }
  }

  // ===== EXEMPLOS DE PROCESSAMENTO CUSTOMIZADO =====

  /**
   * Processar lead qualificado e sincronizar com EspoCRM
   */
  async processarLeadComSincronizacao() {
    console.log('🔄 Processando lead com sincronização completa...');
    
    try {
      // 1. Receber webhook do ManyChat
      const webhookResult = await this.simularWebhookLeadQualificado();
      
      if (webhookResult.success && webhookResult.data.result.success) {
        console.log('✅ Lead processado do ManyChat');
        
        // 2. Sincronizar com EspoCRM
        const syncResult = await axios.post(`${this.baseUrl}/api/sync/manychat-to-espocrm`, {
          dateFrom: new Date().toISOString().split('T')[0],
          limit: 10
        });
        
        console.log('✅ Sincronização com EspoCRM concluída:', syncResult.data.data);
        
        // 3. Adicionar à lista do Listmonk
        const listResult = await axios.post(`${this.baseUrl}/api/listmonk/subscribers`, {
          listId: 'lista_qualificados',
          subscriberData: {
            email: 'maria.santos@email.com',
            name: 'Maria Santos',
            firstName: 'Maria',
            lastName: 'Santos',
            customAttributes: {
              source: 'manychat_qualified',
              score: 85,
              synced_at: new Date().toISOString()
            }
          }
        });
        
        console.log('✅ Adicionado ao Listmonk:', listResult.data.data);
        
        // 4. Disparar sequência de email de boas-vindas
        const emailResult = await axios.post(`${this.baseUrl}/api/manychat/messages/welcome`, {
          subscriberData: {
            id: 'lead_001',
            first_name: 'Maria',
            last_name: 'Santos'
          }
        });
        
        console.log('✅ Email de boas-vindas disparado:', emailResult.data.data);
        
        return {
          webhook: webhookResult,
          sync: syncResult.data,
          listmonk: listResult.data,
          email: emailResult.data
        };
      }
      
    } catch (error) {
      console.error('❌ Erro no processamento:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Analisar e categorizar mensagens em lote
   */
  async processarMensagensEmLote() {
    console.log('📊 Processando mensagens em lote...');
    
    const mensagens = [
      'Gostaria de ver apartamentos na Vila Madalena',
      'Qual o valor de financiamento para casa de 3 quartos?',
      'Quero cancelar minha inscrição',
      'Vocês têm imóveis no centro?',
      'Preciso urgentemente de um apartamento',
      'Onde fica a imobiliária?',
      'Quero programar visita para hoje',
      'Vocês trabalham com financiamento CAIXA?'
    ];

    const resultados = [];

    for (const mensagem of mensagens) {
      try {
        const response = await axios.post(`${this.baseUrl}/api/manychat/messages/process`, {
          messageData: {
            text: mensagem
          }
        });

        resultados.push({
          mensagem,
          intent: response.data.data.intent,
          processed: response.data.data.processed
        });

        console.log(`📝 "${mensagem}" → ${JSON.stringify(response.data.data.intent)}`);

      } catch (error) {
        console.error(`❌ Erro ao processar: "${mensagem}"`, error.message);
        resultados.push({
          mensagem,
          error: error.message
        });
      }
    }

    console.log(`✅ Processadas ${resultados.length} mensagens`);
    return resultados;
  }

  // ===== FLUXO COMPLETO DE EXEMPLO =====

  async executarFluxoWebhookCompleto() {
    console.log('🚀 Executando fluxo completo de webhooks...\n');

    const resultados = {
      novosInscritos: [],
      leadsQualificados: [],
      mensagens: [],
      remocoes: [],
      sincronizacoes: []
    };

    try {
      // 1. Simular novos inscritos
      console.log('1️⃣ Simulando novos inscritos...');
      resultados.novosInscritos.push(await this.simularWebhookNovoInscrito());

      // 2. Processar lead qualificado com sincronização
      console.log('\n2️⃣ Processando lead qualificado...');
      resultados.leadsQualificados.push(await this.processarLeadComSincronizacao());

      // 3. Simular mensagens com intenções
      console.log('\n3️⃣ Simulando mensagens...');
      resultados.mensagens.push(await this.simularWebhookMensagemIntencao());

      // 4. Processar mensagens em lote
      console.log('\n4️⃣ Processando mensagens em lote...');
      resultados.mensagens.push(await this.processarMensagensEmLote());

      // 5. Simular remoção de inscrito
      console.log('\n5️⃣ Simulando remoção...');
      resultados.remocoes.push(await this.simularWebhookInscritoRemovido());

      console.log('\n📈 RESUMO DO FLUXO:');
      console.log(`- Novos inscritos: ${resultados.novosInscritos.length}`);
      console.log(`- Leads qualificados: ${resultados.leadsQualificados.length}`);
      console.log(`- Mensagens processadas: ${resultados.mensagens.length}`);
      console.log(`- Remoções: ${resultados.remocoes.length}`);

      return resultados;

    } catch (error) {
      console.error('\n❌ Erro no fluxo completo:', error.message);
      throw error;
    }
  }

  // ===== MÉTODOS DE TESTE =====

  async testarWebhookManyChat() {
    console.log('🧪 Testando webhook ManyChat...');
    
    const testPayload = {
      event: 'test_event',
      data: {
        id: 'test_' + Date.now(),
        first_name: 'Test',
        last_name: 'User',
        email: 'test@example.com'
      }
    };

    try {
      const response = await axios.post(`${this.baseUrl}/api/manychat/webhook/test`, testPayload);
      console.log('✅ Teste de webhook bem-sucedido:', response.data);
      return response.data;

    } catch (error) {
      console.error('❌ Erro no teste:', error.response?.data || error.message);
      throw error;
    }
  }

  async obterConfiguracaoWebhook() {
    console.log('⚙️ Obtendo configuração de webhook...');
    
    try {
      const response = await axios.get(`${this.baseUrl}/api/manychat/webhook/config`);
      console.log('✅ Configuração obtida:', response.data.data);
      return response.data.data;

    } catch (error) {
      console.error('❌ Erro ao obter configuração:', error.response?.data || error.message);
      throw error;
    }
  }
}

// Executar exemplos se chamado diretamente
if (require.main === module) {
  const webhookExample = new WebhookExample();
  
  console.log('🎯 Exemplos de Webhooks ManyChat\n');
  
  // Executar apenas um exemplo ou o fluxo completo
  webhookExample.testarWebhookManyChat()
    .then(() => webhookExample.simularWebhookLeadQualificado())
    .then(() => {
      console.log('\n🎉 Webhooks testados com sucesso!');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n💥 Erro nos testes:', error.message);
      process.exit(1);
    });
}

module.exports = WebhookExample;