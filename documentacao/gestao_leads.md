# Gestão de Leads 👥

## Índice
1. [Introdução à Gestão de Leads](#introdução-à-gestão-de-leads)
2. [Pipeline de Vendas](#pipeline-de-vendas)
3. [Captura de Leads](#captura-de-leads)
4. [Cadastro Manual](#cadastro-manual)
5. [Qualificação e Scoring](#qualificação-e-scoring)
6. [Atividades e Follow-up](#atividades-e-follow-up)
7. [Gestão por Corretor](#gestão-por-corretor)
8. [Relatórios e Analytics](#relatórios-e-analytics)
9. [Automação](#automação)
10. [Melhores Práticas](#melhores-práticas)

---

## Introdução à Gestão de Leads

A **Gestão de Leads** é o processo de captação, qualificação e conversão de prospects em clientes. Na plataforma imobiliária, esta funcionalidade centraliza todas as oportunidades de negócio.

### O que é um Lead?

#### Definição
```
Lead = Pessoa interessada em comprar/alugar um imóvel

Características:
• Tem interesse real em imóvel
• Forneceu dados de contato
• Está na fase de pesquisa/decisão
• Potencial para se tornar cliente
```

#### Tipos de Lead

##### Por Origem
- 🌐 **Website**: Formulários do site
- 💬 **WhatsApp**: Conversas via chatbot
- 📘 **Facebook**: Mensagens e comentários
- 📷 **Instagram**: DMs e stories
- 🏢 **Portais**: Contatos de ZAP, Viva Real
- 👥 **Referência**: Indicação de clientes
- 🏠 **Imobiliária**: Outros canais

##### Por Qualidade
```
⭐ Score 81-100: Lead Prioritário
   • Formulário completo
   • Orçamento definido
   • Urgência alta
   
🔥 Score 61-80: Lead Quente  
   • Dados de contato válidos
   • Interesse específico
   • Timeline definida

⚡ Score 31-60: Lead Morno
   • Contato parcial
   • Interesse genérico
   • Sem urgência

❄️ Score 0-30: Lead Frio
   • Informações limitadas
   • Baixo interesse
   • Futuro distante
```

##### Por Estágio
```
📋 NOVO: Acabou de chegar
📞 CONTATADO: Primeiro contato feito
✅ QUALIFICADO: Atende critérios mínimos
📅 VISITA AGENDADA: Visita marcada
💰 PROPOSTA: Proposta apresentada
🤝 NEGOCIAÇÃO: Em discussão final
✅ GANHO: Cliente fechado
❌ PERDIDO: Não concretizou negócio
```

### Importância da Gestão de Leads

#### Estatísticas do Mercado
- **98%** dos leads não compram na primeira visita
- **79%** dos leads precisam de 5-12 contatos
- **48%** dos vendedores nunca fazem follow-up
- **Resposta em <5min**: **21x** mais conversão

#### Impacto da Gestão Eficaz
- ✅ **Aumento** de 20-30% na conversão
- ✅ **Redução** do ciclo de vendas
- ✅ **Melhoria** na experiência do cliente
- ✅ **Otimização** de tempo da equipe
- ✅ **Previsibilidade** de receita

---

## Pipeline de Vendas

### Funil Completo

O **Pipeline** representa visualmente a jornada do lead desde o interesse até a compra:

```
📋 NOVO (100%)
   ↓ (60%)
📞 CONTATADO (60%)
   ↓ (67%)
✅ QUALIFICADO (40%)
   ↓ (50%)
📅 VISITA AGENDADA (20%)
   ↓ (75%)
💰 PROPOSTA (15%)
   ↓ (67%)
🤝 NEGOCIAÇÃO (10%)
   ↓ (70%)
✅ GANHO (7%)
```

### Visualização Kanban

#### Layout do Pipeline
```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│    NOVO     │ CONTATADO   │ QUALIFICADO │ VISITA AG.  │
├─────────────┼─────────────┼─────────────┼─────────────┤
│ 👤 João S.  │ 👤 Maria A. │ 👤 Pedro C. │ 👤 Ana L.   │
│ Score: 75   │ Score: 60   │ Score: 85   │ Score: 90   │
│ Source: Web │ Source: WA  │ Source: FB  │ Source: Ref │
│            │ 👤 Carlos R. │ 👤 Lucia M. │            │
│            │ Score: 45   │ Score: 70   │            │
├─────────────┼─────────────┼─────────────┼─────────────┤
│   12 leads  │   8 leads   │   5 leads   │   3 leads   │
└─────────────┴─────────────┴─────────────┴─────────────┘

┌─────────────┬─────────────┬─────────────┐
│   PROPOSTA  │  NEGOCIAÇÃO │   GANHO     │
├─────────────┼─────────────┼─────────────┤
│ 👤 Roberto  │ 👤 Fernanda │ 👤 Família  │
│ Score: 88   │ Score: 92   │ Score: 95   │
│ Value: 450k │ Value: 380k │ Value: 520k │
├─────────────┼─────────────┼─────────────┤
│   2 leads   │   1 lead    │   1 lead    │
└─────────────┴─────────────┴─────────────┘
```

#### Cards de Lead

##### Informações Visíveis
- **👤 Nome** do lead
- **⭐ Score** de qualidade (0-100)
- **🏷️ Origem** (Website, WhatsApp, etc.)
- **💰 Orçamento** (se informado)
- **🏠 Interesse** (tipo de imóvel)
- **📅 Quando** foi cadastrado
- **👨‍💼 Responsável** (corretor)

##### Cores por Score
- 💎 **81-100**: Azul (prioridade máxima)
- 🟢 **61-80**: Verde (alta qualidade)
- 🟡 **31-60**: Amarelo (atenção)
- 🔴 **0-30**: Vermelho (baixa prioridade)

#### Funcionalidades do Pipeline

##### Drag & Drop
1. **Arraste** o card do lead
2. **Solte** na coluna desejada
3. **Sistema atualiza** automaticamente
4. **Histórico registra** a mudança

##### Ações Rápidas
- **👁️ Visualizar**: Ver detalhes completos
- **📞 Ligar**: Registrar atividade de ligação
- **💬 WhatsApp**: Enviar mensagem rápida
- **📧 Email**: Enviar email
- **📝 Editar**: Atualizar informações
- **🗑️ Arquivar**: Remover do pipeline

##### Filtros
- **Por responsável**: Apenas seus leads
- **Por origem**: Website, WhatsApp, etc.
- **Por score**: Faixa de qualidade
- **Por data**: Período específico

### Configuração do Pipeline

#### Por Perfil de Usuário

##### Corretor
```
Acesso: Apenas leads próprios
Funcionalidades:
• Mover leads no pipeline
• Registrar atividades
• Agendar visitas
• Fazer propostas

Limitações:
• Não pode ver leads de outros
• Não pode modificar pipeline
• Não tem acesso a configurações
```

##### Gerente
```
Acesso: Todos os leads da equipe
Funcionalidades:
• Reatribuir leads
• Ver performance da equipe
• Configurar automações
• Gerar relatórios

Responsabilidades:
• Distribuir leads
• Coaching de equipe
• Otimizar processo
• Definir SLAs
```

##### Admin
```
Acesso: Sistema completo
Funcionalidades:
• Configurar pipeline
• Customizar campos
• Gerenciar usuários
• Integrações

Controle total:
• Modificar estágios
• Criar automações
• Backup de dados
• Configurações avançadas
```

#### Customização de Estágios

##### Estágios Padrão
```
1. Novo
   • Critério: Lead recém-capturado
   • SLA: Contato em 5 minutos
   
2. Contatado  
   • Critério: Primeiro contato realizado
   • SLA: Qualificação em 24 horas
   
3. Qualificado
   • Critério: Score > 60 + orçamento
   • SLA: Agendar visita em 48h
   
4. Visita Agendada
   • Critério: Data/hora confirmada
   • SLA: Follow-up em 24h pós-visita
   
5. Proposta
   • Critério: Proposta apresentada
   • SLA: Resposta em 48h
   
6. Negociação
   • Critério: Contraproposta ou ajustes
   • SLA: Fechamento em 7 dias
```

##### Estágios Customizados
```
Por Tipo de Negócio:
• Locação (comercial)
• Venda (residencial)
• Temporada
• Investimento

Por Origem:
• Leads de Facebook Ads
• Leads de Google Ads
• Leads orgânicos
• Indicações

Por Valor:
• Alto padrão (>R$ 1M)
• Médio padrão (R$ 300k-1M)
• Popular (até R$ 300k)
```

---

## Captura de Leads

### Métodos de Captação

#### 1. Website (Formulários)

##### Formulário de Contato
```html
<!-- Exemplo de implementação -->
<form action="/api/leads" method="POST">
    <input type="text" name="name" placeholder="Nome completo" required>
    <input type="email" name="email" placeholder="Email" required>
    <input type="tel" name="phone" placeholder="WhatsApp" required>
    <select name="interest">
        <option value="apartamento">Apartamento</option>
        <option value="casa">Casa</option>
    </select>
    <input type="text" name="budget" placeholder="Orçamento (R$)">
    <textarea name="message" placeholder="Mensagem"></textarea>
    <button type="submit">Receber novidades</button>
</form>
```

##### Landing Pages
- **Lançamento**: Novo empreendimento
- **Ofertas**: Promoções especiais
- **Conteúdo**: Guias e e-books
- **Eventos**: Lançamentos, visitas

#### 2. WhatsApp (ManyChat)

##### Fluxo de Captura
```
1. Cliente: "Olá, quero ver imóveis"
2. Bot: "Olá! Vou te ajudar a encontrar o imóvel ideal. 
         Qual tipo de imóvel você procura?"
3. Cliente: "Apartamento 3 quartos"
4. Bot: "Perfeito! Qual seu orçamento?"
5. Cliente: "Até 500 mil"
6. Bot: "Ótimo! Para eu te apresentar as melhores opções,
         preciso de alguns dados..."
7. [Coleta nome, email, telefone]
8. Bot: "Obrigado! Vou enviar as opções por WhatsApp 
         e um corretor entrará em contato em breve!"
9. [Lead criado automaticamente no sistema]
```

##### Configuração do Bot
```
Palavras-chave:
• "olá", "oi", "oi"
• "imóvel", "apartamento", "casa"
• "quero comprar", "quero alugar"

Perguntas de qualificação:
• Tipo de imóvel preferido
• Orçamento disponível
• Localização desejada
• Número de quartos
• Urgência da compra

Dados coletados:
• Nome completo
• WhatsApp (obrigatório)
• Email
• Orçamento
• Localização
• Urgência
```

#### 3. Redes Sociais

##### Facebook/Instagram
```
Métodos:
• Formulário de lead ads
• Messenger bot
• Comentários em posts
• DMs diretos

Configuração:
• Integração com Facebook Business
• Webhook configurado
• Automação de resposta
• Captura de dados
```

##### LinkedIn
```
Para imóveis comerciais:
• Formulário no perfil da empresa
• Mensagens diretas
• Posts com call-to-action
• Artigos com formulário
```

#### 4. Portais Imobiliários

##### ZAP Imóveis
```
Dados capturados:
• Nome do contato
• Telefone
• Email
• Mensagem
• Imóvel de interesse

Automação:
• Webhook configurado
• Captura em tempo real
• Atribuição automática
• Notificação ao corretor
```

##### Viva Real
```
Funcionalidades similares:
• Formulários de contato
• Chat com corretor
• Agendamento de visitas
• Solicitação de retorno

Sincronização:
• API integrada
• Atualização automática
• Histórico completo
```

### Webhook de Captura

#### Configuração do Webhook
```javascript
// Endpoint: /api/webhook/leads
// Método: POST
// Formato: JSON

{
    "name": "João Silva",
    "email": "joao@email.com", 
    "phone": "11999999999",
    "source": "website",
    "message": "Interessado em apartamento de 3 quartos no centro",
    "budget_min": 400000,
    "budget_max": 500000,
    "interest": "apartamento",
    "location": "centro",
    "urgency": "alta",
    "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Processamento Automático
```
1. Recebimento do webhook
2. Validação dos dados
3. Verificação de duplicatas
4. Qualificação automática
5. Atribuição ao corretor
6. Notificação da equipe
7. Criação de tarefa de follow-up
```

---

## Cadastro Manual

### Quando Cadastrar Manualmente

#### Situações Comuns
- **Ligação telefônica** para o escritório
- **Indicação** de cliente existente
- **Visita presencial** sem agendamento
- **Evento/Feira** imobiliária
- **Parceria** com outra imobiliária
- **Importação** de planilha externa

### Formulário de Cadastro

#### Etapa 1: Informações Básicas ⭐ (Obrigatório)

##### Dados Essenciais
```
Nome Completo * ⭐
Exemplo: "Maria Silva Santos"

Email (opcional)
Exemplo: "maria@email.com"
→ Para comunicações formais

WhatsApp/Telefone * ⭐
Exemplo: "(11) 99999-8888"
→ Formato: (11) 99999-9999

Telefone Alternativo (opcional)
Exemplo: "(11) 3333-4444"
→ Contato secundário
```

##### Origem do Lead
```
Origem * ⭐ (selecione)
├── 🌐 Website
├── 💬 WhatsApp
├── 📘 Facebook
├── 📷 Instagram
├── 🏢 Portal (ZAP, Viva Real)
├── 👥 Referência
├── 📞 Telefone
├── 🏠 Corretor Parceiro
└── 📢 Evento/Feira

Observações da Origem (opcional)
Exemplo: "Vindo de post no Instagram sobre apartamentos no Centro"
```

#### Etapa 2: Qualificação

##### Orçamento
```
Orçamento Mínimo (R$) (opcional)
Exemplo: "300000"
→ Apenas números, sem pontuação

Orçamento Máximo (R$) (opcional)  
Exemplo: "500000"
→ Usar 0 para "sem limite"

Flexibilidade de Preço
├── Rígido (aceita apenas o valor)
├── Flexível (aceita até 10% a mais)
└── Muito flexível (negociável)
```

##### Interesse Específico
```
Tipo de Imóvel (selecione)
├── 🏢 Apartamento
├── 🏠 Casa
├── 🏞️ Sobrado
├── 🏬 Loja
├── 🏭 Galpão
└── 🏞️ Terreno

Quartos Preferidos (opcional)
├── 1 quarto
├── 2 quartos  
├── 3 quartos
├── 4+ quartos
└── Indiferente

Localização Desejada (opcional)
Exemplo: "Centro, Vila Madalena, Pinheiros"

Características Importantes (opcional)
✅ Varanda
✅ Vaga de garagem
✅ Área gourmet
✅ Portaria 24h
✅ Piscina
```

##### Timeline
```
Urgência da Compra
├── Muito urgente (até 30 dias)
├── Urgente (30-90 dias)
├── Moderada (3-6 meses)
├── Futura (6-12 meses)
└── Apenas pesquisando

Fator Motivador
├── Casamento
├── Nascimento de filho
├── Trabalho
├── Investimento
├── Mudança de cidade
└── Outros
```

#### Etapa 3: Atribuição e Status

##### Responsável
```
Corretor Responsável * ⭐ (selecione)
├── João Silva (especialista Centro)
├── Ana Santos (especialista Zona Sul)
├── Pedro Costa (especialista Residencial)
└── Lucia Lima (especialista Comercial)

Forma de Atribuição
├── Manual (escolha direta)
├── Round-robin (distribuição automática)
├── Por expertise (melhor especialista)
└── Por carga (menor volume)
```

##### Status Inicial
```
Status * ⭐ (selecione)
├── novo: Acabou de chegar
├── contatado: Primeiro contato realizado
├── qualificado: Atende critérios mínimos
└── visita_agendada: Visita já marcada

Score Inicial (calculado automaticamente)
0-100 baseado nas informações preenchidas
```

##### Observações
```
Observações Internas (opcional)
Exemplo: "Cliente muito exigente, prefere apartamentos novos.
         Já visitou 3 imóveis antes. Orçamento é real."

Observações para Cliente (opcional)
Exemplo: "Cliente VIP - oferecer atendimento premium"
→ Visível apenas para staff

Próximos Passos (opcional)
Exemplo: "Ligar amanhã às 14h para agendar visita"
```

### Validações Automáticas

#### Campos Obrigatórios
- ✅ **Nome**: Mínimo 3 caracteres
- ✅ **Telefone**: Formato brasileiro válido
- ✅ **Origem**: Deve estar na lista
- ✅ **Responsável**: Selecionar corretor
- ✅ **Status**: Status inicial

#### Validações de Qualidade
- **Email válido**: Formato correto
- **Telefone único**: Não duplicado
- **Orçamento coerente**: Mín < Máx
- **Score calculado**: Baseado nos dados

---

## Qualificação e Scoring

### Sistema de Score (0-100)

O **Score** é uma pontuação automática que indica a qualidade e urgência do lead. Quanto maior o score, maior a probabilidade de conversão.

#### Critérios de Pontuação

##### 📧 Dados de Contato (35 pontos)
```
Email Válido: +15 pontos
Formato: nome@dominio.com

Telefone Completo: +15 pontos  
Formato: (11) 99999-9999

Email + Telefone: +5 pontos (bonus)
Ambos fornecidos corretamente

WhatsApp Verificado: +5 pontos
Número confirmado como WhatsApp
```

##### 💰 Orçamento Definido (25 pontos)
```
Orçamento Mínimo Informado: +10 pontos
Valor mínimo especificado

Orçamento Máximo Informado: +10 pontos  
Valor máximo especificado

Flexibilidade Compatível: +5 pontos
Flexibilidade alinha com imóvel disponível
```

##### 🎯 Interesse Específico (20 pontos)
```
Tipo de Imóvel Definido: +10 pontos
Cliente sabe o que quer

Localização Específica: +5 pontos
Bairro ou região definida

Características Definidas: +5 pontos
Requisitos claros (quartos, vagas, etc.)
```

##### ⏰ Urgência (15 pontos)
```
Urgência Alta (até 30 dias): +15 pontos
Compra imediata

Urgência Média (30-90 dias): +10 pontos
Prazo definido

Urgência Baixa (3+ meses): +5 pontos
Futuro distante

Apenas pesquisando: +0 pontos
Sem prazo definido
```

##### 🏠 Imóvel de Interesse (5 pontos)
```
Imóvel Específico Identificado: +5 pontos
Tem interesse em imóvel específico

Tipo Geral de Interesse: +3 pontos
Apartamento, casa, etc.

Interesse Genérico: +0 pontos
"Só estou vendo"
```

### Classificação por Score

#### 💎 Score 81-100: Lead Prioritário
```
Cor: Azul
Ação: Contato imediato (< 5 minutos)
Responsável: Corretor senior
SLA: Resposta em 5 minutos
Follow-up: 24h, 48h, 72h

Características:
• Orçamento definido
• Urgência alta
• Dados completos
• Interesse específico
```

#### 🔥 Score 61-80: Lead Quente
```
Cor: Verde
Ação: Contato rápido (< 30 minutos)
Responsável: Corretor disponível
SLA: Resposta em 30 minutos
Follow-up: 48h, 7 dias, 14 dias

Características:
• Dados de contato válidos
• Orçamento estimado
• Timeline definida
• Interesse específico
```

#### ⚡ Score 31-60: Lead Morno
```
Cor: Amarelo
Ação: Contato no mesmo dia (< 24 horas)
Responsável: Qualquer corretor
SLA: Resposta em 24 horas
Follow-up: 3 dias, 1 semana, 2 semanas

Características:
• Contato parcial
• Interesse genérico
• Sem urgência específica
• Dados limitados
```

#### ❄️ Score 0-30: Lead Frio
```
Cor: Vermelho
Ação: Contato eventual (< 72 horas)
Responsável: Corretor junior
SLA: Resposta em 72 horas
Follow-up: 1 semana, 1 mês, 3 meses

Características:
• Informações limitadas
• Baixo interesse aparente
• Futuro distante
• Dados incompletos
```

### Qualificação Automática

#### Regras Automáticas
```
IF orçamento_min >= 500000 AND urgencia IN ('alta', 'media')
THEN score = score + 20

IF origem = 'referencia' AND score > 50
THEN score = 90

IF tipo_imovel = 'comercial' AND responsavel = 'especialista_comercial'
THEN score = score + 15

IF visitou_portal = TRUE AND last_activity < 7_days
THEN score = score + 10
```

#### Regras de Desqualificação
```
IF email = 'test@test.com' OR email = 'exemplo@email.com'
THEN score = 0 (spam)

IF telefone = '(11) 00000-0000' OR telefone = '11111111111'
THEN score = 0 (fake)

IF nome = 'teste' OR nome = 'exemplo'
THEN score = 0 (fake)
```

### Ajustes Manuais

#### Corretores podem:
- ✅ **Aumentar** score em até 20 pontos
- ✅ **Diminuir** score em até 10 pontos
- ✅ **Adicionar** observações sobre qualidade
- ✅ **Marcar** como spam/qualificado
- ✅ **Reclassificar** origem

#### Regra de Negócio
```
Escore máximo manual: 100
Escore mínimo manual: 10
Mudanças registradas em auditoria
Justificativa obrigatória para score > 90
```

---

## Atividades e Follow-up

### Tipos de Atividade

#### 💬 Comunicação Direta

##### Ligação Telefônica
```
Dados Registrados:
• Data e hora
• Duração da ligação
• Resultado da conversa
• Próximo passo combinado
• Próxima ação (follow-up)

Formato de Registro:
"Ligação para Maria Silva
Duração: 8 minutos
Resultado: Agendada visita para sábado às 15h
Próxima ação: Enviar fotos do apartamento por WhatsApp
Próximo contato: Sexta-feira às 14h para confirmar visita"
```

##### WhatsApp
```
Dados Registrados:
• Mensagem enviada
• Resposta recebida (se houver)
• Arquivos enviados (fotos, documentos)
• Status (entregue, lido)

Automação:
• Resposta automática se não respondida em 2h
• Lembretes de follow-up
• Template de resposta
```

##### Email
```
Dados Registrados:
• Assunto do email
• Conteúdo enviado
• Status (enviado, entregue, lido)
• Anexo enviado

Templates Disponíveis:
• Boas-vindas
• Apresentação de imóveis
• Agendamento de visita
• Follow-up pós-visita
• Proposta formal
```

#### 📅 Agendamentos

##### Visita Presencial
```
Dados Registrados:
• Data e horário
• Endereço do imóvel
• Responsável pela visita
• Tipo de visita (primeira, revisita)

Confirmação:
• SMS de confirmação 2h antes
• WhatsApp com endereço
• Email com detalhes

No-show:
• Sistema registra falta
• Próximo contato automático
• Oportunidade de reagendar
```

##### Reunião Virtual
```
Plataformas:
• Zoom
• Google Meet
• Microsoft Teams
• WhatsApp Video

Dados Registrados:
• Plataforma utilizada
• Link da reunião
• Participantes
• Duração
• Resultado
```

##### Ligação de Follow-up
```
Agendamento:
• Manual pelo corretor
• Automático via sistema
• Por segmento de leads

Lembretes:
• 15 minutos antes
• Horário exato
• 2h após se não atendido
```

### Histórico de Atividades

#### Timeline do Lead
```
┌─────────────────────────────────────────────────────────┐
│ 📅 15/01/2025 10:30                                    │
│ 👤 João Silva criou lead                               │
│ Score: 75 (Alta qualidade)                             │
├─────────────────────────────────────────────────────────┤
│ 📞 15/01/2025 10:35                                    │
│ 👨‍💼 João Silva ligou                                   │
│ Resultado: Agendada visita para sábado às 15h          │
│ Próximo: Sexta-feira às 14h para confirmar             │
├─────────────────────────────────────────────────────────┤
│ 📧 15/01/2025 11:00                                    │
│ 👨‍💼 João Silva enviou email                            │
│ Assunto: "Apartamentos no Centro - Lista personalizada"│
├─────────────────────────────────────────────────────────┤
│ 📅 19/01/2025 15:00                                    │
│ 🏠 Visita realizada                                     │
│ Resultado: Cliente gostou, querem ver mais 2 opções    │
│ Próximo: Agendar visitas para outros imóveis           │
└─────────────────────────────────────────────────────────┘
```

#### Filtros de Histórico
- **Por data**: Período específico
- **Por tipo**: Ligação, email, visita, etc.
- **Por usuário**: Quem executou
- **Por resultado**: Sucesso, sem sucesso
- **Por próximas ações**: Pendentes, realizadas

### Automação de Follow-up

#### Fluxos Automatizados

##### Follow-up Pós-Primeiro Contato
```
Se lead.status = 'contatado' E
   last_activity > 2_days

ENTÃO enviar:
• Email com imóveis selecionados
• WhatsApp com mensagens personalizadas
• Tarefa para corretor: Ligar em 24h

Seguimento:
• Dia 1: Email automático
• Dia 2: WhatsApp automático  
• Dia 3: Tarefa para corretor
• Dia 7: Ligação obrigatória
```

##### Follow-up Pós-Visita
```
Se last_activity.type = 'visita' E
   days_since_visit >= 1

ENTÃO enviar:
• WhatsApp agradecendo visita
• Email com feedback da visita
• Pesquisa de satisfação

Seguimento:
• Dia 1: Agradecimento + pesquisa
• Dia 3: Proposta formal (se interesse)
• Dia 7: Follow-up de negociação
• Dia 14: Última tentativa
```

##### Follow-up para Leads Frios
```
Se lead.score < 50 AND
   days_since_last_activity > 30

ENTÃO incluir em campanha:
• Email com novidades do mercado
• WhatsApp com novos imóveis
• Conteúdo educativo sobre compra

Frequência:
• Mensal: Conteúdo educativo
• Bimestral: Novos imóveis
• Trimestral: Ofertas especiais
```

#### Personalização por Segmento

##### Leads Premium (Score 81-100)
```
Automação Premium:
• Resposta < 5 minutos
• Corretor senior dedicado
• Atendimento personalizado
• Follow-up diário

Comunicação:
• WhatsApp 2x por dia
• Email diário com opções
• Ligação a cada 2 dias
• Visita express (< 24h)
```

##### Leads Intermediários (Score 61-80)
```
Automação Padrão:
• Resposta < 30 minutos
• Corretor disponível
• Atendimento padrão
• Follow-up a cada 2 dias

Comunicação:
• WhatsApp 1x por dia
• Email 3x por semana
• Ligação 2x por semana
• Visita em 48h
```

##### Leads Básicos (Score 0-60)
```
Automação Básica:
• Resposta < 24 horas
• Qualquer corretor
• Atendimento padrão
• Follow-up semanal

Comunicação:
• WhatsApp 2x por semana
• Email semanal
• Ligação semanal
• Visita em 1 semana
```

### Templates de Comunicação

#### Templates de WhatsApp

##### Boas-vindas
```
Olá {nome}! 👋

Sou {corretor} da Imobiliária XYZ.

Recebi seu interesse em {tipo_imovel} na região de {regiao}.

Tenho algumas opções incríveis que combinam com seu perfil!
Posso enviar agora ou prefere conversarmos melhor pelo telefone?

Qual prefere? 📱
```

##### Apresentação de Imóveis
```
{nome}, olhando seu perfil, selecionei 3 apartamentos perfeitos:

🏢 APARTAMENTO 1
📍 Centro - R$ 450.000
3q, 2v, 85m² - Reformado

🏢 APARTAMENTO 2  
📍 Centro - R$ 520.000
3q, 2v, 95m² - Novo

🏢 APARTAMENTO 3
📍 Vila Madalena - R$ 480.000
3q, 2v, 90m² - Em construção

Qual mais chamou sua atenção? 😊
```

##### Follow-up Pós-Visita
```
Oi {nome}! Como foi a visita de hoje? 😊

Espero que tenha gostado do apartamento no {bairro}.

Teve alguma dúvida? Posso esclarecer qualquer coisa!

Se quiser ver mais opções, tenho 2 apartamentos super interesantes na região.

O que acha? 🔑
```

#### Templates de Email

##### Email de Boas-vindas
```
Assunto: Bem-vindo! Encontrei imóveis perfeitos para você

Olá {nome},

É um prazer conhecê-lo através do nosso site!

Sou {corretor} e vou te ajudar a encontrar o {tipo_imovel} dos seus sonhos.

Com base no seu perfil, selecionei algumas opções incríveis:

[LISTA DE IMÓVEIS]

Quando podemos conversar melhor pelo telefone?
Tenho certeza que vamos encontrar o imóvel perfeito!

Atenciosamente,
{corretor}
Imobiliária XYZ
Tel: (11) 99999-9999
```

##### Email de Follow-up
```
Assunto: Como estão as pesquisas? Tenho novidades!

Oi {nome},

Espero que esteja tudo bem!

Tenho algumas novidades que podem interessar:

🆕 Acabamos de lançar 2 apartamentos no {bairro}
💰 Redução de preço no apartamento da {rua}
🎯 Imóvel no seu perfil acaba de ser anunciada

Todos atendem seus critérios:
- {criterio1}
- {criterio2}  
- {criterio3}

Quer dar uma olhada? Posso agendar visitas para amanhã mesmo!

Fico no aguardo,
{corretor}
```

---

## Gestão por Corretor

### Dashboard do Corretor

#### Métricas Pessoais

##### Performance Individual
```
📊 ESTE MÊS:
• Leads recebidos: 23
• Leads qualificados: 15 (65.2%)
• Visitas agendadas: 8 (34.8%)
• Propostas feitas: 4 (17.4%)
• Vendas fechadas: 2 (8.7%)

💰 RECEITA:
• Valor fechado: R$ 980.000
• Comissão (6%): R$ 58.800
• Meta mensal: R$ 2.000.000 (49%)
• Projeção: R$ 1.450.000

⏱️ EFICIÊNCIA:
• Tempo médio resposta: 12 min
• SLA cumprimento: 85%
• Follow-ups realizados: 45/47 (96%)
• Leads perdidos: 3
```

##### Comparativo com Equipe
```
🏆 RANKING DA EQUIPE (Jan 2025):

1º João Silva
   • Vendas: R$ 980k (2 vendas)
   • Leads: 23 | Conversão: 8.7%

2º Ana Santos  
   • Vendas: R$ 750k (2 vendas)
   • Leads: 18 | Conversão: 11.1%

3º Pedro Costa
   • Vendas: R$ 0k (0 vendas)
   • Leads: 15 | Conversão: 0%

📈 MÉDIA DA EQUIPE:
• Vendas: R$ 577k
• Leads: 19 | Conversão: 6.7%
```

#### Agenda Pessoal

##### Compromissos do Dia
```
HOJE - 19/01/2025:

09:00 - Ligação follow-up
     Lead: Maria Silva
     Status: Proposta enviada
     
10:30 - Visita agendada
     Imóvel: Apartamento Centro
     Cliente: João Santos
     
14:00 - Reunião com cliente
     Proposta negociação
     Cliente: Família Silva
     
16:00 - Follow-up leads frios
     Campanhas automáticas
```

##### Próximos Compromissos
```
PRÓXIMOS 3 DIAS:

20/01 (TER):
• 09:00 - Ligação Carlos Lima
• 14:00 - Visita Apartamento Vila Madalena
• 16:00 - Follow-up novos leads

21/01 (QUA):
• 10:00 - Reunião proposta Família Santos
• 15:00 - Visita Casa Zona Sul
• 17:00 - Atualização pipeline

22/01 (QUI):
• 09:30 - Ligação retornos de visita
• 11:00 - Reunião com gerente
• 14:00 - Visita Duplo apartamento Centro
```

### Gestão de Leads Atribuídos

#### Distribuição Automática

##### Round-Robin
```
Lógica:
• Leads são distribuídos igualmente
• Cada corretor recebe sequência
• Mantém equilíbrio de carga
• Considera capacidade do corretor

Configuração:
• Max leads por dia: 10
• Max leads simultâneos: 25
• Resposta SLA: 30 minutos
```

##### Por Expertise
```
Especialização por Corretor:

João Silva:
• Apartamentos centro
• Investimento
• Alto padrão

Ana Santos:
• Casas zona sul  
• Famílias
• Médio padrão

Pedro Costa:
• Imóveis comerciais
• Lojas e salas
• Investimento comercial
```

##### Por Performance
```
Sistema de Pontos:
• +1 ponto: Lead atribuído
• +2 pontos: Lead qualificado
• +3 pontos: Visita agendada
• +5 pontos: Proposta feita
• +10 pontos: Venda fechada

Distribuição:
• Corretor com menos pontos recebe próximo lead
• Corretores com SLA < 80% recebem menos leads
• Top performers podem receber leads premium
```

#### Transferência de Leads

##### Motivos para Transferência
- **Licença médica** do corretor
- **Especialidade** mais adequada
- **Sobrecarga** de trabalho
- **Solicitação** do cliente
- **Reorganização** da equipe

##### Processo de Transferência
```
1. SOLICITAÇÃO
   • Corretor atual solicita
   • Gerente aprova ou recusa
   • Cliente é avisado (se aplicável)

2. HANDOVER
   • Relatório completo do lead
   • Histórico de atividades
   • Observações e preferências
   • Status atual e próximos passos

3. ATUALIZAÇÃO
   • Sistema atualiza responsável
   • Notificação para equipe
   • Email de boas-vindas do novo corretor
```

### Relatórios de Performance

#### Relatório Individual

##### Métricas Mensais
```
CORRETOR: João Silva
PERÍODO: Janeiro 2025

📊 CAPTAÇÃO:
• Leads recebidos: 23 (média: 19)
• Leads qualificados: 15 (65.2% vs 60% média)
• Fontes mais eficazes:
  - Website: 8 leads (35%)
  - WhatsApp: 6 leads (26%)
  - Referências: 4 leads (17%)

📈 CONVERSÃO:
• Visitas agendadas: 8/15 (53.3%)
• Propostas apresentadas: 4/15 (26.7%)
• Vendas fechadas: 2/15 (13.3%)
• Valor médio venda: R$ 490.000

💰 PERFORMANCE FINANCEIRA:
• Receita gerada: R$ 980.000
• Meta mensal: R$ 2.000.000 (49%)
• Comissões recebidas: R$ 58.800
• Projeção anual: R$ 2.123.000

⏱️ EFICIÊNCIA:
• Tempo médio resposta: 12 min (meta: <15 min)
• SLA cumprimento: 85% (meta: >90%)
• Follow-ups realizados: 45/47 (95.7%)
• Leads perdidos: 3 (13% vs 20% média)
```

#### Comparativo Trimestral
```
CORRETOR: João Silva
TRIMESTRE: Q4 2024

OUTUBRO 2024:
• Leads: 18 | Vendas: 1 | Receita: R$ 450k

NOVEMBRO 2024:
• Leads: 21 | Vendas: 2 | Receita: R$ 850k

DEZEMBRO 2024:
• Leads: 25 | Vendas: 3 | Receita: R$ 1.200k

TRIMESTRE:
• Total leads: 64
• Total vendas: 6
• Receita total: R$ 2.500.000
• Crescimento: +35% vs Q3
```

### Treinamento e Desenvolvimento

#### Feedback Automático

##### Semanalmente
```
REVIEW SEMANAL - João Silva (Semana 15-21 Jan):

✅ PONTOS POSITIVOS:
• Excelente tempo de resposta (8 min média)
• Taxa de qualificação acima da média (70%)
• Follow-ups bem feitos

⚠️ OPORTUNIDADES:
• Aumentar taxa de visita (atual 45%, meta 55%)
• Reduzir tempo de fechamento (atual 21 dias)
• Melhorar abordagem de follow-up pós-visita

📚 RECOMENDAÇÕES:
• Revisar técnicas de visitação
• Estudar objeções de preço
• Practicar apresentação de propostas
```

##### Mensalmente
```
REVIEW MENSAL - Janeiro 2025:

🎯 METAS ALCANÇADAS:
• SLA resposta: 85% (meta: 90%)
• Leads qualificados: 65% (meta: 60%)
• Follow-ups: 96% (meta: 95%)

💡 INSIGHTS:
• Melhor performance: Leads de WhatsApp
• Pior performance: Leads de portais
• Melhor dia da semana: Quarta-feira
• Pior horário: Manhã cedo (antes das 9h)

🚀 AÇÃO PLANEJADA:
• Focar mais em WhatsApp (melhor ROI)
• Melhorar scripts para portais
• Otimizar horários de contato
• Testar novas abordagens de visitação
```

---

## Relatórios e Analytics

### Dashboard de Leads

#### Visão Geral da Equipe

##### KPIs Principais
```
📊 PERFORMANCE GERAL - JANEIRO 2025

📈 CAPTAÇÃO:
• Total de leads: 67 (vs 58 no mês anterior +15%)
• Taxa de crescimento: +15.5%
• Meta mensal: 60 (112% atingido)

🔥 QUALIDADE:
• Leads qualificados: 42 (62.7%)
• Score médio: 67 (vs 63 mês anterior)
• Leads prioritários: 12 (17.9%)

💰 CONVERSÃO:
• Visitas agendadas: 23/42 (54.8%)
• Propostas feitas: 8/42 (19.0%)
• Vendas fechadas: 3/42 (7.1%)
• Receita gerada: R$ 1.450.000
```

##### Evolução Temporal
```
GRÁFICO: LEADS POR SEMANA

Semana 1: 12 leads
Semana 2: 15 leads  
Semana 3: 18 leads
Semana 4: 22 leads

Tendência: 📈 CRESCENTE (+83% na última semana)
```

#### Performance por Corretor

##### Ranking de Conversão
```
🏆 RANKING DE VENDAS

1º Ana Santos
   • 18 leads → 3 vendas (16.7%)
   • R$ 1.200.000 em receita
   • Ticket médio: R$ 400.000

2º João Silva
   • 23 leads → 2 vendas (8.7%)
   • R$ 980.000 em receita
   • Ticket médio: R$ 490.000

3º Pedro Costa
   • 15 leads → 0 vendas (0%)
   • R$ 0 em receita
   • Em treinamento
```

#### Análise de Funil

##### Taxa de Conversão por Etapa
```
LEADS NOVO → CONTATADO: 67 → 58 (86.6%)
CONTATADO → QUALIFICADO: 58 → 42 (72.4%)
QUALIFICADO → VISITA: 42 → 23 (54.8%)
VISITA → PROPOSTA: 23 → 8 (34.8%)
PROPOSTA → FECHAMENTO: 8 → 3 (37.5%)

🎯 GARGALOS IDENTIFICADOS:
• Etapa contato: 13% não respondem (alta)
• Etapa visita: 45% não agendam (moderado)
• Etapa proposta: 65% não fecham (crítico)
```

##### Tempo Médio por Etapa
```
Novo → Contatado: 2.3 horas
Contatado → Qualificado: 18 horas
Qualificado → Visita: 3.2 dias
Visita → Proposta: 1.8 dias
Proposta → Fechamento: 8.5 dias

⏱️ CICLO TOTAL: 14.2 dias (meta: < 21 dias)
```

### Relatórios Detalhados

#### Relatório de Leads por Origem

##### Performance por Canal
```
📊 LEADS POR ORIGEM - JANEIRO 2025

🌐 WEBSITE (25 leads - 37.3%)
• Taxa de conversão: 12.0%
• Score médio: 72
• Vendas fechadas: 3
• ROI: R$ 1.450.000 investido

💬 WHATSAPP (18 leads - 26.9%)
• Taxa de conversão: 16.7%
• Score médio: 78
• Vendas fechadas: 3
• ROI: Alto (baixo custo)

📘 FACEBOOK (12 leads - 17.9%)
• Taxa de conversão: 8.3%
• Score médio: 58
• Vendas fechadas: 1
• ROI: Médio

🏢 PORTAL ZAP (8 leads - 11.9%)
• Taxa de conversão: 12.5%
• Score médio: 65
• Vendas fechadas: 1
• ROI: Alto (custo premium)

👥 REFERÊNCIAS (4 leads - 6.0%)
• Taxa de conversão: 25.0%
• Score médio: 85
• Vendas fechadas: 1
• ROI: Muito alto
```

##### Análise de ROI
```
💰 RETORNO POR INVESTIMENTO

Canal           | Investimento | Receita  | ROI
WhatsApp        | R$ 200       | R$ 1.450.000 | 725.000%
Website         | R$ 800       | R$ 1.450.000 | 181.250%
Portal ZAP      | R$ 1.200     | R$ 520.000    | 43.333%
Facebook Ads    | R$ 600       | R$ 450.000    | 75.000%

🥇 VENCEDOR: WhatsApp (melhor ROI)
📈 RECOMENDAÇÃO: Aumentar investimento em WhatsApp
```

#### Relatório de Performance por Período

##### Comparativo Mensal
```
MÊS         | LEADS | QUAL. | VENDAS | RECEITA
Dezembro    | 58    | 34    | 2      | R$ 980k
Janeiro     | 67    | 42    | 3      | R$ 1.450k

CRESCIMENTO:
• Leads: +15.5%
• Qualificação: +23.5%
• Vendas: +50%
• Receita: +48%
```

##### Sazonalidade
```
DISTRIBUIÇÃO POR DIA DA SEMANA:

Segunda: 12 leads (18%)
Terça: 15 leads (22%)
Quarta: 18 leads (27%) ← Melhor dia
Quinta: 12 leads (18%)
Sexta: 8 leads (12%)
Sábado: 2 leads (3%)
Domingo: 0 leads (0%)

DISTRIBUIÇÃO POR HORÁRIO:

08-10h: 8 leads (12%)
10-12h: 18 leads (27%)
12-14h: 15 leads (22%)
14-16h: 12 leads (18%)
16-18h: 10 leads (15%)
18-20h: 4 leads (6%)

📊 INSIGHTS:
• Quarta é o dia de maior captação
• Período 10-14h concentra 49% dos leads
• Fins de semana geram poucos leads
```

### Previsões e Tendências

#### Projeção de Vendas

##### Baseado em Pipeline Atual
```
PIPELINE ATUAL - 19 JANUARY 2025:

Etapa              | Leads | Probabilidade | Valor Projetado
Qualificado        | 15    | 60%           | R$ 2.250.000
Visita Agendada    | 8     | 80%           | R$ 3.200.000  
Proposta           | 3     | 70%           | R$ 1.350.000
Negociação         | 1     | 90%           | R$ 450.000

TOTAL PROJETADO: R$ 7.250.000
PROBABILIDADE: 78%
```

##### Tendência de Crescimento
```
PROJEÇÃO PARA FEVEREIRO:

Baseado em tendência atual:
• Leads esperados: 75-85
• Crescimento: +12-27%
• Vendas projetadas: 4-5
• Receita projetada: R$ 1.800-2.300k

Cenários:
• Otimista: R$ 2.500k (+72%)
• Realista: R$ 2.050k (+41%)
• Conservador: R$ 1.800k (+24%)
```

#### Identificação de Padrões

##### Comportamento de Compra
```
PADRÕES DOS CLIENTES QUE COMPRARAM:

Perfil Demográfico:
• Idade: 32-45 anos (73%)
• Estado civil: Casados (67%)
• Renda: R$ 8-15k (80%)
• Primeira compra: 40%

Tipo de Imóvel:
• Apartamento: 67%
• Casa: 33%
• 3 quartos: 80%
• Centro/Vila: 73%

Processo:
• Primeira visita: 100%
• Segunda visita: 67%
• Tempo decisão: 8-21 dias
• Múltiplas propostas: 40%
```

---

## Automação

### Automação de Captura

#### Webhook de Formulários
```javascript
// Configuração automática de webhooks
const webhookConfig = {
  website: {
    url: '/api/webhook/leads/website',
    trigger: 'form_submit',
    fields: ['name', 'email', 'phone', 'interest', 'budget']
  },
  whatsapp: {
    url: '/api/webhook/leads/whatsapp',
    trigger: 'chat_message',
    bot: 'manychat',
    auto_response: true
  },
  portal: {
    url: '/api/webhook/leads/portal',
    provider: 'zap_imoveis',
    fields: ['contact_name', 'contact_phone', 'message', 'property_id']
  }
};
```

#### Inteligência de Captura
```
SISTEMA ANTI-SPAM:
• Detecção de emails fake
• Validação de telefones
• Análise de padrões suspeitos
• CAPTCHA quando necessário

QUALIFICAÇÃO AUTOMÁTICA:
• Score baseado em dados
• Atribuição inteligente
• Priorização automática
• Distribuição por expertise
```

### Automação de Follow-up

#### Fluxos de Nutrição

##### Fluxo de Boas-vindas
```
TRIGGER: Novo lead cadastrado
DELAY: Imediato

AÇÃO 1 (0 min):
• WhatsApp: "Olá {nome}, sou {corretor}..."
• Email: "Bem-vindo! Encontrei imóveis perfeitos"
• Tarefa: Ligar em 5 minutos

AÇÃO 2 (30 min):
• WhatsApp: "Tem 3 minutos para eu te mostrar..."
• Tarefa: Follow-up se não respondeu

AÇÃO 3 (2 horas):
• Email: "Novidades que combinam com você"
• Tarefa: Contato obrigatório

AÇÃO 4 (24 horas):
• Ligação: Se não respondeu mensagens
• Tarefa: Tentativa de contato manual
```

##### Fluxo Pós-Visita
```
TRIGGER: Visita registrada
DELAY: 1 hora

AÇÃO 1 (1 hora):
• WhatsApp: "Como foi a visita?"
• Survey: Pesquisa de satisfação
• Tarefa: Follow-up em 2 horas

AÇÃO 2 (24 horas):
• Email: Agradecimento + próximos passos
• Tarefa: Proposta formal se interesse

AÇÃO 3 (48 horas):
• Ligação: Discussão de proposta
• Tarefa: Agendamento reunião
```

#### Segmentação Automática

##### Por Score
```
LEADS PREMIUM (Score 80+):
• Contato imediato
• Corretor senior
• Follow-up diário
• Atendimento VIP

LEADS PADRÃO (Score 50-79):
• Contato < 2 horas
• Corretor disponível
• Follow-up 2x semana
• Atendimento padrão

LEADS BÁSICOS (Score 0-49):
• Contato < 24 horas
• Qualquer corretor
• Follow-up semanal
• Atendimento básico
```

##### Por Comportamento
```
LEADS QUENTES (Engajados):
• Abrem emails
• Respondem WhatsApp
• Visitam site múltiplas vezes
• Aumenta prioridade automaticamente

LEADS FRIOS (Pouco Engajados):
• Não abrem emails
• Não respondem mensagens
• Nunca visitam site novamente
• Diminui prioridade automaticamente

LEADS INTERESSADOS (Visitas):
• Visitam página de imóveis
• Solicitam informações
• Agendam visitas
• Continuam engajados
```

### Automação de Negociação

#### Propostas Automáticas
```
TRIGGER: Visita com interesse confirmada
DELAY: 2 horas

AÇÃO:
• Email com proposta formal
• Anexos: Documentos do imóvel
• WhatsApp com resumo da proposta
• Tarefa: Discussão em 24 horas

CONTEÚDO DA PROPOSTA:
• Dados do imóvel
• Preço e condições
• Forma de pagamento
• Documentação necessária
• Prazo para resposta
```

#### Lembretes de Pagamento
```
TRIGGER: Proposta enviada
DELAY: Variável

LEMBRETE 1 (24 horas):
• WhatsApp: "Nossa proposta ainda está válida"
• Tarefa: Follow-up manual

LEMBRETE 2 (72 horas):
• Email: "Último dia da proposta"
• WhatsApp: Urgência (se interesse)

LEMBRETE 3 (7 dias):
• Email: "Proposta renovada"
• Tarefa: Revisão de estratégia
```

---

## Melhores Práticas

### Gestão de Leads Eficaz

#### Primeiros 5 minutos (Golden Time)
```
1. RESPONDER IMEDIATAMENTE (0-5 min)
   ✅ Acknowledge da mensagem
   ✅ Confirmar recebimento
   ✅ Agendar contato próximo

2. PRIMEIRA INTERAÇÃO (5-15 min)
   ✅ Ligar para o lead
   ✅ Apresentação pessoal
   ✅ Entender necessidades
   ✅ Agendar próxima ação

3. QUALIFICAÇÃO (15-30 min)
   ✅ Orçamento real
   ✅ Timeline de compra
   ✅ Tipo de imóvel
   ✅ Localização preferida
```

#### Regra dos 3 Contatos
```
PRIMEIRO CONTATO (Primeiro dia):
• Responder imediatamente
• Fazer perguntas qualificadoras
• Agendar próximo contato
• Enviar informações relevantes

SEGUNDO CONTATO (2-3 dias):
• Follow-up personalizado
• Apresentar opções específicas
• Agendar visita (se qualificado)
• Coletar feedback

TERCEIRO CONTATO (5-7 dias):
• Discussão séria de compra
• Apresentar proposta formal
• Definir próximos passos
• Deadline para decisão
```

#### Scripts Eficazes

##### Primeira Ligação
```
"Olá, {nome}. Bom dia! 

Sou {corretor} da Imobiliária XYZ. Recebi seu interesse em {tipo_imovel} na região de {regiao}.

Para eu te mostrar as melhores opções, preciso entender melhor o que você procura:

1. Qual seu orçamento aproximado?
2. Qual região você prefere?
3. Quantos quartos você precisa?
4. Quando pretende comprar?

Com essas informações, posso selecionar imóveis perfeitos para você!"
```

##### Apresentação de Imóveis
```
"{nome}, selecionei 3 apartamentos que combinam com seu perfil:

APARTAMENTO 1:
📍 Centro - R$ 450.000
3 quartos, 2 vagas, 85m² - Reformado
✅ Próximo ao metrô
✅ Todos os quartos com sacada
✅ Varanda gourmet

APARTAMENTO 2:
📍 Vila Madalena - R$ 520.000  
3 quartos, 2 vagas, 95m² - Novo
✅ Plantas独一无二的
✅ Portaria 24h
✅ Área de lazer completa

Qual mais chamou sua atenção?"
```

##### Fecho de Visita
```
"{nome}, baseado na sua visita de hoje, qual sua impressão?

Se gostou, posso preparar uma proposta formal com:
• Preço negociável
• Condições especiais de pagamento
• Documentação completa
• Prazo de 7 dias para decisão

O que acha? Podemos fazer isso?"
```

### Indicadores de Performance

#### Métricas Essenciais

##### Diariamente
```
📊 DASHBOARD DIÁRIO:

Leads Recebidos: ___
Leads Qualificados: ___
Visitas Agendadas: ___
Follow-ups Realizados: ___
Tempo Médio Resposta: ___

Meta do Dia:
• Responder todos em < 30min
• Qualificar 70% dos leads
• Agendar 3 visitas
• Fazer 10 follow-ups
```

##### Semanalmente
```
📈 PERFORMANCE SEMANAL:

Captação:
• Total leads: ___
• Crescimento vs semana anterior: ___%
• Origem mais eficaz: ___

Conversão:
• Leads → Contatos: ___%
• Contatos → Qualificados: ___%
• Qualificados → Visitas: ___%

Resultado:
• Vendas fechadas: ___
• Receita gerada: ___
• Meta atingida: ___%
```

##### Mensalmente
```
🎯 RESULTADO MENSAL:

Vendas:
• Meta: R$ 2.000.000
• Realizado: R$ 1.450.000
• % da meta: 72.5%

Leads:
• Meta: 60 leads
• Recebidos: 67 leads
• Crescimento: 15.5%

Qualidade:
• Score médio: 67
• Taxa qualificação: 62.7%
• Taxa conversão: 7.1%
```

### Ferramentas de Produtividade

#### Gestão de Tempo
```
⏰ TÉCNICA POMODORO:

25 min trabalho focado + 5 min descanso

Para cada lead:
• 5 min: Analisar informações
• 10 min: Pesquisar imóveis
• 5 min: Preparar apresentação
• 5 min: Fazer contato

Máximo 8-10 leads por dia
```

#### Templates e Automação
```
📧 TEMPLATES PRONTOS:

WhatsApp:
• Boas-vindas
• Apresentação de imóveis
• Follow-up pós-visita
• Confirmação de visita

Email:
• Email de apresentação
• Follow-up semanal
• Proposta formal
• Agradecimento pós-venda

Documentos:
• Proposta de compra
• Termo de visita
• Ficha do imóvel
• Contrato (base)
```

#### Integração com Ferramentas
```
📱 WHATSAPP BUSINESS:
• Resposta automática
• Templates de mensagem
• Broadcast para base
• Análise de mensagens

📊 GOOGLE CALENDAR:
• Agenda de visitas
• Lembretes automáticos
• Disponibilidade de equipe
• Sincronização com CRM

📧 GMAIL/OUTLOOK:
• Templates de email
• Follow-up automático
• Integração com CRM
• Tracking de abertas
```

### Resolução de Problemas Comuns

#### Lead Não Responde
```
PROBLEMA: Cliente não retorna mensagens

SOLUÇÃO:
1. Tentar diferentes canais (WhatsApp, email, ligação)
2. Usar urgência legitimate (oferta limitada)
3. Oferecer valor adicional (informação útil)
4. Tocar em pontos de dor específicos
5. Deixar aberto para contato futuro

SCRIPT:
"{nome}, percebi que você demonstrou interesse em {tipo_imovel}. 
Se ainda está procurando, tenho novidades que podem interessar:

🆕 Lançamento baru no {bairro}
💰 Oportunidade especial para {perfil}
🎯 Opção que atendia exatamente seu perfil

Posso te enviar? Leva só 2 minutos!"
```

#### Cliente Quer Ver Mais Imóveis
```
PROBLEMA: Cliente visita mas quer ver outras opções

SOLUÇÃO:
1. Entender motivos da não aprovação
2. Levantar critérios específicos
3. Selecionar 2-3 novas opções
4. Destacar diferenciais
5. Agendar visitas rapidamente

SCRIPT:
"Perfeito! Entendo que você quer ver outras opções.

Para eu te mostrar apartamentos que realmente combinam:
• O que mais gostou na visita de hoje?
• O que não atendeu suas expectativas?
• Quais características são indispensáveis?

Com essas informações, vou buscar opções muito mais adequadas!"
```

#### Cliente diz "Vou Pensar"
```
PROBLEMA: Cliente quer "pensar" antes de decidir

SOLUÇÃO:
1. Entender hesitação específica
2. Oferecer suporte adicional
3. Criar senso de urgência real
4. Reduzir fricção na decisão
5. Follow-up estruturado

SCRIPT:
"Compreendo que é uma decisão importante!

Para te ajudar na reflexão:
• Sua principal dúvida é qual? (preço, localização, etc.)
• O que você precisa para se sentir seguro?
• Existe algum prazo que precisa considerar?

Posso te enviar um resumo das vantagens desta oportunidade 
e podemos conversar amanhã?"
```

---

## 📞 Suporte e Treinamentos

### Problemas Comuns e Soluções

#### ❌ "Lead não aparece na minha lista"
**Possíveis causas:**
- Não foi atribuído ainda
- Atribuído para outro corretor  
- Filtros ativos ocultando
- Status "removido"

**Soluções:**
- Verificar filtros na tela
- Consultar gerente sobre atribuição
- Procurar em "Todos os leads"

#### ❌ "Score está baixo mas lead parece bom"
**Possíveis causas:**
- Dados incompletos no cadastro
- Orçamento não informado
- Urgência não especificada

**Soluções:**
- Completar informações faltando
- Ajustar manualmente (até +20 pontos)
- Adicionar observações sobre qualidade

#### ❌ "Follow-up não acontece automaticamente"
**Possíveis causas:**
- Automação desabilitada
- Lead muito antigo (>90 dias)
- Status que não dispara automação

**Soluções:**
- Verificar configurações de automação
- Testar manualmente
- Consultar configurações globais

### Contato para Suporte
- 📧 **Email**: suporte@plataforma-imobiliaria.com
- 💬 **Chat**: Canto inferior direito (9h-18h)
- 📱 **WhatsApp**: (11) 99999-9999
- 🎥 **Treinamento**: Webinars quinzenais

### Treinamentos Disponíveis
- 🎯 **"Gestão Eficaz de Leads"** (2h) - Mensal
- 📞 **"Técnicas de Vendas"** (4h) - Trimestral
- 🤖 **"Automação e Produtividade"** (2h) - Semestral
- 👥 **"Treinamento In-Company"** - Sob demanda

---

*A gestão eficaz de leads é a **essência** do sucesso imobiliário. **Domine estas práticas** para transformar prospects em clientes satisfeitos!* 🎯📈✨