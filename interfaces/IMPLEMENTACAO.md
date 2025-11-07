# Guia de Implementação das Interfaces

Este guia passo-a-passo mostra como integrar as interfaces específicas no projeto existente.

## 📋 Pré-requisitos

- ✅ Projeto React já configurado
- ✅ TypeScript configurado
- ✅ Tailwind CSS configurado
- ✅ React Router configurado
- ✅ Supabase configurado

## 🔧 Passos de Implementação

### Passo 1: Backup do Projeto Atual

```bash
# Fazer backup dos arquivos principais
cp src/App.tsx src/App.tsx.backup
cp src/components/layout/DashboardLayout.tsx src/components/layout/DashboardLayout.tsx.backup
cp src/pages/dashboard/DashboardPage.tsx src/pages/dashboard/DashboardPage.tsx.backup
```

### Passo 2: Copiar Arquivos das Interfaces

```bash
# Criar estrutura de pastas
mkdir -p src/interfaces/{corretor,gerente,marketing,admin}

# Copiar interfaces específicas
cp interfaces/corretor/DashboardCorretor.tsx src/interfaces/corretor/
cp interfaces/gerente/DashboardGerente.tsx src/interfaces/gerente/
cp interfaces/marketing/PainelMarketing.tsx src/interfaces/marketing/
cp interfaces/admin/Administracao.tsx src/interfaces/admin/

# Copiar utilitários
cp interfaces/AppRoutes.tsx src/interfaces/
cp interfaces/usePermissions.tsx src/hooks/
```

### Passo 3: Atualizar o App.tsx Principal

**Substitua o conteúdo de `src/App.tsx` por:**

```typescript
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Import das interfaces específicas
import DashboardCorretor from './interfaces/corretor/DashboardCorretor';
import DashboardGerente from './interfaces/gerente/DashboardGerente';
import PainelMarketing from './interfaces/marketing/PainelMarketing';
import Administracao from './interfaces/admin/Administracao';

// Import das páginas existentes
import DashboardPage from './pages/dashboard/DashboardPage';
import LeadsPage from './pages/leads/LeadsPage';
import PropertiesPage from './pages/properties/PropertiesPage';
import CampaignsPage from './pages/campaigns/CampaignsPage';
import AnalyticsPage from './pages/analytics/AnalyticsPage';
import SettingsPage from './pages/settings/SettingsPage';
import LoginPage from './pages/LoginPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
}

// Componente para roteamento baseado em perfil
function ProfileBasedRoute() {
  const { profile } = useAuth();

  const getDashboardComponent = () => {
    switch (profile?.role) {
      case 'corretor':
        return <DashboardCorretor />;
      case 'gerente':
        return <DashboardGerente />;
      case 'marketing':
        return <PainelMarketing />;
      case 'admin':
        return <Administracao />;
      default:
        return <DashboardPage />;
    }
  };

  return getDashboardComponent();
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          {/* Rotas específicas por perfil */}
          <Route path="/" element={
            <ProtectedRoute>
              <ProfileBasedRoute />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <ProfileBasedRoute />
            </ProtectedRoute>
          } />

          {/* Rotas específicas */}
          <Route path="/corretor" element={
            <ProtectedRoute>
              <DashboardCorretor />
            </ProtectedRoute>
          } />

          <Route path="/gerente" element={
            <ProtectedRoute>
              <DashboardGerente />
            </ProtectedRoute>
          } />

          <Route path="/marketing" element={
            <ProtectedRoute>
              <PainelMarketing />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute>
              <Administracao />
            </ProtectedRoute>
          } />

          {/* Rotas compartilhadas */}
          <Route path="/leads" element={<ProtectedRoute><LeadsPage /></ProtectedRoute>} />
          <Route path="/properties" element={<ProtectedRoute><PropertiesPage /></ProtectedRoute>} />
          <Route path="/campaigns" element={<ProtectedRoute><CampaignsPage /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
```

### Passo 4: Atualizar o DashboardLayout

**Atualize `src/components/layout/DashboardLayout.tsx` para usar o sistema de permissões:**

