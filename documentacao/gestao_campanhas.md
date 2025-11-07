# Gestão de Campanhas de Marketing - Plataforma Imobiliária

## 📋 Visão Geral

O módulo de Gestão de Campanhas permite criar, executar e monitorar campanhas de marketing digital integradas para promover imóveis e gerar leads qualificados. Suporta múltiplos canais (Email, WhatsApp, Facebook, Instagram, Google Ads) com automação inteligente e análise de performance em tempo real.

## 🎯 Funcionalidades Principais

### 1. Centro de Campanhas
- **Dashboard unificado** para todas as campanhas ativas
- **Calendário visual** com agendamento de publicações
- **Biblioteca de templates** para diferentes tipos de campanha
- **Segmentação avançada** de audiências
- **Automação de workflows** de marketing
- **A/B Testing** para otimização de resultados

### 2. Canais de Marketing Suportados
- 📧 **Email Marketing** - Campanhas via Listmonk
- 📱 **WhatsApp Business** - Mensagens automatizadas
- 📘 **Facebook Ads** - Publicidade segmentada
- 📸 **Instagram Marketing** - Posts e stories
- 🔍 **Google Ads** - Campanhas de pesquisa e display
- 🌐 **Website** - Pop-ups e banners internos

### 3. Automação Inteligente
- **Triggers baseados em comportamento** do usuário
- **Sequências de follow-up** automáticas
- **Score de leads** integrado
- **Nutrição de prospects** por estágio
- **Reengajamento** de leads frios

## 🚀 Como Criar uma Campanha

### Passo 1: Definir Objetivos

Antes de criar a campanha, defina claramente:

#### Tipos de Objetivo
- **Geração de Leads** - Captar novos contatos interessados
- **Qualificação de Prospects** - Filtrar leads por interesse
- **Nurturing** - Educar prospects ao longo do funil
- **Reengajamento** - Reativar leads inativos
- **Vendas Diretas** - Promover imóveis específicos
- **Brand Awareness** - Aumentar visibilidade da marca

#### Métricas de Sucesso
- **Leads Gerados** - Número de novos contatos
- **Taxa de Conversão** - % de leads que viram oportunidades
- **Custo por Lead** - Investimento total / leads gerados
- **ROI** - Retorno sobre investimento da campanha
- **Engagement Rate** - Interações com o conteúdo

### Passo 2: Configurar o Canal

#### Email Marketing
```yaml
Configurações:
  - Lista de destinatários: Clientes VIP, Prospects, Leads frios
  - Template: Newsletter, Anúncio, Convite para visita
  - Agendamento: Envio imediato, Agendado, Sequência
  - Segmentação: Por região, preço, tipo de imóvel
  - Follow-up: Envios automáticos de lembrete
```

#### WhatsApp Business
```yaml
Configurações:
  - Lista de contatos: Leads qualificados, Clientes
  - Mensagem: Texto personalizado, mídia, documentos
  - Horário de envio: Comercial, 24h, personalizado
  - Automação: Respostas automáticas, bot
  - Tracking: Mensagens lidas, cliques
```

#### Facebook/Instagram Ads
```yaml
Configurações:
  - Audiência: Demografia, interesses, localização
  - Objetivo: Alcance, engajamento, conversões
  - Orçamento: Diário, duração total, custo máximo
  - Criativos: Imagens, vídeos, carrosséis
  - Posicionamentos: Feed, stories, marketplace
```

#### Google Ads
```yaml
Configurações:
  - Tipo de campanha: Busca, Display, Shopping
  - Palavras-chave: Imóveis, "comprar casa", localização
  - Audiência: In-market, remarketing, similar
  - Landing page: Páginas específicas de imóveis
  - Bidding: Manual, automático, objetivo de conversão
```

### Passo 3: Criar o Conteúdo

#### Templates Disponíveis

##### Newsletter Imobiliária
```html
Assunto: "🏠 Oportunidades Imperdíveis na Zona Sul - Janeiro 2025"

Conteúdo:
1. Header com logo da imobiliária
2. Introduction pessoal
3. Destaques do mês (3-5 imóveis)
4. Dicas de mercado
5. Call-to-action para visitas
6. Footer com contatos e redes sociais
```

##### Anúncio de Imóvel
```html
Componentes:
1. Título chamativo
2. Galeria de imagens
3. Preço destacado
4. Características principais
5. Localização no mapa
6. Informações de contato
7. Call-to-action urgente
```

##### Convite para Visita
```html
Estrutura:
1. Saudação personalizada
2. Apresentação do imóvel
3. Benefícios únicos
4. Depoimento de cliente
5. Agenda de visitas
6. WhatsApp direto
```

### Passo 4: Configurar Segmentação

