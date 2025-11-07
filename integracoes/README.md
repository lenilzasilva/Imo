# Sistema de Integrações - EspoCRM, ManyChat e Listmonk

Sistema completo de integrações para conectar a plataforma imobiliária com ferramentas open source: **EspoCRM**, **ManyChat** e **Listmonk**.

## 🚀 Funcionalidades

### ✅ Integrações Implementadas

- **EspoCRM**: Integração bidirecional via API REST
  - Contatos, Leads e Oportunidades
  - Sincronização automática
  - Relatórios e estatísticas

- **ManyChat**: Webhooks para captura automática de leads
  - Processamento de eventos em tempo real
  - Análise inteligente de mensagens
  - Captura de leads qualificados

- **Listmonk**: Campanhas de email marketing
  - Gerenciamento de listas e subscribers
  - Templates específicos para imobiliárias
  - Relatórios de performance

### 🛠 Recursos Avançados

- Sistema de logs centralizado
- Interface administrativa
- Sincronização bidirecional
- Rate limiting e segurança
- Tratamento de erros robusto
- Documentação completa

## 📦 Instalação

### 1. Clonar Repositório
```bash
git clone <repository-url>
cd integracoes
```

### 2. Instalar Dependências
```bash
npm install
```

### 3. Configurar Variáveis de Ambiente
```bash
cp .env.example .env
# Editar .env com suas configurações
```

### 4. Iniciar Servidor
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## ⚙️ Configuração

### EspoCRM

1. **Criar Aplicação OAuth2**:
   - Acesse Admin → OAuth2 Applications
   - Criar nova aplicação
   - Anotar Client ID e Client Secret

2. **Configurar Permissões**:
   - API Access
   - CRUD para Contacts, Leads, Opportunities

### ManyChat

1. **Obter API Key**:
   - Settings → API
   - Gerar nova API Key

2. **Configurar Webhooks**:
   - Settings → Webhooks
   - URL: `https://seu-site.com/webhooks/manychat`
   - Events: subscriber.created, lead.created

### Listmonk

1. **Obter Credenciais**:
   - Admin Interface
   - Configurar API Key ou credenciais básicas

2. **Criar Listas**:
   - Newsletter subscribers
   - Qualified leads
   - Clients

## 🔗 APIs Endpoints

### Rotas Administrativas
```
GET  /api/admin/dashboard      # Dashboard geral
GET  /api/admin/config         # Configuração atual
PUT  /api/admin/config         # Atualizar configuração
POST /api/admin/test-connections # Testar conexões
GET  /api/admin/logs          # Logs recentes
GET  /api/admin/stats         # Estatísticas
```

### EspoCRM
```
# Contatos
POST /api/espocrm/contacts               # Criar contato
GET  /api/espocrm/contacts/email/:email  # Buscar por email
PUT  /api/espocrm/contacts/:id           # Atualizar contato

# Leads
POST /api/espocrm/leads                  # Criar lead
POST /api/espocrm/leads/:id/convert      # Converter lead

# Oportunidades
POST /api/espocrm/opportunities          # Criar oportunidade
PUT  /api/espocrm/opportunities/:id/stage # Atualizar estágio

# Relatórios
GET  /api/espocrm/pipeline               # Pipeline de vendas
GET  /api/espocrm/statistics             # Estatísticas
GET  /api/espocrm/dashboard              # Dashboard
```

### ManyChat
```
# Páginas
GET  /api/manychat/pages                 # Listar páginas

# Leads
POST /api/manychat/leads                 # Criar lead
GET  /api/manychat/leads/statistics      # Estatísticas

# Webhooks
GET  /api/manychat/webhook/config        # Configuração webhook
POST /api/manychat/webhook/test          # Testar webhook

# Relatórios
GET  /api/manychat/dashboard             # Dashboard
```

### Listmonk
```
# Listas
POST /api/listmonk/lists                 # Criar lista
GET  /api/listmonk/lists                 # Listar listas
GET  /api/listmonk/lists/:id             # Obter lista
PUT  /api/listmonk/lists/:id             # Atualizar lista
DELETE /api/listmonk/lists/:id           # Excluir lista

# Subscribers
POST /api/listmonk/subscribers           # Adicionar subscriber
GET  /api/listmonk/subscribers/email/:email # Buscar subscriber
PUT  /api/listmonk/subscribers/:id       # Atualizar subscriber

# Campanhas
POST /api/listmonk/campaigns             # Criar campanha
POST /api/listmonk/campaigns/real-estate # Campanha imobiliária
GET  /api/listmonk/campaigns/templates   # Templates

# Relatórios
GET  /api/listmonk/dashboard             # Dashboard
GET  /api/listmonk/statistics            # Estatísticas
```

### Webhooks
```
POST /webhooks/manychat                  # Webhook ManyChat
POST /webhooks/espo-crm                  # Webhook EspoCRM
POST /webhooks/listmonk                  # Webhook Listmonk
POST /webhooks/generic/:service          # Webhook genérico
```

### Sincronização
```
POST /api/sync/all                       # Sincronização completa
POST /api/sync/espocrm-to-listmonk       # EspoCRM → Listmonk
POST /api/sync/manychat-to-espocrm       # ManyChat → EspoCRM
POST /api/sync/manychat-to-listmonk      # ManyChat → Listmonk

# Sincronização automática
POST /api/sync/auto/configure            # Configurar automático
POST /api/sync/auto/run                  # Executar automático
GET  /api/sync/auto/status               # Status automático
```

