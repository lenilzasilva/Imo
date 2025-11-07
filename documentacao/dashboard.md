# Dashboard - Painel Principal 📊

## Índice
1. [Visão Geral do Dashboard](#visão-geral-do-dashboard)
2. [KPIs e Métricas](#kpis-e-métricas)
3. [Pipeline de Leads](#pipeline-de-leads)
4. [Leads Recentes](#leads-recentes)
5. [Gráficos e Analytics](#gráficos-e-analytics)
6. [Ações Rápidas](#ações-rápidas)
7. [Personalização](#personalização)
8. [Dashboards por Perfil](#dashboards-por-perfil)
9. [Alertas e Notificações](#alertas-e-notificações)

---

## Visão Geral do Dashboard

O **Dashboard** é o centro de comando da sua operação imobiliária, oferecendo uma **visão em tempo real** de todos os aspectos do seu negócio.

### Layout Principal

```
┌─────────────────────────────────────────────────────────┐
│  🎯 TÍTULO DO DASHBOARD - Data/Hora atual              │
├─────────────────────────────────────────────────────────┤
│  📊 KPI Cards     │  📈 Gráfico de Vendas              │
│  [4 cards principais] │  (últimos 30 dias)              │
├─────────────────────────────────────────────────────────┤
│  👥 Pipeline de Leads       │  📅 Próximas Atividades   │
│  [Kanban visual]           │  [Agenda de hoje]          │
├─────────────────────────────────────────────────────────┤
│  🏠 Imóveis Recentes      │  📈 Performance da Equipe  │
│  [Últimos cadastros]      │  [Ranking de corretores]   │
└─────────────────────────────────────────────────────────┘
```

### Informações em Tempo Real
- **Atualização**: A cada 30 segundos
- **Dados**: Sincronizados com Supabase
- **Performance**: Carregamento < 2 segundos
- **Offline**: Funciona com cache local

---

## KPIs e Métricas

### Cards Principais (Topo)

#### 1. 📈 Total de Leads
**O que mostra:**
- Número total de prospects no pipeline
- Comparação com mês anterior (+/- %)
- Meta mensal vs realizado

**Clique para ver:**
- Detalhamento por status
- Lista completa de leads
- Origem dos leads

#### 2. 🏠 Imóveis Ativos
**O que mostra:**
- Propriedades disponíveis para venda/aluguel
- Breakdown por tipo (apartamento, casa, etc.)
- Valor total do portfólio

**Clique para ver:**
- Listagem completa
- Filtros por status/tipo
- Performance individual

#### 3. 💰 Vendas do Mês
**O que mostra:**
- Valor total de vendas fechadas
- Número de transações
- Meta vs realizado (%)

**Clique para ver:**
- Detalhes das vendas
- Previsão de fechamento
- Histórico de vendas

#### 4. 📊 Taxa de Conversão
**O que mostra:**
- % de leads que se tornam clientes
- Funil de conversão completo
- Benchmark do setor

**Clique para ver:**
- Análise detalhada do funil
- Taxa por origem do lead
- Comparativo mensal

### Métricas Secundárias

#### Performance de Equipe
- 👥 **Leads por corretor**
- 🏆 **Vendas por corretor**
- ⭐ **Satisfação do cliente**
- 📞 **Tempo de resposta médio**

#### Performance de Marketing
- 💸 **Custo por Lead (CPL)**
- 🎯 **ROI de campanhas**
- 📈 **Crescimento de leads**
- 🔄 **Taxa de reengajamento**

---

## Pipeline de Leads

### Visualização Kanban

O pipeline visual permite **gestão intuitiva** do funil de vendas:

```
Novo → Contatado → Qualificado → Visita → Proposta → Negociação → Ganho/Perdido
```

#### Cards de Status
- **Mostra** quantos leads em cada etapa
- **Cor** indica performance:
  - 🟢 Verde: Performance boa
  - 🟡 Amarelo: Atenção necessária
  - 🔴 Vermelho: Ação urgente

#### Funcionalidades

##### 1. Arrastar e Soltar
- **Arraste** leads entre colunas
- **Sistema atualiza** automaticamente
- **Histórico de mudança** registrado

##### 2. Visualização Detalhada
- **Clique** em qualquer coluna
- **Lista detalhada** de leads
- **Filtros** por responsável

##### 3. Contadores Dinâmicos
- **Números em tempo real**
- **Meta vs realizado** por etapa
- **Alertas** para sobrecarga

### Configuração do Pipeline

#### Por Perfil de Usuário

**Corretor:**
- Apenas leads atribuídos
- Foco na conversão
- Métricas pessoais

**Gerente:**
- Todos os leads da equipe
- Visão macro do funil
- Distribuição de carga

**Admin:**
- Visão completa
- Análise de performance
- Configurações globais

#### Configurações Disponíveis
```
✅ Mostrar todos os leads da equipe
✅ Destacar leads com score alto
✅ Alertas para leads "frios"
✅ Limite de leads por etapa
✅ Cor personalizada por status
```

---

## Leads Recentes

### Lista Inteligente

**Mostra os últimos leads capturados com:**
- 📋 **Informações essenciais**: Nome, status, score
- 🏷️ **Origem**: Website, WhatsApp, etc.
- 📅 **Quando**: Data/hora de captura
- ⭐ **Prioridade**: Score e urgência
- 👤 **Responsável**: Corretor atribuído

### Informações Visuais

#### Score com Cores
- 💎 **81-100**: Prioridade máxima (azul)
- 🟢 **61-80**: Alta qualidade (verde)
- 🟡 **31-60**: Média qualidade (amarelo)
- 🔴 **0-30**: Baixa qualidade (vermelho)

#### Status com Ícones
- 🆕 **Novo**: Primeira captura
- 📞 **Contatado**: Em follow-up
- ✅ **Qualificado**: Potencial alto
- 📅 **Visita Agendada**: Próximo passo
- 💰 **Proposta**: Em negociação

### Ações Rápidas

#### Para Cada Lead
1. **👁️ Visualizar**: Ver detalhes completos
2. **📝 Editar**: Atualizar informações
3. **📞 Ligar**: Registrar atividade
4. **💬 WhatsApp**: Enviar mensagem
5. **📧 Email**: Enviar email
6. **🗑️ Arquivar**: Remover da lista

#### Ações em Lote
- **Selecionar múltiplos** leads
- **Atribuir** a um corretor
- **Alterar status** em lote
- **Enviar mensagem** em lote
- **Exportar** dados

---

## Gráficos e Analytics

### Gráfico de Vendas (Linha)

**Configuração padrão:**
- **Período**: Últimos 30 dias
- **Métricas**: Valor e quantidade
- **Comparativo**: Mês anterior
- **Projeção**: Tendência atual

**Personalização:**
- Alterar período (7, 15, 30, 90 dias)
- Comparar com meta
- Filtros por corretor/região
- Exportar como imagem

### Gráfico de Leads (Barra)

**Mostra:**
- **Leads capturados** por dia
- **Origem dos leads** (sempre visível)
- **Tendência** de crescimento
- **Sazonalidade** identificada

### Funil de Conversão

**Visualização:**
```
Leads: 100%  →  Contatos: 60%  →  Qualificados: 40%
         ↓              ↓              ↓
    Visitas: 20% → Propostas: 15% → Fechamentos: 10%
```

**Métricas por etapa:**
- Número absoluto
- Taxa de conversão
- Tempo médio na etapa
- Gargalos identificados

### Performance de Marketing

**Canais de Captação:**
- 📊 **Website**: % de leads
- 💬 **WhatsApp**: % de leads
- 📘 **Facebook**: % de leads
- 📷 **Instagram**: % de leads
- 🏢 **Portais**: % de leads

**ROI por Canal:**
- Custo por lead
- Taxa de conversão
- Valor médio de venda
- ROI calculado

---

## Ações Rápidas

### Botões de Ação Principal

#### ➕ Novo Lead
**Use quando:**
- Cliente liga para seu WhatsApp
- Visitante preenche formulário
- Indicação de amigo

**Fluxo:**
1. **Clique** no botão
2. **Preencha** dados essenciais
3. **Salvar** e qualificação automática

#### 🏠 Novo Imóvel
**Use quando:**
- Cliente quer vender
- Nova incorporação
- Imóvel próprio

**Fluxo:**
1. **Clique** no botão
2. **Preencha** informações básicas
3. **Upload** de fotos
4. **Salvar** e publicação automática

#### 📧 Nova Campanha
**Use quando:**
- Lançar novos empreendimentos
- Promoções sazonais
- Reativar leads frios

**Fluxo:**
1. **Clique** no botão
2. **Escolha** template
3. **Defina** público
4. **Agende** envio

### Atalhos Contextuais

**Dashboard sempre visível:**
```
Alt + L  → Novo Lead
Alt + I  → Novo Imóvel  
Alt + C  → Nova Campanha
Alt + R  → Relatório
Alt + B  → Buscar
```

---

## Personalização

### Configurações de Layout

#### Posição dos Widgets
- **Arraste** widgets para reorganizar
- **Redimensionar** cards de KPI
- **Ocultar** seções não relevantes
- **Salvar** layout personalizado

#### Filtros Globais
```
📅 Período: Hoje, 7 dias, 30 dias, 90 dias, personalizado
🏢 Equipe: Todos, específico corretor
📍 Região: Todos, bairros específicos
🏠 Tipo: Todos, residencial, comercial
```

#### Preferências de Visualização
- ✅ **Modo compacto** (mais informações)
- ✅ **Modo detalhado** (menos, mais limpo)
- ✅ **Gráficos animados** (efeitos visuais)
- ✅ **Sons de notificação** (alertas sonoros)

### Temas Disponíveis

#### Tema Claro
- **Ideal para**: Escritório, dia
- **Características**: Branco/cinza claro
- **Contraste**: Alto
- ** глаза-friendly**: Sim

#### Tema Escuro
- **Ideal para**: Late night, descanso
- **Características**: Preto/cinza escuro
- **Contraste**: Médio
- **OLED-friendly**: Sim

#### Tema Auto
- **Comuta** automaticamente
- **Baseado no horário**: Dia/escuro
- **Configurável**: 6h-18h claro
- **Personalizado**: Seu horário

---

## Dashboards por Perfil

### 👤 Dashboard do Corretor

#### Foco Principal
- **Leads próprios** apenas
- **Meta pessoal** de vendas
- **Performance individual**
- **Próximas atividades**

#### Widgets Específicos
- 📞 **Meu SLA**: Tempo de resposta
- 🎯 **Minha Meta**: % concluído
- 📈 **Meu Funil**: Conversão pessoal
- ⭐ **Meu Score**: Performance geral

#### Ações Prioritárias
1. **Responder** leads urgentes
2. **Agendar** visitas pendentes
3. **Atualizar** status de propostas
4. **Registrar** atividades

### 👨‍💼 Dashboard do Gerente

#### Foco Principal
- **Visão da equipe**
- **Distribuição de leads**
- **Performance coletiva**
- **Oportunidades identificadas**

#### Widgets Específicos
- 👥 **Carga de trabalho**: Por corretor
- 🏆 **Ranking da equipe**: Métricas comparativas
- 📊 **Funil coletivo**: Conversão geral
- 🎯 **Meta da equipe**: Progresso

#### Ações Prioritárias
1. **Atribuir** leads não distribuídos
2. **Coaching** de corretores
3. **Ajustar** metas se necessário
4. **Identificar** gargalos

### 📢 Dashboard do Marketing

#### Foco Principal
- **Campanhas ativas**
- **ROI de marketing**
- **Leads por canal**
- **Performance de conteúdo**

#### Widgets Específicos
- 💰 **ROI por campanha**: Eficiência
- 📈 **Crescimento de leads**: Tendências
- 🎯 **Melhores canais**: Origem qualificada
- 📊 **Conversão por conteúdo**: Performance

#### Ações Prioritárias
1. **Otimizar** campanhas
2. **Criar** novo conteúdo
3. **Ajustar** segmentação
4. **Testar** novas abordagens

### ⚙️ Dashboard do Admin

#### Foco Principal
- **Visão sistêmica**
- **Performance geral**
- **Configurações globais**
- **Gestão de usuários**

#### Widgets Específicos
- 🌐 **Status do sistema**: Uptime, errors
- 👥 **Usuários ativos**: Online agora
- 📊 **Performance geral**: Todas as métricas
- 🔧 **Configurações**: Ações do admin

#### Ações Prioritárias
1. **Monitorar** sistema
2. **Gerenciar** usuários
3. **Backup** de dados
4. **Atualizar** configurações

---

## Alertas e Notificações

### Alertas Automáticos

#### 🚨 Críticos (Imediato)
- **Sistema indisponível**
- **Erro na sincronização**
- **Capacidade de storage**
- **Falha de backup**

#### ⚠️ Importantes (Horários)
- **SLA de resposta** em risco
- **Meta não será atingida**
- **Lead frio** (sem atividade)
- **Campanha com baixa performance**

#### ℹ️ Informativos (Diários)
- **Resumo diário** de vendas
- **Leads de destaque**
- **Novos imóveis** cadastrados
- **Aniversariantes** da equipe

### Configuração de Alertas

#### Por Tipo de Alerta
```
🔴 Críticos: Email + Push + SMS
🟡 Importantes: Email + Push  
ℹ️ Informativos: Email apenas
```

#### Por Usuário
- **Admin**: Todos os alertas
- **Gerente**: Importantes + Informativos
- **Corretor**: Críticos + Importantes
- **Marketing**: Informativos + ROI

### Notification Center

#### Central Unificada
- **Acessível** via ícone de sino
- **Histórico** de notificações
- **Marcar como lido**
- **Configurar preferências**

#### Tipos de Notificação
- 📱 **Push**: Notificação do navegador
- 📧 **Email**: Resumo por email
- 💬 **WhatsApp**: Para alertas críticos
- 🔔 **In-app**: Dentro da plataforma

---

## 🚀 Dicas para Maximizar o Dashboard

### 1. Configure Alertas Estratégicos
- **Defina SLA**: < 5 minutos
- **Configure metas**: Realistas mas desafiadoras
- **Monitore trends**: Semanalmente

### 2. Use Ações Rápidas
- **Ganhe tempo** com atalhos
- **Evite navegação** desnecessária
- **Automatize** tarefas repetitivas

### 3. Personalize para Seu Uso
- **Layout otimizado** para seu workflow
- **Filtros padrões** adequados
- **Temas confortáveis** para seus olhos

### 4. Monitore Performance
- **Revisão diária**: KPIs principais
- **Análise semanal**: Tendências
- **Otimização mensal**: Processos

### 5. Treine Sua Equipe
- **Dashboard training**: Primeros dias
- **Best practices**: Compartilhe descobertas
- **Feedback**: O que melhorar

---

## 📞 Suporte

### Problemas Comuns
- **Dashboard não carrega**: Limpe cache
- **Dados desatualizados**: Force refresh
- **Gráficos não aparecem**: Check conexão
- **Alertas não chegam**: Verificar configurações

### Melhorias Sugeridas
- **Widget personalizado**: Solicite desenvolvimento
- **Nova métrica**: Compartilhe necessidade
- **Melhoria UX**: Envie feedback
- **Integração**: Proponha nova

---

*O Dashboard é sua central de comando. **Use-o diariamente** para tomar decisões informadas e acelerar sua performance!* 📊✨