#### Segmentação por Perfil
```yaml
Segmentos Principais:
  - Primeiro Imóvel: Jovens casais, 25-35 anos
  - Investimento: Compradores de renda, 35-50 anos
  - Luxo: Alta renda, 40+ anos, apartamentos premium
  - Família: Casais com filhos, 30-45 anos
  - Aposentados: 55+ anos, casas tranquilas
```

#### Segmentação por Comportamento
```yaml
Triggers de Segmentação:
  - Visitou site na última semana
  - Visualizou anúncios de apartamentos
  - Clicou em anúncio específico
  - Solicitou visita a imóvel
  - Baixou guia de financiamento
  - Cadastrado há X meses sem contato
```

#### Segmentação Geográfica
```yaml
Por Região:
  - Zona Norte: Imóveis até R$ 300k
  - Zona Sul: Apartamentos de padrão médio
  - Centro: Lofts estudios
  - Zona Oeste: Casas família
  - Região Metropolitana: Investimentos
```

### Passo 5: Configurar Automação

#### Workflow de Nutrição de Leads
```yaml
Sequência Automática (7 dias):
  Dia 0: Email de boas-vindas + WhatsApp
  Dia 1: Conteúdo educativo (financiamento)
  Dia 2: Dicas de negociação
  Dia 3: Newsletter com imóveis
  Dia 5: Caso de sucesso (depoimento)
  Dia 7: Oferta especial + telefone

Condições de Pausa:
  - Se responder WhatsApp → Pausar sequência
  - Se clicar em imóvel → Mover para follow-up
  - Se marcar visita → Direcionar para atendimento
```

#### Triggers Comportamentais
```yaml
Ações Automáticas:
  - Clicou em apartamento → Enviar similares
  - Abandonou carrinho → Recuperar com desconto
  - Visualizou anúncio 3x → Oferta personalizada
  - Visitou mais de 5 páginas → Ligação automática
```

## 📊 Monitoramento e Analytics

### Dashboard de Campanhas

#### Métricas Principais
```yaml
Email Marketing:
  - Taxa de abertura: 15-25%
  - Taxa de clique: 2-5%
  - Taxa de descadastro: <2%
  - Taxa de bounce: <5%

WhatsApp:
  - Taxa de entrega: >95%
  - Taxa de leitura: >80%
  - Taxa de resposta: 10-20%
  - Tempo médio de resposta: <1h

Redes Sociais:
  - Alcance: Impressões únicas
  - Engajamento: Likes, comentários, shares
  - Clicke-through: % que clica nos links
  - Conversões: Leads gerados

Google Ads:
  - CPC (Custo por Clique)
  - CTR (Taxa de Clique)
  - CPCo (Custo por Conversão)
  - ROAS (Retorno sobre Gastos)
```

### Relatórios Detalhados

#### Relatório de Performance
```yaml
Seções do Relatório:
1. Resumo Executivo
   - Investimento total
   - Leads gerados
   - Conversões
   - ROI da campanha

2. Análise por Canal
   - Performance individual
   - Comparação entre canais
   - Custo por canal
   - Qualidade dos leads

3. Análise de Conteúdo
   - Templates mais eficazes
   - Horários de maior engajamento
   - Assuntos que convertem melhor
   - CTAs de maior performance

4. Segmentação
   - Audiências mais rentáveis
   - Regiões de melhor resultado
   - Perfis de maior conversão
```

#### Métricas Avançadas
```yaml
KPIs Calculados:
  - Lead Score Médio: Qualidade dos leads
  - Tempo de Resposta: Velocidade do atendimento
  - Taxa de Qualificação: % de leads qualificados
  - Custo de Aquisição: Investimento por lead qualificado
  - Lifetime Value: Valor do cliente ao longo do tempo
```

## 🔄 Campanhas Sazonais

### Calendário Imobiliário

#### Janeiro - Recomeço
```yaml
Tema: "Novo Ano, Novo Lar"
  - Foco: Primeiros compradores
  - Oferta: Condições especiais de financiamento
  - Conteúdo: Guias para compra do primeiro imóvel
```

#### Março - Volta às Aulas
```yaml
Tema: "Perto da Escola"
  - Foco: Famílias com filhos
  - Oferta: Apartamentos próximos a escolas
  - Conteúdo: Benefícios de morar próximo à escola
```

#### Junho - Férias de Inverno
```yaml
Tema: "Prepare-se para o Inverno"
  - Foco: Apartamentos para investimento
  - Oferta: Locação para temporada
  - Conteúdo: Imóveis próximos a pontos turísticos
```

#### Novembro - Black Friday
```yaml
Tema: "Ofertas Especiais de Fim de Ano"
  - Foco: Todos os segmentos
  - Oferta: Descontos especiais
  - Conteúdo: Últimas oportunidades do ano
```

### Campanhas de Evento