```typescript
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePermissions } from '@/hooks/usePermissions';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Megaphone, 
  BarChart3, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: LayoutProps) {
  const { profile, signOut } = useAuth();
  const { getDashboardTitle, getSidebarNavigation } = usePermissions();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = getSidebarNavigation();

  async function handleSignOut() {
    await signOut();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h1 className="text-xl font-bold text-gray-900">
              {getDashboardTitle()}
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const IconComponent = getIconComponent(item.icon);
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <IconComponent className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 px-4 py-3 mb-2">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                {profile?.full_name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {profile?.full_name || 'Usuário'}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {profile?.role || 'corretor'}
                </p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Mobile header */}
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">
              {getDashboardTitle()}
            </h1>
            <div className="w-10" />
          </div>
        </header>

        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

// Função auxiliar para mapear ícones
function getIconComponent(iconName: string) {
  const icons = {
    LayoutDashboard,
    Building2,
    Users,
    Megaphone,
    BarChart3,
    Settings
  };
  return icons[iconName as keyof typeof icons] || LayoutDashboard;
}
```

### Passo 5: Atualizar o Contexto de Autenticação

**Certifique-se que `src/contexts/AuthContext.tsx` tem os tipos corretos:**

```typescript
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, Profile } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';

// Certifique-se que o tipo Profile inclui o role
export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: 'corretor' | 'gerente' | 'marketing' | 'admin';
  phone: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

// ... resto do contexto continua igual
```

### Passo 6: Atualizar o Banco de Dados

**Execute as migrações SQL para atualizar os roles:**

```sql
-- 1. Adicionar role aos perfis existentes se não existir
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'corretor';

-- 2. Atualizar roles dos usuários de teste
UPDATE profiles 
SET role = CASE 
  WHEN email LIKE '%corretor%' THEN 'corretor'
  WHEN email LIKE '%gerente%' THEN 'gerente'  
  WHEN email LIKE '%marketing%' THEN 'marketing'
  WHEN email LIKE '%admin%' THEN 'admin'
  ELSE 'corretor'
END;

-- 3. Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_leads_assigned_to ON leads(assigned_to);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
```

### Passo 7: Atualizar Types do Supabase

**Certifique-se que `src/lib/supabase.ts` tem os tipos corretos:**

```typescript
export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: 'corretor' | 'gerente' | 'marketing' | 'admin';
  phone: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ... outros tipos
```

### Passo 8: Testar a Implementação

**Script de teste para verificar se tudo está funcionando:**

```bash
# 1. Build do projeto
npm run build

# 2. Verificar se não há erros de TypeScript
npx tsc --noEmit

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

**Teste de usuários em diferentes roles:**

```typescript
// Script para testar perfis no console do navegador
const testUsers = [
  { email: 'corretor@test.com', password: '123456', expectedRole: 'corretor' },
  { email: 'gerente@test.com', password: '123456', expectedRole: 'gerente' },
  { email: 'marketing@test.com', password: '123456', expectedRole: 'marketing' },
  { email: 'admin@test.com', password: '123456', expectedRole: 'admin' },
];

testUsers.forEach(user => {
  console.log(`Testing user: ${user.email}`);
  console.log(`Expected role: ${user.expectedRole}`);
  console.log(`Dashboard should be: /${user.expectedRole}`);
  console.log('---');
});
```

### Passo 9: Deploy

```bash
# Build final
npm run build

# Deploy da aplicação
# (usar seu método preferido: Vercel, Netlify, etc.)
```

## ✅ Checklist de Validação

- [ ] Dashboard carrega corretamente para cada role
- [ ] Sidebar mostra apenas menu permitido
- [ ] Usuários conseguem fazer logout
- [ ] Navegação funciona entre páginas
- [ ] Responsividade funciona em mobile/tablet
- [ ] Dados carregam sem erros
- [ ] Permissões são respeitadas

## 🚨 Troubleshooting

### Erro: "Module not found"
```bash
# Verificar se os imports estão corretos
# Verificar se as pastas estão na estrutura correta
ls -la src/interfaces/
```

### Erro: "Profile is null"
```bash
# Verificar se o banco tem perfis com roles
SELECT id, email, role FROM profiles WHERE role IS NOT NULL LIMIT 5;
```

### Erro: "Permission denied"
```typescript
// Verificar se o hook usePermissions está sendo usado corretamente
const { hasPermission } = usePermissions();
// Não deve dar erro se o usuário estiver logado
```

## 📞 Suporte

Se encontrar problemas durante a implementação:
1. Verifique o console do navegador para erros
2. Confirme que os tipos TypeScript estão corretos
3. Valide que os dados do banco estão presentes
4. Teste com usuários de cada role

---

*Guia de Implementação v1.0*
*Data: 15/01/2024*