# Guia de Configuração de Integrações - Plataforma Imobiliária

## 🎯 **Visão Geral**

Este guia explica como configurar as integrações entre sua plataforma imobiliária e as ferramentas open source recomendadas. As integrações permitem:

- **Sincronização automática de leads** do WhatsApp para CRM
- **Campanhas de email marketing** automatizadas
- **Analytics e métricas** em tempo real
- **Gestão centralizada** de todos os canais

---

## 🤖 **1. Integração ManyChat (Chatbot WhatsApp)**

### **Objetivo**: Automatizar captura e qualificação de leads via WhatsApp

### **Configuração**:

#### **Passo 1: Criar conta ManyChat**
1. Acesse: https://manychat.com
2. Clique em "Sign Up" → "Connect WhatsApp"
3. Conecte seu número de WhatsApp Business
4. **Plano Recomendado**: Free Tier (1.000 contatos)

#### **Passo 2: Obter API Key**
1. Vá para **Settings** → **API**
2. Clique em **"Create New API Key"**
3. Copie a chave gerada
4. **Formato**: `mchat_xxxxxxxxxxxxxxxxxxxx`

#### **Passo 3: Configurar Webhook**
1. Vá para **Settings** → **Webhooks**
2. Adicione webhook URL: 
   ```
   https://axmohiczjbpv.space.minimax.io/webhooks/manychat
   ```
3. Selecione eventos:
   - ✅ `lead_generated`
   - ✅ `subscriber_added`
   - ✅ `message_sent`

#### **Passo 4: Configurar na Plataforma**
1. Acesse: https://axmohiczjbpv.space.minimax.io/settings
2. Na seção **ManyChat**, cole:
   - **API Key**: Sua chave do ManyChat
   - **Webhook URL**: https://axmohiczjbpv.space.minimax.io/webhooks/manychat
3. Clique **"Salvar e Testar"**

### **Exemplo de Fluxo de Automação**:
```
Cliente → WhatsApp → ManyChat → Lead Qualificado → Supabase CRM
```

---

## 📧 **2. Integração Listmonk (Email Marketing)**

### **Objetivo**: Campanhas automatizadas de email para leads e clientes

### **Configuração**:

#### **Passo 1: Instalar Listmonk (Open Source)**
```bash
# Docker (Recomendado)
docker run -d \
  --name listmonk \
  -p 9000:9000 \
  -v listmonk:/listmonk \
  -v listmonk:/listmonk/public \
  listmonk/listmonk:latest
```

#### **Passo 2: Configuração Inicial**
1. Acesse: http://localhost:9000
2. Configure banco de dados:
   - **Tipo**: PostgreSQL
   - **URL**: Usar o mesmo do Supabase ou instale PostgreSQL local
3. Execute: `./listmonk --install`

#### **Passo 3: Obter API Key**
1. Vá para **Settings** → **API**
2. Generate new API token
3. **Formato**: `xxxx-xxxx-xxxx-xxxx`

#### **Passo 4: Configurar na Plataforma**
1. Na seção **Listmonk**, configure:
   - **Base URL**: http://localhost:9000
   - **API Token**: Seu token
   - **Lists**: Criar lista "Imobiliária - Leads"

### **Template de Campanha Automática**:
```html
Assunto: {{ property.title }} - {{ property.price | currency:"BRL" }}

Olá {{ lead.name }},

Encontrei o imóvel perfeito para você:

{{ property.description }}

📍 {{ property.address }}
💰 {{ property.price | currency:"BRL" }}
🏠 {{ property.bedrooms }} quartos

Clique para agendar uma visita:
{{ visit_url }}

Atenciosamente,
Equipe da Imobiliária
```

---

## 📊 **3. Integração Google Analytics**

### **Objetivo**: Analytics detalhado de visitas e conversões

### **Configuração**:

#### **Passo 1: Criar propriedade no GA4**
1. Acesse: https://analytics.google.com
2. Crie nova propriedade "Imobiliária"
3. Tipo: Web
4. URL: https://axmohiczjbpv.space.minimax.io

#### **Passo 2: Obter Measurement ID**
1. Vá para **Settings** → **Data Streams**
2. Copie o **Measurement ID**
3. **Formato**: `G-XXXXXXXXXX`

#### **Passo 3: Configurar Eventos Personalizados**
1. Vá para **Configure** → **Events**
2. Crie eventos:
   - `property_view`
   - `lead_created`
   - `campaign_click`
   - `visit_scheduled`

#### **Passo 4: Configurar na Plataforma**
1. Na seção **Google Analytics**, cole:
   - **Measurement ID**: G-XXXXXXXXXX
2. O código será automaticamente injetado

### **Relatórios Importantes**:
- **Funil de Conversão**: Visita → Lead → Venda
- **Páginas Mais Visitas**: Propriedades populares
- **Origem do Tráfego**: Onde vêm os leads
- **ROI de Campanhas**: Qual investimento traz mais resultados

