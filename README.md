# 🏠 Plataforma Imobiliária com Automação Completa

## 🎯 **Visão Geral**

Plataforma full-stack para gestão imobiliária com automação de marketing, CRM integrado e sistema completo de gestão de propriedades, leads e campanhas.

## 🌟 **Funcionalidades Principais**

### ✅ **Gestão de Propriedades**
- CRUD completo de imóveis
- Galeria de fotos com marca d'água automática
- Geocodificação via Google Maps
- Múltiplos formatos de imagem
- 15+ templates de anúncios

### ✅ **Gestão de Leads**
- Pipeline automatizado de vendas
- Scoring automático de leads
- Atribuição a corretores
- Histórico completo de atividades
- Integração WhatsApp via ManyChat

### ✅ **Campanhas de Marketing**
- Criação de campanhas automatizadas
- Templates responsivos
- Integração com Listmonk (email marketing)
- Agendamento de envios
- Métricas de performance

### ✅ **Dashboards Especializados**
- **Dashboard do Corretor**: Gestão de leads e visitas
- **Dashboard do Gerente**: Métricas executivas e equipe
- **Painel de Marketing**: Campanhas e conteúdo
- **Painel Admin**: Gestão de usuários e configurações

### ✅ **Integrações Open Source**
- **EspoCRM**: CRM completo (Open Source)
- **ManyChat**: Automação WhatsApp (Free Tier: 1.000 contatos)
- **Listmonk**: Email Marketing (Self-hosted)
- **Google Analytics**: Analytics web (Free)
- **Google Maps**: Geocodificação (Free Tier)

## 🚀 **Tecnologias Utilizadas**

### **Frontend**
- React 18 + TypeScript
- Tailwind CSS
- Vite (build tool)
- Lucide React (ícones)

### **Backend**
- Supabase (PostgreSQL + Auth + Storage)
- Edge Functions
- Row Level Security (RLS)

### **Integrações**
- REST APIs
- Webhooks
- Real-time sync

## 💰 **Economia vs Soluções Pagas**

| Solução | Custo Mensal | Custo Anual |
|---------|--------------|-------------|
| **Stack Open Source** | R$ 50-160 | R$ 600-1.920 |
| **Soluções Pagas** | R$ 1.850-3.900 | R$ 22.200-46.800 |
| **💰 ECONOMIA** | **R$ 1.800-3.700** | **R$ 21.600-45.000** |

**ROI**: 2.350-4.875% de retorno sobre investimento

## 🛠️ **Instalação e Configuração**

### **1. Requisitos**
- Node.js 18+
- Supabase account
- Docker (para integrações)

### **2. Instalação da Plataforma**
```bash
# Clone o repositório
git clone https://github.com/lenilzasilva/Imo.git
cd Imo

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais Supabase

# Execute a aplicação
npm run dev
```

### **3. Configuração das Integrações**

#### **ManyChat (WhatsApp Automation)**
```bash
# 1. Criar conta em: https://manychat.com
# 2. Conectar WhatsApp Business
# 3. Obter API Key
# 4. Configurar webhook: https://seusite.com/webhooks/manychat
```

#### **Listmonk (Email Marketing)**
```bash
# Instalar via Docker
docker run -d \
  --name listmonk \
  -p 9000:9000 \
  -v listmonk:/listmonk \
  listmonk/listmonk:latest

# Configurar: http://localhost:9000
```

#### **EspoCRM (CRM)**
```bash
# Instalar via Docker
docker run -d -p 8080:80 \
  --name espocrm \
  espocrm/espocrm:latest

# Configurar: http://localhost:8080
```

#### **Google Analytics**
```bash
# 1. Criar propriedade: https://analytics.google.com
# 2. Obter Measurement ID
# 3. Configurar eventos customizados
```

#### **Google Maps**
```bash
# 1. Google Cloud Console
# 2. Habilitar APIs: Geocoding + Places
# 3. Gerar API Key
```

## 📊 **Estrutura do Projeto**