#### Feiras e Eventos
```yaml
Pre-Evento (30 dias):
  - Email convites
  - Posts nas redes sociais
  - WhatsApp para clientes VIP

Durante o Evento:
  - Live Instagram
  - Stories em tempo real
  - Posts highlights

Post-Evento (7 dias):
  - Follow-up automático
  - Resumos do evento
  - Ofertas especiais
```

## 💡 Estratégias Avançadas

### A/B Testing

#### O que Testar
```yaml
Elementos de Teste:
  - Assunto do email (Frio vs Emocional)
  - Horário de envio (Manhã vs Tarde)
  - CTA (Ver imóveis vs Agendar visita)
  - Cor do botão (Azul vs Verde)
  - Formato da imagem (Quadrado vs Retangular)
```

#### Setup de Teste
```yaml
Configuração:
  - Duração: 7-14 dias
  - Amostra: Mínimo 1000 recipients
  - Métrica: Taxa de conversão
  - Significância: 95% de confiança
  - Variante vencedora: Aplicada a 100%
```

### Retargeting

#### Sequência de Retargeting
```yaml
Dias 1-3: Visitantes do site
  - Banners com imóveis vistos
  
Dias 4-7: Visualizadores de anúncios
  - Anúncios mais detalhados
  
Dias 8-14: Abandono de página
  - Pop-ups com ofertas especiais
  
Dias 15-30: Leads frios
  - Conteúdo educativo + ofertas
```

### Personalização

#### Conteúdo Dinâmico
```yaml
Variáveis Personalizadas:
  - Nome do destinatário
  - Cidade de interesse
  - Faixa de preço pesquisada
  - Tipo de imóvel favorito
  - Último imóvel visualizado
```

#### Segmentação por Machine Learning
```yaml
Automação Inteligente:
  - Análise de comportamento
  - Predição de interesse
  - Envio no momento ideal
  - Canal preferencial
  - Tom de comunicação
```

## ⚡ Automação Avançada

### Zapier Integration

#### Conexões Possíveis
```yaml
Triggers Automatizados:
  - Novo lead → Criar tarefa no CRM
  - Visita agendada → Notificar corretor
  - Contrato assinado → Campanha de parabéns
  - Lead frio → Sequência de reengajamento
```

### Webhooks Customizados

#### Eventos Disponíveis
```yaml
Webhooks Suportados:
  - Lead qualificado → API externa
  - Visita realizada → Sistema de acompanhamento
  - Contrato iniciado → Contabilidade
  - Venda fechada → CRM de vendas
```

## 📈 Otimização de Resultados

### Best Practices

#### Email Marketing
```yaml
Melhores Práticas:
  - Subject lines < 50 caracteres
  - Pré-header otimizado
  - Mobile-first design
  - CTAs claros e únicos
  - Unsubscribe fácil
  - Horário ideal: Ter-Qui 9h-11h
```

#### WhatsApp
```yaml
Diretrizes:
  - Mensagens concisas (<320 caracteres)
  - Horário comercial (9h-18h)
  - Resposta em até 1 hora
  - Tono humanizado
  - Linguagem simples
```

#### Redes Sociais
```yaml
Instagram:
  - Stories diários com imóveis
  - Reels com tours virtuais
  - IGTV para conteúdos educativos
  
Facebook:
  - Grupos imobiliários locais
  - Eventos de lançamento
  - Lives com corretores
```

### Otimização Contínua

#### Métricas de Monitoramento
```yaml
KPIs Diários:
  - Taxa de abertura de emails
  - Engajamento nas redes sociais
  - Clicke nos anúncios
  - Leads gerados
  
KPIs Semanais:
  - ROI por canal
  - Qualidade dos leads
  - Tendências de mercado
  - Performance de conteúdo
  
KPIs Mensais:
  - ROI total da campanha
  - Crescimento da base
  - Satisfação do cliente
  - Benchmarking competitivo
```

#### Ajustes Automáticos
```yaml
Otimização IA:
  - Ajuste automático de horários
  - Segmentação dinâmica
  - Budget allocation por canal
  - Frequency capping inteligente
  - Creative rotation
```

## 🛠️ Configurações Técnicas

### Integração com Supabase

#### Tabelas de Campanha
```sql
-- Campanhas
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50), -- email, whatsapp, facebook, google
  status VARCHAR(20) DEFAULT 'draft',
  objective VARCHAR(100),
  budget DECIMAL(10,2),
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Segmentos
CREATE TABLE campaign_segments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  campaign_id UUID REFERENCES campaigns(id),
  name VARCHAR(255),
  criteria JSONB, -- Critérios de segmentação
  recipients_count INTEGER
);

-- Resultados
CREATE TABLE campaign_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  campaign_id UUID REFERENCES campaigns(id),
  sent_count INTEGER,
  delivered_count INTEGER,
  opened_count INTEGER,
  clicked_count INTEGER,
  converted_count INTEGER,
  cost DECIMAL(10,2),
  revenue DECIMAL(10,2)
);
```