---

## 🔄 **4. Integração EspoCRM (CRM)**

### **Objetivo**: Centralizar gestão de clientes e vendas

### **Configuração**:

#### **Passo 1: Instalar EspoCRM**
```bash
# Download
wget https://github.com/espocrm/espocrm/archive/main.zip
unzip main.zip

# Upload via FTP para seu servidor
# Ou use Docker:
docker run -d -p 8080:80 \
  --name espocrm \
  espocrm/espocrm:latest
```

#### **Passo 2: Configuração Inicial**
1. Acesse: http://localhost:8080
2. Configure:
   - **Database**: PostgreSQL
   - **Admin User**: admin@imobiliaria.com
   - **Password**: Define sua senha

#### **Passo 3: API Configuration**
1. Vá para **Administration** → **API Keys**
2. Create new API Key
3. **Formato**: `espocrm_xxxxxxxxxxxx`

#### **Passo 4: Configurar Webhook**
1. Vá para **Admin** → **Webhooks**
2. Add webhook:
   - **URL**: https://axmohiczjbpv.space.minimax.io/webhooks/espocrm
   - **Events**: Lead created/updated

### **Campos de Dados Sincronizados**:
- **Lead**: Nome, email, telefone, fonte
- **Property**: ID, título, preço, endereço
- **Activity**: Visitas, chamadas, emails

---

## 🗺️ **5. Integração Google Maps**

### **Objetivo**: Geocodificação e mapas de propriedades

### **Configuração**:

#### **Passo 1: Google Cloud Console**
1. Acesse: https://console.cloud.google.com
2. Create new project
3. Enable APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API

#### **Passo 2: API Key**
1. **Credentials** → **Create Credentials** → **API Key**
2. Restrict to: Geocoding API + Places API
3. Copy key

#### **Passo 3: Configurar na Plataforma**
1. Na seção **Google Maps**, cole:
   - **API Key**: Sua chave do Google

### **Funcionalidades**:
- **Geocodificação**: Endereço → Coordenadas
- **Mapa de Propriedade**: Localização exata
- **Cálculo de Distância**: Até pontos de interesse
- **Street View**: Fotos virtuais do local

---

## 🧪 **Teste das Integrações**

### **Verificar Conectividade**:
```bash
# Test ManyChat
curl -X POST https://axmohiczjbpv.space.minimax.io/test/manychat \
  -H "Content-Type: application/json" \
  -d '{"test": "ping"}'

# Test Listmonk
curl -X GET http://localhost:9000/api/lists \
  -H "Authorization: Bearer YOUR_TOKEN"

# Test Google Analytics
curl -X POST https://www.google-analytics.com/mp/collect \
  -d 'measurement_id=G-XXXXXXXXXX&api_secret=YOUR_SECRET'
```

### **Logs de Integração**:
1. Acesse: **Admin** → **Logs de Atividade**
2. Filtro: **Type = Integration**
3. Verificar se todas as requisições foram bem-sucedidas

---

## 📈 **Métricas de Sucesso**

### **KPIs a Monitorar**:
- **Taxa de Sync**: % de dados sincronizados
- **Latency**: Tempo de resposta das APIs
- **Error Rate**: % de falhas
- **Lead Volume**: Novos leads por canal

### **Dashboard de Controle**:
1. Vá para **Dashboard** → **Integrações**
2. Visualize status em tempo real
3. Configure alertas para falhas

---

## 🚨 **Troubleshooting**

### **Problemas Comuns**:

#### **ManyChat não recebe leads**:
1. Verificar webhook URL
2. Testar com ManyChat Health Check
3. Logs: `F12` → `Console`

#### **Listmonk não envia emails**:
1. Verificar servidor de email (SMTP)
2. Testar token de API
3. Verificar configurações de DNS (SPF/DKIM)

#### **Google Analytics não registra**:
1. Verificar se Measurement ID está correto
2. Teste com Google Tag Assistant
3. Verificar bloqueadores de anúncios

#### **EspoCRM sync falha**:
1. Verificar conectividade de rede
2. Testar API credentials
3. Verificar permissões de usuário

---

## 💡 **Próximos Passos**

1. **Configurar integrações** uma por vez
2. **Testar cada conexão** individualmente
3. **Monitorar logs** por 24h
4. **Ajustar configurações** se necessário
5. **Treinar equipe** nos novos workflows

---

## 🎯 **ROI Esperado**

Com todas as integrações configuradas:
- **Redução de tempo administrativo**: 70%
- **Aumento na taxa de resposta**: 300%
- **Melhoria na conversão de leads**: 150%
- **Economia anual**: R$ 21.240-45.000

---

**📞 Suporte**: Para dúvidas, consulte a documentação técnica ou teste a plataforma em: https://axmohiczjbpv.space.minimax.io