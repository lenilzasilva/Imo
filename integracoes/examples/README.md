# Exemplos de Uso - Sistema de Integrações

Esta pasta contém exemplos práticos de como usar o sistema de integrações com EspoCRM, ManyChat e Listmonk.

## 📁 Arquivos de Exemplo

### `exemplo-completo.js`
Demonstra uso integrado de todas as funcionalidades:

```bash
node examples/exemplo-completo.js
```

**Funcionalidades demonstradas:**
- ✅ Criação de contatos no EspoCRM
- ✅ Criação de leads qualificados
- ✅ Criação de oportunidades imobiliárias
- ✅ Processamento de webhooks ManyChat
- ✅ Criação de campanhas de email
- ✅ Sincronização entre sistemas
- ✅ Obtenção de relatórios e estatísticas

### `exemplo-webhooks.js`
Foca especificamente no processamento de webhooks do ManyChat:

```bash
node examples/exemplo-webhooks.js
```

**Funcionalidades demonstradas:**
- 📩 Novos inscritos
- 🎯 Leads qualificados
- 💬 Mensagens com análise de intenção
- 🚪 Remoções e unsubscribe
- 🔄 Sincronização automática
- 📊 Processamento em lote

## 🚀 Como Usar

### 1. Iniciar o Servidor
```bash
# Na pasta raíz das integrações
cd /workspace/integracoes
npm install
cp .env.example .env
# Configure suas variáveis de ambiente
npm start
```

### 2. Executar Exemplos

#### Exemplo Completo
```bash
# Executa todas as funcionalidades
node examples/exemplo-completo.js
```

#### Exemplo de Webhooks
```bash
# Testa especificamente webhooks
node examples/exemplo-webhooks.js
```

#### Testes Individuais
```javascript
const IntegracaoManager = require('./examples/exemplo-completo.js');

const manager = new IntegracaoManager();

// Criar contato
const contato = await manager.criarContatoExemplo();

// Criar campanha de email
const campanha = await manager.criarCampanhaNovosImoveis();

// Sincronizar dados
const sync = await manager.sincronizarManyChatParaEspoCRM();
```

## 📋 Casos de Uso Comuns

### 1. Capturar Lead via ManyChat → Criar no EspoCRM

```javascript
// 1. Webhook ManyChat é recebido
// 2. Lead é processado automaticamente
// 3. Contato é criado no EspoCRM
// 4. Oportunidade é aberta automaticamente
// 5. Email de boas-vindas é enviado via Listmonk
```

### 2. Criar Campanha de Novos Imóveis

```javascript
const campanha = await manager.criarCampanhaNovosImoveis({
  type: 'new_properties',
  properties: [
    {
      title: 'Apartamento Centro',
      price: 'R$ 350.000',
      address: 'Rua Example, 123',
      features: '2 quartos, 1 vaga'
    }
  ],
  listIds: ['lista_newsletter_id']
});
```

### 3. Sincronização Automática

```javascript
// Sincroniza todos os leads do ManyChat para o EspoCRM
const sync = await manager.sincronizarManyChatParaEspoCRM({
  dateFrom: '2025-01-01',
  limit: 100
});

// Sincroniza contatos do EspoCRM para listas do Listmonk
const syncContacts = await manager.syncEspoCRMToListmonk(
  espocrmConnector,
  listmonkConnector,
  ['lista_newsletter_id']
);
```

### 4. Obter Relatórios

```javascript
// Dashboard geral
const dashboard = await manager.obterDashboardGeral();

// Estatísticas do EspoCRM
const stats = await manager.obterEstatisticasEspoCRM();

// Estatísticas do ManyChat
const manychatStats = await axios.get('/api/manychat/leads/statistics');

// Estatísticas do Listmonk
const listmonkStats = await axios.get('/api/listmonk/statistics');
```

## 🧪 Testando Webhooks

### Simular Webhook ManyChat
```bash
curl -X POST http://localhost:3000/api/manychat/webhook/test \
  -H "Content-Type: application/json" \
  -d '{
    "event": "lead",
    "data": {
      "id": "test_subscriber",
      "first_name": "João",
      "last_name": "Silva",
      "email": "joao@email.com",
      "lead_data": {
        "interest": "Apartamento 2 quartos",
        "budget": "R$ 300.000"
      }
    }
  }'
```

