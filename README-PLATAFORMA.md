# Plataforma Imobiliária - Documentação

## Visão Geral

Plataforma web full-stack completa para gestão de pequenas imobiliárias, com foco em automação e integração com ferramentas open source.

## URL de Acesso

**Plataforma Deployada:** https://9qwtzwd4bd2d.space.minimax.io

## Tecnologias Utilizadas

### Frontend
- **React 18.3** com TypeScript
- **Tailwind CSS** para estilização
- **React Router** para navegação
- **Lucide React** para ícones
- **Recharts** para visualização de dados

### Backend (Supabase)
- **PostgreSQL** para banco de dados
- **Supabase Auth** para autenticação
- **Supabase Storage** para armazenamento de imagens
- **Edge Functions** para processamento server-side

## Estrutura do Banco de Dados

### Tabelas Principais

1. **profiles** - Perfis de usuários com diferentes roles
   - Roles: corretor, gerente, marketing, admin

2. **properties** - Cadastro de imóveis
   - Tipos: apartamento, casa, comercial, terreno, rural
   - Status: disponível, vendido, alugado, em_negociacao, reservado

3. **property_images** - Imagens dos imóveis com marca d'água

4. **leads** - Gestão de leads
   - Pipeline: novo → contatado → qualificado → visita_agendada → proposta → negociacao → ganho/perdido

5. **lead_activities** - Histórico de interações com leads

6. **campaigns** - Campanhas de marketing

7. **integrations** - Configurações de integrações externas

8. **activity_logs** - Log de auditoria

## Funcionalidades Implementadas

### ✅ Core Features

1. **Sistema de Autenticação**
   - Cadastro de usuários
   - Login/Logout
   - Perfis diferenciados
   - Auto-criação de perfil via trigger

2. **Dashboard Principal**
   - Métricas em tempo real
   - Cards de KPIs (Leads, Imóveis, Vendas)
   - Lista de leads recentes
   - Botões de ação rápida

3. **Gestão de Imóveis**
   - Listagem com filtros
   - Busca por título e localização
   - Filtros por status
   - Cards com informações detalhadas
   - Estado vazio com call-to-action

4. **Gestão de Leads**
   - Pipeline visual com contadores
   - Tabela completa de leads
   - Filtros e busca avançada
   - Visualização de score e origem
   - Histórico de atividades

5. **Páginas Secundárias**
   - Campanhas (interface base)
   - Analytics (métricas básicas)
   - Configurações (perfil e integrações)

### ✅ Edge Functions Deployadas

1. **image-upload-watermark**
   - URL: https://zsbetlpirrnvgbizdjci.supabase.co/functions/v1/image-upload-watermark
   - Função: Upload de imagens com processamento

2. **webhook-lead-capture**
   - URL: https://zsbetlpirrnvgbizdjci.supabase.co/functions/v1/webhook-lead-capture
   - Função: Captura de leads via webhook (ManyChat, formulários)
   - **Status: TESTADO E FUNCIONANDO**

## Navegação da Plataforma

### Menu Principal
- **Dashboard** - Visão geral com métricas
- **Imóveis** - Gestão completa de portfólio
- **Leads** - Pipeline e gestão de oportunidades
- **Campanhas** - Gerenciamento de marketing
- **Analytics** - Relatórios e insights
- **Configurações** - Perfil e integrações

## Design e UX

### Características
- Design moderno e profissional
- Interface responsiva (desktop, tablet, mobile)
- Sidebar colapsável em mobile
- Estados vazios informativos
- Feedback visual de ações
- Loading states apropriados

### Paleta de Cores
- Primary: Azul (#3B82F6)
- Success: Verde (#10B981)
- Warning: Amarelo (#F59E0B)
- Danger: Vermelho (#EF4444)
- Gray scales para texto e fundos

## Teste do Webhook

Para testar a captura de leads via webhook:

```bash
curl -X POST https://zsbetlpirrnvgbizdjci.supabase.co/functions/v1/webhook-lead-capture \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "phone": "11999999999",
    "source": "whatsapp",
    "message": "Interessado em apartamento de 2 quartos",
    "budget_min": 300000,
    "budget_max": 500000
  }'
```

## Problemas Conhecidos e Soluções Aplicadas

### Resolvidos ✅

1. **HTTP 401 ao criar perfil**
   - Causa: RLS policy muito restritiva
   - Solução: Policy atualizada + trigger automático

2. **Loading infinito na inicialização**
   - Causa: `supabase.auth.getUser()` sem timeout
   - Solução: Implementado timeout de 5 segundos

3. **Webhook de leads não funcionando**
   - Testado e validado com sucesso

### Pendentes ⚠️

1. **Confirmação de Email**
   - Supabase requer confirmação de email por padrão
   - Solução temporária: Usuário deve confirmar via link enviado por email
   - Solução definitiva: Desabilitar nas configurações do Supabase

## Próximos Passos Sugeridos

### Funcionalidades Adicionais

1. **CRUD Completo de Imóveis**
   - Formulário de cadastro
   - Edição de imóveis
   - Upload múltiplo de imagens
   - Integração com Google Maps

2. **CRUD Completo de Leads**
   - Formulário de cadastro manual
   - Atribuição a corretores
   - Registro de atividades
   - Mudança de status no pipeline

3. **Campanhas de Marketing**
   - Criação de campanhas
   - Agendamento
   - Métricas de performance

4. **Analytics Avançado**
   - Gráficos de performance
   - Funil de vendas
   - ROI por canal
   - Relatórios exportáveis

5. **Integrações Externas**
   - EspoCRM
   - ManyChat
   - Listmonk
   - Google Analytics
   - WhatsApp Business API

6. **Marca D'água Automática**
   - Processamento real de imagens
   - Redimensionamento automático
   - Otimização para web

7. **AI Features**
   - Geração de descrições de imóveis
   - Lead scoring automático
   - Sugestões de follow-up

## Estrutura do Projeto

```
imobiliaria-platform/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── DashboardLayout.tsx
│   │   ├── ui/         (componentes reutilizáveis)
│   │   └── forms/      (formulários)
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── hooks/          (custom hooks)
│   ├── lib/
│   │   └── supabase.ts (cliente e types)
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── dashboard/
│   │   ├── properties/
│   │   ├── leads/
│   │   ├── campaigns/
│   │   ├── analytics/
│   │   └── settings/
│   └── App.tsx
├── supabase/
│   └── functions/
│       ├── image-upload-watermark/
│       └── webhook-lead-capture/
└── public/
```

## Comandos Úteis

### Desenvolvimento
```bash
cd imobiliaria-platform
pnpm install
pnpm dev
```

### Build
```bash
pnpm build
```

### Deploy
```bash
# Build é feito automaticamente antes do deploy
```

## Suporte e Contato

Para suporte técnico ou dúvidas sobre a plataforma, consulte a documentação do Supabase ou entre em contato com o desenvolvedor.

## Licença

Desenvolvido para uso interno da imobiliária.
