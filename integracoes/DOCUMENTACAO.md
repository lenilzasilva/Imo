# Documentação Técnica - Sistema de Integrações

## 📋 Visão Geral

Sistema completo de integrações para conectar uma plataforma imobiliária com três ferramentas open source principais:

- **EspoCRM**: CRM completo com API REST para gestão de contatos, leads e oportunidades
- **ManyChat**: Plataforma de chatbot com webhooks para captura automática de leads
- **Listmonk**: Sistema de email marketing para campanhas e newsletters

## 🏗 Arquitetura do Sistema

```
integracoes/
├── server.js                 # Servidor principal
├── package.json              # Dependências
├── ecosystem.config.js       # Configuração PM2
├── .env.example             # Exemplo de variáveis
├── shared/                   # Componentes compartilhados
│   ├── config.js            # Configuração centralizada
│   ├── logger.js            # Sistema de logs
│   └── base-connector.js    # Classe base para conectores
├── espocrm/                 # Integração EspoCRM
│   ├── connector.js         # Conector principal
│   └── routes.js            # Rotas da API
├── manychat/                # Integração ManyChat
│   ├── connector.js         # Conector principal
│   └── routes.js            # Rotas da API
├── listmonk/                # Integração Listmonk
│   ├── connector.js         # Conector principal
│   └── routes.js            # Rotas da API
├── webhooks/                # Processamento de webhooks
│   └── routes.js            # Rotas de webhook
├── admin/                   # Interface administrativa
│   └── routes.js            # Rotas administrativas
├── routes/                  # Rotas de sincronização
│   └── sync.js              # Sincronização bidirecional
└── examples/                # Exemplos de uso
    ├── exemplo-completo.js  # Exemplo integrado
    └── exemplo-webhooks.js  # Exemplo de webhooks
```

## 🔧 Componentes Principais

### 1. Configuração Centralizada (`shared/config.js`)

Gerencia todas as configurações do sistema:

```javascript
const config = {
  espocrm: { /* Configurações EspoCRM */ },
  manychat: { /* Configurações ManyChat */ },
  listmonk: { /* Configurações Listmonk */ },
  logging: { /* Configurações de log */ },
  general: { /* Configurações gerais */ }
};
```

**Funcionalidades:**
- Validação de configurações
- Carregamento de variáveis de ambiente
- Configurações por ambiente (dev/prod)
- Timeouts e retry automáticas

### 2. Sistema de Logs (`shared/logger.js`)

Sistema robusto de logging com:

- **Logs estruturados** em JSON
- **Rotação de arquivos** automática
- **Níveis de log** configuráveis
- **Sanitização** de dados sensíveis
- **Logs específicos** por integração

```javascript
// Uso do logger
logger.info('Operação concluída', {
  integration: 'EspoCRM',
  operation: 'create_contact',
  contactId: '123',
  duration: 150
});
```

### 3. Conector Base (`shared/base-connector.js`)

Classe abstrata que define interface comum:

```javascript
class BaseConnector {
  async initialize()        // Inicialização
  async authenticate()      // Autenticação
  async makeRequest()       // Requisições HTTP
  async executeWithRetry()  // Retry automático
  getAuthHeaders()          // Headers de auth
}
```

**Funcionalidades:**
- Retry automático com backoff exponencial
- Interceptadores de request/response
- Timeouts configuráveis
- Error handling robusto

### 4. Conectores Específicos

#### EspoCRM (`espocrm/connector.js`)
- **Gestão de Contatos**: CRUD completo
- **Gestão de Leads**: Criação e conversão
- **Oportunidades**: Pipeline de vendas
- **Relatórios**: Estatísticas e métricas
- **Sincronização**: Bidirecional com outros sistemas

#### ManyChat (`manychat/connector.js`)
- **Webhook Processing**: Eventos em tempo real
- **Lead Capture**: Captura automática
- **Intent Analysis**: Análise de mensagens
- **Message Handling**: Processamento inteligente
- **Statistics**: Métricas de performance

