# Documentação de UX - Interfaces Específicas
## Sistema de Gestão Imobiliária

### Visão Geral
Este documento descreve o design de experiência do usuário para as quatro interfaces específicas da plataforma imobiliária, cada uma otimizada para diferentes perfis de uso.

---

## 1. Dashboard do Corretor

### 🎯 Objetivo
Interface focada na produtividade individual do corretor, permitindo gestão eficiente de leads e otimização do processo de vendas.

### 👥 Usuários Alvo
- **Perfil**: Corretores de imóveis
- **Nível de permissão**: Acesso aos próprios dados e tarefas atribuídas
- **Tempo de sessão**: 6-8 horas diárias

### 🎨 Design System

#### Paleta de Cores
- **Primária**: Azul (#2563EB) - Confiança e profissionalismo
- **Secundária**: Verde (#16A34A) - Sucesso e conversão
- **Alerta**: Vermelho (#DC2626) - Urgência e ações pendentes
- **Neutro**: Cinza (#6B7280) - Elementos secundários

#### Tipografia
- **Headers**: Font Bold, 24px+
- **Títulos de seção**: Font Semibold, 18px
- **Texto corrido**: Font Regular, 14px
- **Dados**: Font Medium, 16px

### 📱 Layout Responsivo

#### Desktop (>1024px)
- **Sidebar**: 256px fixo com navegação
- **Header**: Navegação mobile + título da página
- **Grid de métricas**: 3 colunas × 2 linhas
- **Área de conteúdo**: 2 colunas (leads + agenda)

#### Tablet (768px-1024px)
- **Sidebar**: Collapsible com overlay
- **Grid de métricas**: 2 colunas × 3 linhas
- **Área de conteúdo**: Stack vertical

#### Mobile (<768px)
- **Header**: Hamburger menu + título
- **Grid de métricas**: 1 coluna
- **Cards**: Stack vertical com scroll

### 🔧 Funcionalidades Principais

#### Métricas Pessoais
- **Meus Leads**: Total de leads atribuídos
- **Em Negociação**: Leads com status ativo para conversão
- **Vendas do Mês**: Conversões realizadas
- **Comissões**: Valores calculados automaticamente
- **Visitas Agendadas**: Agenda do dia
- **Follow-ups**: Lembretes de contato

#### Gestão de Leads
- Lista personalizada dos próprios leads
- Status visual com cores diferenciadas
- Contato rápido (telefone/email)
- Score de qualificação
- Timeline de interações

#### Agenda de Visitas
- Calendário visual de visitas
- Detalhes do imóvel e cliente
- Endereço com integração de mapa
- Status de confirmação
- Quick actions (confirmar/cancelar)

### 🎯 Fluxos de Usuário

#### Fluxo Principal: Gestão Diária
1. **Login** → Visualização do dashboard
2. **Verificação** → Métricas de atenção (follow-ups urgentes)
3. **Priorização** → Leads com maior score
4. **Execução** → Contatos e visitas
5. **Registro** → Atualização de status

#### Fluxo Secundário: Conversão de Lead
1. **Lead quente** → Notificação de score alto
2. **Contato** → Chamada ou WhatsApp
3. **Qualificação** → Budget e interesse
4. **Agendamento** → Visita ao imóvel
5. **Follow-up** → Pós-visita

### 📊 Componentes UI

#### StatCard
```typescript
interface StatCard {
  title: string;        // "Meus Leads"
  value: number | string; // 45
  subtitle: string;     // "Total atribuídos"
  icon: LucideIcon;     // Users
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange';
  urgent?: boolean;     // Indicador visual
}
```

#### LeadCard
```typescript
interface LeadCard {
  id: string;
  name: string;         // Nome do lead
  contact: {           // Informações de contato
    phone?: string;
    email?: string;
  };
  status: LeadStatus;   // novo | contatado | qualificado | etc
  score: number;        // 1-100
  lastInteraction: Date;
}
```

### 🎯 Prioridades UX
1. **Velocidade**: Acesso rápido às informações essenciais
2. **Clareza**: Status visuais claros e intuitivos
3. **Eficiência**: Ações rápidas (call, email, WhatsApp)
4. **Contexto**: Informações relevantes por situação

---

## 2. Dashboard do Gerente

### 🎯 Objetivo
Interface executiva para gestão de equipes, acompanhamento de metas e tomada de decisões estratégicas.

### 👥 Usuários Alvo
- **Perfil**: Gerentes e supervisores
- **Nível de permissão**: Visão global da operação
- **Tempo de sessão**: 2-4 horas diárias

### 🎨 Design System

#### Hierarquia Visual
- **Executive Summary**: Métricas principais em destaque
- **Team Performance**: Visualização comparativa
- **Alerts**: Indicadores de atenção imediata
- **Actions**: Botões para intervenções

#### Cores Estratégicas
- **Sucesso**: Verde (#16A34A) - Metas atingidas
- **Atenção**: Amarelo (#CA8A04) - Perto da meta
- **Alerta**: Vermelho (#DC2626) - Abaixo da meta
- **Primária**: Azul (#2563EB) - Elementos informativos

### 📊 Métricas Executivas

#### KPIs Principais
- **Performance da Equipe**: Comparativo individual
- **Metas e Realizado**: Progresso vs objetivos
- **Pipeline Geral**: Visão completa do funil
- **Conversão**: Taxa de sucesso geral

#### Visualizações
- **Progresso de metas**: Barras de progresso com percentuais
- **Ranking de equipe**: Lista ordenada por performance
- **Alertas**: Cards de atenção com ações sugeridas
- **Tendências**: Indicadores de crescimento/declínio

### 👥 Gestão de Equipe

#### Performance Individual
- Lista de corretores com métricas
- Indicadores visuais de performance
- Status de atividade (ativo/inativo)
- Comparativo com metas pessoais

#### Intervenções Gerenciais
- **Coaching**: Agendamento de reuniões
- **Treinamento**: Identificação de necessidades
- **Redistribuição**: Rebalanceamento de leads
- **Incentivos**: Programa de bonificações

---

## 3. Painel de Marketing

### 🎯 Objetivo
Hub central para criação e gestão de campanhas digitais, automações e análise de performance.

### 👥 Usuários Alvo
- **Perfil**: Profissionais de marketing digital
- **Nível de permissão**: Gestão de campanhas e automações
- **Tempo de sessão**: 3-6 horas diárias

### 🎨 Design System

#### Foco em Dados
- **Métricas claras**: CTR, CPL, ROAS em destaque
- **Status visual**: Estado de campanhas (ativa/pausada)
- **Performance por canal**: Comparativo visual
- **Automações**: Status de fluxos ativos

#### Paleta de Marketing
- **Azul Social**: #1877F2 (Facebook/LinkedIn)
- **Rosa Instagram**: #E4405F
- **Vermelho Google**: #EA4335
- **Verde Conversão**: #16A34A

### 📈 Funcionalidades de Marketing

#### Gestão de Campanhas
- **Criação**: Templates por canal
- **Agendamento**: Planning de posts/campanhas
- **Monitoramento**: Performance em tempo real
- **Otimização**: Sugestões automáticas

#### Automações
- **Triggers**: Eventos que iniciam fluxos
- **Ações**: Sequências de mensagens
- **Personalização**: Dados dinâmicos
- **Performance**: Métricas de conversão

### 🎯 Fluxos de Marketing

#### Fluxo: Nova Campanha
1. **Objetivo** → Lead generation / Branding
2. **Audiência** → Segmentação detalhada
3. **Criativo** → Assets e mensagens
4. **Orçamento** → CPA/CPL target
5. **Agendamento** → Launch e monitoring

---

## 4. Administração

### 🎯 Objetivo
Interface técnica para gestão de usuários, configurações do sistema e integrações.

### 👥 Usuários Alvo
- **Perfil**: Administradores do sistema
- **Nível de permissão**: Controle total do sistema
- **Tempo de sessão**: 1-2 horas diárias

### 🎨 Design System

#### Interface Técnica
- **Tabelas**: Dados tabulares organizados
- **Formulários**: Configurações estruturadas
- **Status**: Estados de sistemas e integrações
- **Ações**: Botões para operações críticas

#### Cores de Sistema
- **Sucesso**: Verde para operações concluídas
- **Erro**: Vermelho para falhas
- **Aviso**: Amarelo para atenção
- **Info**: Azul para informações

### ⚙️ Funcionalidades Administrativas

#### Gestão de Usuários
- **CRUD completo**: Create, Read, Update, Delete
- **Permissões**: Controle de acesso por módulo
- **Status**: Ativação/desativação
- **Perfis**: Associação de roles

#### Configurações
- **Sistema**: Parâmetros globais
- **Integrações**: APIs e webhooks
- **Backup**: Gestão de dados
- **Logs**: Auditoria de ações

---

## 🎯 Princípios UX Gerais

### 1. **Foco no Usuário**
- Cada interface atende necessidades específicas
- Redução de clicks para ações frequentes
- Information architecture otimizada por perfil

### 2. **Responsividade**
- Mobile-first approach
- Adaptação fluida entre dispositivos
- Performance otimizada

### 3. **Feedback Visual**
- Estados de loading em todas as operações
- Confirmações claras para ações críticas
- Indicadores de progresso

### 4. **Acessibilidade**
- Contraste adequado (WCAG 2.1)
- Navegação por teclado
- Textos alternativos para imagens

### 5. **Performance**
- Lazy loading de componentes
- Otimização de imagens
- Cache inteligente de dados

---

## 📱 Considerações Técnicas

### Framework
- **React 18** com TypeScript
- **Tailwind CSS** para estilização
- **Lucide React** para ícones

### Componentes Reutilizáveis
- **StatCard**: Métricas padronizadas
- **DataTable**: Listagens com sorting/filtros
- **FormControls**: Campos padronizados
- **StatusBadge**: Indicadores visuais

### Estados de Interface
- **Loading**: Skeleton screens
- **Empty**: Estados vazios informativos
- **Error**: Feedbacks de erro claros
- **Success**: Confirmações visuais

---

## 🚀 Próximos Passos

### Implementação
1. **Setup inicial**: Estrutura de pastas e componentes base
2. **Desenvolvimento**: Interface por interface
3. **Testes**: Usabilidade e responsividade
4. **Deploy**: Integração com backend

### Melhorias Futuras
- **Dark mode**: Tema escuro opcional
- **Personalização**: Widgets customizáveis
- **Analytics**: Heatmaps e gravação de sessões
- **Chat**: Suporte em tempo real

---

*Documento atualizado: 15/01/2024*
*Versão: 1.0*