### Simular Webhook EspoCRM
```bash
curl -X POST http://localhost:3000/webhooks/test/espocrm \
  -H "Content-Type: application/json" \
  -d '{
    "event": "entity.create",
    "entity": "Contact",
    "data": {
      "id": "contact_123",
      "firstName": "Maria",
      "lastName": "Santos",
      "email": "maria@email.com"
    }
  }'
```

## 📊 Exemplos de Respostas

### Contato Criado no EspoCRM
```json
{
  "success": true,
  "data": {
    "id": "espocrm_contact_123",
    "firstName": "João",
    "lastName": "Silva",
    "email": "joao@email.com",
    "phone": "(11) 99999-9999",
    "createdAt": "2025-01-15T10:30:00Z"
  },
  "message": "Contato criado com sucesso"
}
```

### Campanha de Email Criada
```json
{
  "success": true,
  "data": {
    "id": "campaign_456",
    "name": "Campanha new_properties - 15/01/2025",
    "subject": "🆕 Novos imóveis disponíveis para você!",
    "status": "draft",
    "recipients": 150
  },
  "message": "Campanha imobiliária criada com sucesso"
}
```

### Lead Qualificado Processado
```json
{
  "success": true,
  "processed": true,
  "event": "lead",
  "data": {
    "result": {
      "success": true,
      "leadData": {
        "firstName": "Maria",
        "lastName": "Santos",
        "email": "maria@email.com",
        "customFields": {
          "manychat_subscriber_id": "lead_001",
          "is_qualified_lead": true,
          "lead_form_data": {
            "interest": "Apartamento 3 quartos",
            "budget": "R$ 400.000 - R$ 500.000"
          }
        }
      }
    }
  }
}
```

## 🔧 Personalização

### Modificar Templates de Email
Os templates estão em `examples/exemplo-completo.js`:

```javascript
generateNewPropertiesEmail(properties, recipientData) {
  // Personalizar HTML do email
  let html = `
    <html>
      <body style="font-family: Arial, sans-serif;">
        <h2>Olá ${recipientData.firstName},</h2>
        <!-- Seu código personalizado aqui -->
      </body>
    </html>
  `;
  return html;
}
```

### Adicionar Novos Webhooks
Extendendo `examples/exemplo-webhooks.js`:

```javascript
async simularWebhookPersonalizado() {
  const webhookData = {
    event: 'custom_event',
    data: {
      // Seus dados customizados
    }
  };
  
  return await axios.post(`${this.baseUrl}/webhooks/manychat`, webhookData);
}
```

## 🐛 Debug e Troubleshooting

### Habilitar Logs Detalhados
```bash
LOG_LEVEL=debug npm start
```

### Verificar Status dos Serviços
```bash
curl http://localhost:3000/health
```

### Testar Conexões Individuais
```bash
curl -X POST http://localhost:3000/api/admin/test-connection/espocrm
curl -X POST http://localhost:3000/api/admin/test-connection/manychat
curl -X POST http://localhost:3000/api/admin/test-connection/listmonk
```

### Logs de Erro
```bash
# Ver logs em tempo real
tail -f logs/integracoes-error.log

# Ver webhooks processados
grep "Webhook" logs/integracoes.log
```

## 📚 Recursos Adicionais

- **Documentação Principal**: [README.md](../README.md)
- **API Endpoints**: Ver documentação completa no README principal
- **Configuração**: Ver `.env.example` para todas as variáveis
- **Deploy**: Ver `ecosystem.config.js` para PM2

## 💡 Dicas

1. **Teste Incremental**: Comece testando um serviço por vez
2. **Monitore Logs**: Sempre verifique os logs durante desenvolvimento
3. **Use Webhooks Reais**: Configure webhooks reais para testes em produção
4. **Dados de Teste**: Use dados de teste para evitar criar registros reais
5. **Rate Limiting**: Respeite os limites de API das plataformas

---

**Happy Coding!** 🚀