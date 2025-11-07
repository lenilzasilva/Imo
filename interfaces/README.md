# Interfaces Específicas por Perfil

Este diretório contém as interfaces de usuário otimizadas para diferentes perfis de uso da plataforma imobiliária. Cada interface foi desenvolvida com foco nas necessidades específicas de cada tipo de usuário.

## 📁 Estrutura de Pastas

```
interfaces/
├── corretor/          # Dashboard do Corretor
├── gerente/           # Dashboard do Gerente  
├── marketing/         # Painel de Marketing
├── admin/             # Administração
├── AppRoutes.tsx      # Roteamento por perfil
├── usePermissions.tsx # Hook de permissões
└── DOCUMENTACAO-UX.md # Documentação completa
```

## 🎯 Perfis de Usuário

### 1. Dashboard do Corretor
**Localização:** `/interfaces/corretor/DashboardCorretor.tsx`

**Funcionalidades principais:**
- ✅ Gestão de leads atribuídos
- ✅ Agenda de visitas
- ✅ Métricas pessoais (vendas, comissões)
- ✅ Follow-ups pendentes
- ✅ Quick actions (contato, agendamento)

**Perfis que utilizam:**
- Corretores de imóveis

**Rota:** `/corretor` ou `/dashboard` (se role = 'corretor')

---

### 2. Dashboard do Gerente
**Localização:** `/interfaces/gerente/DashboardGerente.tsx`

**Funcionalidades principais:**
- 📊 Visão executiva da equipe
- 📈 Relatórios de performance
- 🎯 Gestão de metas
- 👥 Comparativo entre corretores
- 🚨 Alertas gerenciais

**Perfis que utilizam:**
- Gerentes
- Supervisores

**Rota:** `/gerente` ou `/dashboard` (se role = 'gerente')

---

### 3. Painel de Marketing
**Localização:** `/interfaces/marketing/PainelMarketing.tsx`

**Funcionalidades principais:**
- 📢 Criação de campanhas
- 🤖 Gestão de automações
- 📊 Métricas de marketing digital
- 💰 Performance por canal (Facebook, Instagram, Google)
- 🎯 Segmentação de audiência

**Perfis que utilizam:**
- Profissionais de marketing
- Gestores de mídia paga

**Rota:** `/marketing` ou `/dashboard` (se role = 'marketing')

---

### 4. Administração
**Localização:** `/interfaces/admin/Administracao.tsx`

**Funcionalidades principais:**
- 👥 Gestão de usuários
- 🔐 Controle de permissões
- ⚙️ Configurações do sistema
- 🔗 Integrações com APIs
- 📊 Métricas técnicas

**Perfis que utilizam:**
- Administradores do sistema
- Desenvolvedores

**Rota:** `/admin` ou `/dashboard` (se role = 'admin')

---

## 🚀 Como Integrar

### 1. Copiar Arquivos
Copie todos os arquivos da pasta `interfaces/` para o projeto principal:

```bash
cp -r interfaces/* /caminho/para/projeto/src/interfaces/
```

### 2. Atualizar Roteamento
Substitua o arquivo principal de rotas pelo `AppRoutes.tsx`:

```typescript
// src/App.tsx
import AppRoutes from './interfaces/AppRoutes';

function App() {
  return <AppRoutes />;
}
```

### 3. Configurar Permissões
Use o hook de permissões nos componentes:

```typescript
import { usePermissions } from './interfaces/usePermissions';

function MyComponent() {
  const { hasPermission, canAccess } = usePermissions();
  
  if (!canAccess(['admin', 'gerente'])) {
    return <AcessoNegado />;
  }
  
  return (
    <>
      {hasPermission('leads', 'write') && <BotaoNovoLead />}
      {hasPermission('users', 'admin') && <BotaoGerenciarUsuarios />}
    </>
  );
}
```

### 4. Atualizar Layout
Modifique o `DashboardLayout` para usar o sistema de navegação baseado em permissões:

```typescript
import { usePermissions } from '@/interfaces/usePermissions';

export default function DashboardLayout({ children }) {
  const { getSidebarNavigation, getDashboardTitle } = usePermissions();
  const navigation = getSidebarNavigation();
  
  return (
    <div className="flex">
      <Sidebar navigation={navigation} />
      <main>
        <h1>{getDashboardTitle()}</h1>
        {children}
      </main>
    </div>
  );
}
```

---

## 🔧 Configuração de Perfis

### Atualizar Roles no Banco

```sql
-- Atualizar perfil do usuário para corretor
UPDATE profiles 
SET role = 'corretor' 
WHERE email = 'corretor@email.com';

-- Atualizar perfil do usuário para gerente
UPDATE profiles 
SET role = 'gerente' 
WHERE email = 'gerente@email.com';

-- Atualizar perfil do usuário para marketing
UPDATE profiles 
SET role = 'marketing' 
WHERE email = 'marketing@email.com';

-- Atualizar perfil do usuário para admin
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'admin@email.com';
```

### Teste de Perfis

```typescript
// Script para testar diferentes perfis
const profiles = [
  { email: 'corretor@teste.com', role: 'corretor' },
  { email: 'gerente@teste.com', role: 'gerente' },
  { email: 'marketing@teste.com', role: 'marketing' },
  { email: 'admin@teste.com', role: 'admin' },
];

profiles.forEach(profile => {
  console.log(`Email: ${profile.email}`);
  console.log(`Role: ${profile.role}`);
  console.log(`Dashboard: /${profile.role}`);
  console.log('---');
});
```