#### Listmonk (`listmonk/connector.js`)
- **List Management**: CRUD de listas
- **Subscriber Management**: Gestão de inscritos
- **Campaign Creation**: Criação de campanhas
- **Email Templates**: Templates específicos imobiliários
- **Analytics**: Estatísticas de email marketing

### 5. Interface Administrativa (`admin/routes.js`)

Dashboard completo para gerenciamento:

- **Status Dashboard**: Visão geral dos serviços
- **Configuration Management**: Configuração centralizada
- **Connection Testing**: Testes de conectividade
- **Logs Monitoring**: Monitoramento de logs
- **Statistics**: Métricas e relatórios

### 6. Sistema de Webhooks (`webhooks/routes.js`)

Processamento de eventos em tempo real:

- **ManyChat Webhooks**: Novos leads, mensagens, etc.
- **EspoCRM Webhooks**: Atualizações de entidades
- **Listmonk Webhooks**: Eventos de email
- **Generic Handlers**: Webhooks customizáveis

### 7. Sincronização (`routes/sync.js`)

Sincronização bidirecional entre sistemas:

- **EspoCRM → Listmonk**: Contatos para newsletters
- **ManyChat → EspoCRM**: Leads qualificados
- **ManyChat → Listmonk**: Inscritos para listas
- **Auto Sync**: Sincronização agendada

## 🚀 Fluxos de Dados

### 1. Captura de Lead (ManyChat → EspoCRM → Listmonk)

```
1. User interage com chatbot ManyChat
2. Webhook enviado para /webhooks/manychat
3. Lead processado e qualificado
4. Contato criado no EspoCRM
5. Oportunidade aberta (se qualificado)
6. Subscriber adicionado ao Listmonk
7. Email de boas-vindas enviado
8. Logs registrados
```

### 2. Criação de Campanha (Listmonk)

```
1. Admin acessa interface administrativa
2. Seleciona template imobiliário
3. Define propriedades e lista de destinatários
4. Campanha criada com conteúdo HTML
5. Email enviado para lista selecionada
6. Estatísticas registradas
```

### 3. Sincronização Automática

```
1. Job cron executa sincronização
2. Busca dados atualizados em cada sistema
3. Identifica novos registros
4. Sincroniza entre sistemas
5. Registra resultados e métricas
6. Envia notificações se necessário
```

## 🔐 Segurança

### Autenticação e Autorização
- **JWT Tokens**: Para sessões administrativas
- **API Keys**: Para serviços externos
- **OAuth2**: Para EspoCRM
- **Webhook Verification**: Assinaturas válidas

### Rate Limiting
- **Express Rate Limit**: 100 requests/15min
- **Per-service limits**: Configuráveis
- **Burst protection**: Previne spam

### Data Protection
- **Sanitization**: Dados sensíveis removidos dos logs
- **Encryption**: Dados sensíveis criptografados
- **Input Validation**: Joi schemas
- **CORS**: Configurado para domínios específicos

## 📊 Monitoramento

### Health Checks
```bash
GET /health
```

### Métricas Coletadas
- **Uptime**: Tempo de atividade
- **Memory Usage**: Uso de memória
- **Request Count**: Contagem de requisições
- **Error Rate**: Taxa de erros
- **Response Time**: Tempo de resposta

### Logs Estruturados
- **JSON Format**: Logs estruturados para análise
- **Log Levels**: DEBUG, INFO, WARN, ERROR
- **Rotation**: Files rotação automática
- **Centralized**: Todos os logs centralizados

## 🧪 Testes

### Testes Unitários
```bash
npm test
```

### Testes de Integração
```bash
npm run test:integration
```

### Testes de Webhook
```bash
# Testar webhook ManyChat
curl -X POST /api/manychat/webhook/test

# Testar webhook genérico
curl -X POST /webhooks/test/espocrm
```

### Testes de Conexão
```bash
# Testar todas as conexões
curl -X POST /api/admin/test-connections

# Testar serviço específico
curl -X POST /api/admin/test-connection/espocrm
```

## 🚀 Deploy

### Desenvolvimento
```bash
npm install
cp .env.example .env
npm run dev
```

### Produção
```bash
npm install --production
pm2 start ecosystem.config.js
```