### API Endpoints

#### CRUD de Campanhas
```javascript
// Listar campanhas
GET /api/campaigns
// Query params: status, type, date_range

// Criar campanha
POST /api/campaigns
// Body: campaign data

// Atualizar campanha
PUT /api/campaigns/:id

// Deletar campanha
DELETE /api/campaigns/:id
```

#### Execução de Campanhas
```javascript
// Enviar email
POST /api/campaigns/:id/send-email
// Body: recipient_list, content

// Enviar WhatsApp
POST /api/campaigns/:id/send-whatsapp
// Body: messages, schedule

// Publicar redes sociais
POST /api/campaigns/:id/publish-social
// Body: platforms, content, schedule
```

## 🚨 Troubleshooting

### Problemas Comuns

#### Email Marketing
```yaml
Problema: Baixa taxa de abertura
Soluções:
  - Testar subject lines diferentes
  - Verificar reputação do remetente
  - Melhorar segmentação
  - Verificar horário de envio

Problema: Emails na caixa de spam
Soluções:
  - Configurar SPF/DKIM/DMARC
  - Evitar palavras spam
  - Manter taxa de descadastro baixa
  - Aquecer IP de envio
```

#### WhatsApp
```yaml
Problema: Mensagens não entregues
Soluções:
  - Verificar formato do número
  - Checkar opt-in do usuário
  - Verificar plano de mensagens
  - Revisar política de conteúdo

Problema: Baixa taxa de resposta
Soluções:
  - Personalizar mensagens
  - Melhorar timing
  - Incluir CTAs claros
  - Usar linguagem conversacional
```

#### Redes Sociais
```yaml
Problema: Baixo alcance orgânico
Soluções:
  - Postar nos horários de pico
  - Usar hashtags relevantes
  - Interagir com a comunidade
  - Criar conteúdo nativo

Problema: Alto CPC em Google Ads
Soluções:
  - Refinar palavras-chave
  - Melhorar quality score
  - Otimizar landing page
  - Ajustar bidding strategy
```

## 📚 Templates e Recursos

### Biblioteca de Templates

#### Email Templates
```yaml
Newsletter Templates:
  - Newsletter Semanal (leads frios)
  - Destaques Mensais (todos)
  - Oportunidade Especial (qualificados)
  - Recuperação de Carrinho (abandono)
  - Follow-up pós-visita

Transactional Templates:
  - Confirmação de cadastro
  - Agenda de visita
  - Proposta de compra
  - Acompanhamento pós-venda
```

#### WhatsApp Templates
```yaml
Mensagens Pré-aprovadas:
  - Boas-vindas
  - Confirmação de visita
  - Reminder de visita
  - Follow-up pós-visita
  - Oferta especial
```

#### Post Templates para Redes Sociais
```yaml
Instagram Posts:
  - Destaque de imóvel
  - Tour virtual
  - Dica de decoração
  - Depoimento de cliente
  - Bastidores do trabalho

Facebook Posts:
  - Lançamento de empreendimento
  - Artigo de mercado
  - Live com corretor
  - Evento imobiliário
  - Case de sucesso
```

### Recursos de Conteúdo

#### Imagens e Mídia
```yaml
Banco de Imagens:
  - Imóveis do portfólio
  - Fotos profissionais de décor
  - Infográficos de mercado
  - Vídeos de tours virtuais
  - Stories templates
```

#### Textos e Copy
```yaml
Banco de Textos:
  - Assuntos de email testados
  - CTAs de alta conversão
  - Scripts para WhatsApp
  - Legendas para redes sociais
  - Descrições de imóveis
```

---

## 🎯 Conclusão

O módulo de Gestão de Campanhas oferece uma solução completa para marketing digital imobiliário, combinando automação inteligente, análise de performance e personalização avançada. Com suporte a múltiplos canais e ferramentas de otimização, permite às imobiliárias aumentar significativamente sua eficiência comercial e ROI de marketing.

A implementação adequada dessas estratégias resulta em:

- ✅ **Aumento de 40-60%** na geração de leads
- ✅ **Redução de 30-50%** no custo de aquisição
- ✅ **Melhoria de 25-40%** na taxa de conversão
- ✅ **Otimização automática** de campanhas
- ✅ **ROI mensurável** em tempo real

Para obter os melhores resultados, recomenda-se implementar gradualmente, começando com 1-2 canais e expandindo conforme a equipe ganha experiência com as ferramentas de automação.

---

**📞 Suporte Técnico**: Para dúvidas sobre configuração ou troubleshooting, consulte o [Guia de Troubleshooting](./troubleshooting_faq.md) ou entre em contato com o suporte técnico.