---

## 📱 Responsividade

Todas as interfaces seguem o padrão responsivo:

### Desktop (>1024px)
- Layout completo com sidebar
- Grid de 3-4 colunas para métricas
- Tabelas com todas as colunas
- Hover states habilitados

### Tablet (768px-1024px)
- Sidebar colapsível
- Grid de 2-3 colunas
- Tabelas com scroll horizontal
- Touch-friendly buttons

### Mobile (<768px)
- Menu hambúrguer
- Grid de 1 coluna
- Cards empilhados
- Optimizado para touch

---

## 🎨 Sistema de Design

### Cores por Perfil
- **Corretor**: Verde (#16A34A) - Foco em conversão
- **Gerente**: Roxo (#9333EA) - Executive feel
- **Marketing**: Azul (#2563EB) - Digital/tech
- **Admin**: Laranja (#EA580C) - Technical/system

### Componentes Reutilizáveis

#### StatCard
```typescript
interface StatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange';
  urgent?: boolean;
}
```

#### StatusBadge
```typescript
interface StatusBadgeProps {
  status: 'ativo' | 'inativo' | 'pendente' | 'concluido';
  size?: 'sm' | 'md' | 'lg';
}
```

#### PermissionGate
```typescript
interface PermissionGateProps {
  requiredRole: string;
  fallback?: React.ComponentType;
  children: React.ComponentType;
}
```

---

## 🔒 Segurança

### Verificações de Permissões

```typescript
// Middleware de proteção de rota
function withPermission(Component, requiredPermission) {
  return function ProtectedComponent(props) {
    const { hasPermission } = usePermissions();
    
    if (!hasPermission(requiredPermission)) {
      return <Redirect to="/dashboard" />;
    }
    
    return <Component {...props} />;
  };
}

// Uso
const ProtectedLeads = withPermission(LeadsPage, 'leads');
const ProtectedUsers = withPermission(UsersPage, 'users');
```

### Sanitização de Dados

```typescript
// Todos os dados dos usuários são sanitizados
const cleanUserData = (user: any) => ({
  id: sanitize(user.id),
  email: sanitize(user.email),
  name: sanitize(user.full_name),
  role: validateRole(user.role),
});
```

---

## 📊 Métricas de UX

### Objetivos de Performance
- **Load Time**: < 2 segundos
- **First Contentful Paint**: < 1.5 segundos
- **Time to Interactive**: < 3 segundos

### Métricas de Usabilidade
- **Click-through Rate**: Ações frequentes
- **Task Completion**: Fluxos principais
- **Error Rate**: Erros de interface
- **Satisfaction Score**: Avaliação subjetiva

---

## 🧪 Testes

### Teste de Usabilidade
```typescript
// Cenários de teste por perfil
const testScenarios = {
  corretor: [
    'Login e visualização do dashboard',
    'Contato com lead via WhatsApp',
    'Agendamento de visita',
    'Registro de follow-up',
  ],
  gerente: [
    'Login e visualização executiva',
    'Análise de performance da equipe',
    'Redistribuição de metas',
    'Geração de relatórios',
  ],
  marketing: [
    'Criação de nova campanha',
    'Configuração de automação',
    'Monitoramento de performance',
    'Otimização de budgets',
  ],
  admin: [
    'Gestão de usuários',
    'Configuração de integrações',
    'Backup de dados',
    'Análise de logs',
  ],
};
```

### Teste de Responsividade
```bash
# Teste manual em diferentes resoluções
# Desktop: 1920x1080
# Tablet: 768x1024  
# Mobile: 375x667

# Teste automatizado com Cypress
cypress run --spec "cypress/e2e/responsive/**"
```

---

## 🚀 Deploy

### Build de Produção
```bash
# Build otimizado
npm run build

# Verificação de performance
npm run analyze

# Deploy da aplicação
npm run deploy
```

### Configuração de Ambiente
```env
# .env.production
REACT_APP_API_URL=https://api.imobiliaria.com
REACT_APP_ENABLE_DEBUG=false
REACT_APP_VERSION=1.0.0
```

---

## 📝 Changelog

### v1.0.0 (Atual)
- ✅ Dashboard do Corretor
- ✅ Dashboard do Gerente
- ✅ Painel de Marketing
- ✅ Administração
- ✅ Sistema de permissões
- ✅ Documentação UX
- ✅ Roteamento dinâmico

### v1.1.0 (Planejado)
- 🔄 Dark mode
- 🔄 Widgets personalizáveis
- 🔄 Analytics avançados
- 🔄 Integrações com WhatsApp

---

## 🤝 Contribuição

### Como Contribuir
1. Fork o repositório
2. Crie uma branch para sua feature
3. Implemente as mudanças
4. Adicione testes
5. Envie o Pull Request

### Padrões de Código
- Use TypeScript para type safety
- Siga o ESLint configuration
- Componentes funcionais com hooks
-命名 convention: camelCase para variáveis, PascalCase para componentes

---

## 📞 Suporte

Para dúvidas sobre implementação:
- 📧 Email: suporte@imobiliaria.com
- 📱 WhatsApp: (11) 99999-9999
- 💬 Chat: Disponível no sistema
- 📖 Documentação: `/docs`

---

*Última atualização: 15/01/2024*
*Versão: 1.0.0*