### Docker (Opcional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📈 Performance

### Otimizações Implementadas
- **Connection Pooling**: Reutilização de conexões
- **Request Batching**: Requisições em lote
- **Caching**: Cache de dados frequentes
- **Async/Await**: Operações assíncronas
- **Rate Limiting**: Controle de fluxo

### Métricas de Performance
- **Response Time**: < 500ms para operações simples
- **Throughput**: 1000+ requests/min
- **Memory Usage**: < 512MB típico
- **Error Rate**: < 1%

## 🔧 Configuração Avançada

### Variáveis de Ambiente
```bash
# Core Settings
NODE_ENV=production
PORT=3000
LOG_LEVEL=info

# EspoCRM
ESPOCRM_BASE_URL=https://crm.exemplo.com
ESPOCRM_CLIENT_ID=your_client_id
ESPOCRM_CLIENT_SECRET=your_secret

# ManyChat
MANYCHAT_API_KEY=your_api_key
MANYCHAT_WEBHOOK_URL=https://yourapp.com/webhooks/manychat

# Listmonk
LISTMONK_BASE_URL=https://listmonk.exemplo.com
LISTMONK_API_KEY=your_api_key
```

### Configuração por Ambiente

#### Desenvolvimento
```javascript
{
  logging: { level: 'debug', enableConsole: true },
  espocrm: { timeout: 60000, retryAttempts: 5 },
  manychat: { enabled: true, debug: true }
}
```

#### Produção
```javascript
{
  logging: { level: 'info', enableConsole: false },
  espocrm: { timeout: 30000, retryAttempts: 3 },
  manychat: { enabled: true, debug: false }
}
```

## 🐛 Troubleshooting

### Problemas Comuns

#### 1. Conexão EspoCRM falha
```bash
# Verificar configuração
curl /api/espocrm/status

# Testar conexão
curl -X POST /api/admin/test-connection/espocrm

# Verificar logs
tail -f logs/integracoes-error.log | grep EspoCRM
```

#### 2. Webhook ManyChat não recebido
```bash
# Verificar configuração
curl /api/manychat/webhook/config

# Testar webhook
curl -X POST /api/manychat/webhook/test

# Verificar URL do webhook
curl /webhooks/config
```

#### 3. Erros de sincronização
```bash
# Ver histórico de sincronização
curl /api/sync/history

# Executar sincronização manual
curl -X POST /api/sync/all

# Ver logs específicos
grep "sync" logs/integracoes.log
```

### Debug Avançado
```bash
# Logs detalhados
LOG_LEVEL=debug npm start

# Profile de performance
NODE_ENV=development npm start

# Memory leak detection
node --inspect server.js
```

## 📚 Referências

### APIs Externas
- [EspoCRM API Documentation](https://www.espocrm.com/docs/developer/api/)
- [ManyChat API Documentation](https://manychat.com/developers/api)
- [Listmonk API Documentation](https://listmonk.github.io/listmonk/)

### Bibliotecas Utilizadas
- **Express.js**: Framework web
- **Winston**: Sistema de logs
- **Axios**: Cliente HTTP
- **Helmet**: Segurança HTTP
- **CORS**: Cross-Origin Resource Sharing
- **Express Rate Limit**: Controle de taxa

### Ferramientas de Desenvolvimento
- **PM2**: Process manager
- **ESLint**: Linter
- **Jest**: Test framework
- **Nodemon**: Auto-reload

## 🤝 Contribuição

### Como Contribuir
1. Fork o repositório
2. Criar branch para feature (`git checkout -b feature/AmazingFeature`)
3. Commit das mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

### Padrões de Código
- **ESLint**: Seguir configuração Standard
- **JSDoc**: Documentar funções públicas
- **Tests**: Escrever testes para novas features
- **Logs**: Usar logger estruturado

### Processo de Review
1. Código compila sem warnings
2. Testes passam
3. Documentação atualizada
4. Logs apropriados adicionados
5. Performance considerada

---

**Sistema desenvolvido para integração completa de ferramentas open source em plataforma imobiliária** 🏠