## 💡 Exemplos de Uso

### 1. Criar Contato no EspoCRM
```javascript
const response = await fetch('/api/espocrm/contacts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    firstName: 'João',
    lastName: 'Silva',
    email: 'joao@email.com',
    phone: '(11) 99999-9999'
  })
});

const contact = await response.json();
```

### 2. Criar Campanha de Email
```javascript
const campaign = await fetch('/api/listmonk/campaigns/real-estate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    type: 'new_properties',
    properties: [
      {
        title: 'Apartamento 2 Quartos',
        price: 'R$ 350.000',
        address: 'Centro, São Paulo',
        features: '2 quartos, 1 vaga, 80m²'
      }
    ],
    listIds: ['lista_newsletter_id'],
    recipientData: {
      companyName: 'Imobiliária Exemplo',
      email: 'contato@imobiliaria.com'
    }
  })
});
```

### 3. Sincronizar Leads
```javascript
const sync = await fetch('/api/sync/manychat-to-espocrm', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    dateFrom: '2025-01-01',
    dateTo: '2025-12-31',
    limit: 100
  })
});

const result = await sync.json();
```

## 🔧 Configuração Avançada

### Sistema de Logs

```javascript
// Logs são gravados automaticamente em:
// - ./logs/inintegracoes.log (logs gerais)
// - ./logs/integracoes-error.log (apenas erros)
// - ./logs/integracoes-exceptions.log (exceções)

// Configuração de logs
LOG_LEVEL=info                    // debug, info, warn, error
LOG_FILE=./logs/integracoes.log
LOG_MAX_FILES=5                   // Número de arquivos de backup
LOG_MAX_SIZE=10m                  // Tamanho máximo por arquivo
```

### Rate Limiting

```javascript
// Proteções contra abuso
RATE_LIMIT_WINDOW_MS=900000       // Janela de 15 minutos
RATE_LIMIT_MAX_REQUESTS=100       // Máximo 100 requests por janela
```

### Retries Automáticos

```javascript
// Configuração por serviço
ESPOCRM_RETRY_ATTEMPTS=3          // Tentativas em caso de erro
ESPOCRM_RETRY_DELAY=2000          // Delay entre tentativas (ms)
ESPOCRM_TIMEOUT=30000             // Timeout por request (ms)
```

## 📊 Monitoramento

### Health Check
```bash
curl http://localhost:3000/health
```

### Dashboard Administrativo
```bash
curl http://localhost:3000/api/admin/dashboard
```

### Testes de Conexão
```bash
curl -X POST http://localhost:3000/api/admin/test-connections
```

## 🧪 Testes

### Executar Testes
```bash
npm test
```

### Testes em Modo Watch
```bash
npm run test:watch
```

### Testar Webhook Específico
```bash
curl -X POST http://localhost:3000/webhooks/test/manychat \
  -H "Content-Type: application/json" \
  -d '{
    "event": "new_subscriber",
    "data": {
      "first_name": "João",
      "last_name": "Silva",
      "email": "joao@email.com"
    }
  }'
```

## 🔒 Segurança

### Autenticação
- Todas as rotas administrativas requerem autenticação
- JWT tokens para sessões
- Rate limiting para prevenir ataques

### Validação de Dados
- Joi validation em todas as rotas
- Sanitização de inputs
- Headers de segurança (Helmet.js)

### Webhooks
- Validação de assinatura em webhooks
- Tokens de verificação
- Logs de segurança

## 🚀 Deploy

### Produção com PM2
```bash
npm install -g pm2
npm run pm2:start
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

### Variáveis de Produção
- Configurar `NODE_ENV=production`
- Usar HTTPS para webhooks
- Configurar logs para arquivos
- Configurar monitoramento (Sentry, DataDog)

## 📚 Documentação Adicional

### API Documentation
```bash
npm run docs
```

### Exemplos no Código
- Ver pasta `/examples` para casos de uso
- Testes unitários em `/tests`
- Documentação JSDoc nos arquivos

## 🐛 Troubleshooting

### Logs Comuns
```bash
# Ver logs em tempo real
tail -f logs/integracoes.log

# Ver apenas erros
tail -f logs/integracoes-error.log
```

### Problemas Conhecidos

1. **Conexão EspoCRM falha**:
   - Verificar Client ID/Secret
   - Confirmar URL base da API
   - Testar conectividade de rede

2. **Webhook ManyChat não recebido**:
   - Verificar URL do webhook
   - Confirmar token de verificação
   - Verificar logs do servidor

3. **Emails Listmonk não enviados**:
   - Verificar credenciais SMTP
   - Confirmar listas existem
   - Verificar status da API Listmonk

### Debug Mode
```bash
NODE_ENV=development LOG_LEVEL=debug npm run dev
```

## 🤝 Contribuição

1. Fork o projeto
2. Criar branch para feature (`git checkout -b feature/AmazingFeature`)
3. Commit das mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

- 📧 Email: suporte@imobiliaria.com
- 📖 Documentação: [Link para docs]
- 🐛 Issues: [GitHub Issues]
- 💬 Chat: [Link para chat/slack]

---

**Desenvolvido para a Plataforma Imobiliária** 🏠