```
📁 Imo/
├── 📄 README.md                 # Documentação principal
├── 📁 documentacao/             # Documentação completa (16 arquivos)
├── 📁 workflow-anuncios/        # Sistema de criação de anúncios
├── 📁 image-processing/         # Processamento de imagens
├── 📁 integracoes/              # Códigos de integração
├── 📁 interfaces/               # Interfaces especializadas
├── 📄 relatorio_*.md            # Relatórios de pesquisa
└── 📄 *.md                      # Guias e documentação
```

## 🎯 **Módulos Principais**

### **1. Property Management**
- CRUD de propriedades
- Galeria de fotos
- Geocodificação
- Status tracking

### **2. Lead Management**
- Pipeline de vendas
- Scoring automático
- Atribuição a corretores
- Histórico de atividades

### **3. Campaign Management**
- Criação de campanhas
- Templates de email
- Agendamento
- Métricas de performance

### **4. Integration Layer**
- ManyChat webhooks
- Listmonk sync
- EspoCRM integration
- Google Analytics tracking

## 📈 **Métricas e KPIs**

### **Performance Esperada**
- **Tempo de resposta**: <30 segundos
- **Taxa de qualificação**: 60% dos leads
- **Taxa de conversão**: 5-15% leads → vendas
- **Automatização**: 70% dos processos

### **Dashboard Executivo**
- Novos leads por canal
- Performance de campanhas
- ROI por fonte de mídia
- Métricas da equipe

## 🛡️ **Segurança**

- Row Level Security (RLS) no Supabase
- API Keys protegidas
- Webhook signatures
- Rate limiting
- Criptografia de dados sensíveis

## 🎨 **Screenshots**

### **Dashboard Principal**
- Métricas em tempo real
- Performance da equipe
- Leads por status
- Campanhas ativas

### **Gestão de Propriedades**
- Lista de imóveis
- Galeria de fotos
- Informações detalhadas
- Status e disponibilidade

### **Pipeline de Leads**
- Funil de vendas
- Atribuição automática
- Atividades do lead
- Scoring em tempo real

## 📞 **Suporte**

### **Documentação**
- Manual completo: `documentacao/manual_usuario_completo.md`
- Guia de instalação: `documentacao/instalacao_configuracao.md`
- FAQ: `documentacao/troubleshooting_faq.md`

### **Integrações**
- ManyChat: `integracoes/exemplos-configuracao.js`
- Listmonk: `integracoes/exemplos-configuracao.js`
- EspoCRM: `integracoes/exemplos-configuracao.js`
- Webhooks: `integracoes/webhooks-config.js`

## 🚀 **Roadmap**

### **Versão 1.0 (Atual)**
- ✅ Gestão de propriedades
- ✅ Pipeline de leads
- ✅ Campanhas de marketing
- ✅ Integrações básicas

### **Versão 1.1 (Próxima)**
- 📱 App mobile (React Native)
- 🤖 IA para scoring de leads
- 📊 Relatórios avançados
- 🔄 Sincronização com portais

### **Versão 1.2 (Futuro)**
- 🎥 Tour virtual 360°
- 📧 Automação de follow-up
- 📈 A/B testing de campanhas
- 🌍 Multi-idioma

## 🏆 **Diferencial Competitivo**

Esta plataforma coloca pequenas imobiliárias no mesmo patamar tecnológico das grandes empresas, mas com:
- **90% menos custo**
- **Maior agilidade**
- **Open source** (sem vendor lock-in)
- **Suporte completo** incluído

## 📄 **Licença**

Este projeto está sob licença MIT. Veja o arquivo LICENSE para detalhes.

## 🤝 **Contribuição**

Contribuições são bem-vindas! Por favor, veja o arquivo CONTRIBUTING.md para diretrizes.

---

**🏠 Plataforma desenvolvida por MiniMax Agent**  
**📧 contato: admin@imobiliaria.com**  
**🌐 Demo: https://axmohiczjbpv.space.minimax.io**