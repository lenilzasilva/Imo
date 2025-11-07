import { useAuth } from '@/contexts/AuthContext';

interface Permission {
  module: string;
  read: boolean;
  write: boolean;
  delete: boolean;
  admin: boolean;
}

// Definição de permissões por perfil
const PERMISSIONS: Record<string, Permission[]> = {
  admin: [
    { module: 'users', read: true, write: true, delete: true, admin: true },
    { module: 'settings', read: true, write: true, delete: true, admin: true },
    { module: 'reports', read: true, write: true, delete: true, admin: true },
    { module: 'campaigns', read: true, write: true, delete: true, admin: true },
    { module: 'leads', read: true, write: true, delete: true, admin: true },
    { module: 'properties', read: true, write: true, delete: true, admin: true },
  ],
  gerente: [
    { module: 'users', read: true, write: false, delete: false, admin: false },
    { module: 'settings', read: true, write: false, delete: false, admin: false },
    { module: 'reports', read: true, write: true, delete: false, admin: false },
    { module: 'campaigns', read: true, write: false, delete: false, admin: false },
    { module: 'leads', read: true, write: true, delete: false, admin: false },
    { module: 'properties', read: true, write: true, delete: false, admin: false },
  ],
  marketing: [
    { module: 'users', read: false, write: false, delete: false, admin: false },
    { module: 'settings', read: false, write: false, delete: false, admin: false },
    { module: 'reports', read: true, write: true, delete: false, admin: false },
    { module: 'campaigns', read: true, write: true, delete: true, admin: false },
    { module: 'leads', read: true, write: true, delete: false, admin: false },
    { module: 'properties', read: true, write: false, delete: false, admin: false },
  ],
  corretor: [
    { module: 'users', read: false, write: false, delete: false, admin: false },
    { module: 'settings', read: false, write: false, delete: false, admin: false },
    { module: 'reports', read: false, write: false, delete: false, admin: false },
    { module: 'campaigns', read: false, write: false, delete: false, admin: false },
    { module: 'leads', read: true, write: true, delete: false, admin: false },
    { module: 'properties', read: true, write: true, delete: false, admin: false },
  ],
};

export function usePermissions() {
  const { profile } = useAuth();

  const hasPermission = (module: string, action: 'read' | 'write' | 'delete' | 'admin' = 'read'): boolean => {
    if (!profile?.role) return false;
    
    const rolePermissions = PERMISSIONS[profile.role];
    if (!rolePermissions) return false;

    const permission = rolePermissions.find(p => p.module === module);
    return permission ? permission[action] : false;
  };

  const canAccess = (roles: string[]): boolean => {
    if (!profile?.role) return false;
    return roles.includes(profile.role);
  };

  const getDashboardRoute = (): string => {
    if (!profile?.role) return '/dashboard';
    
    switch (profile.role) {
      case 'corretor':
        return '/corretor';
      case 'gerente':
        return '/gerente';
      case 'marketing':
        return '/marketing';
      case 'admin':
        return '/admin';
      default:
        return '/dashboard';
    }
  };

  const getDashboardTitle = (): string => {
    if (!profile?.role) return 'Dashboard';
    
    switch (profile.role) {
      case 'corretor':
        return 'Meu Dashboard';
      case 'gerente':
        return 'Dashboard Executivo';
      case 'marketing':
        return 'Painel de Marketing';
      case 'admin':
        return 'Administração';
      default:
        return 'Dashboard';
    }
  };

  const getSidebarNavigation = () => {
    if (!profile?.role) return [];

    const baseNavigation = [
      { name: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { name: 'Imóveis', href: '/properties', icon: 'Building2', required: 'leads' },
      { name: 'Leads', href: '/leads', icon: 'Users', required: 'leads' },
    ];

    const roleSpecificNavigation = {
      corretor: [
        { name: 'Minha Agenda', href: '/corretor/agenda', icon: 'Calendar', required: 'leads' },
      ],
      gerente: [
        { name: 'Analytics', href: '/analytics', icon: 'BarChart3', required: 'reports' },
        { name: 'Equipe', href: '/gerente/equipe', icon: 'Users', required: 'users' },
        { name: 'Metas', href: '/gerente/metas', icon: 'Target', required: 'reports' },
      ],
      marketing: [
        { name: 'Campanhas', href: '/campaigns', icon: 'Megaphone', required: 'campaigns' },
        { name: 'Automações', href: '/marketing/automations', icon: 'Zap', required: 'campaigns' },
        { name: 'Leads', href: '/leads', icon: 'Users', required: 'leads' },
      ],
      admin: [
        { name: 'Usuários', href: '/admin/users', icon: 'Users', required: 'users' },
        { name: 'Integrações', href: '/admin/integrations', icon: 'Database', required: 'settings' },
        { name: 'Configurações', href: '/admin/settings', icon: 'Settings', required: 'settings' },
        { name: 'Logs', href: '/admin/logs', icon: 'FileText', required: 'settings' },
      ],
    };

    const navigation = [...baseNavigation];

    if (roleSpecificNavigation[profile.role as keyof typeof roleSpecificNavigation]) {
      navigation.push(...roleSpecificNavigation[profile.role as keyof typeof roleSpecificNavigation]);
    }

    // Filtrar navegação baseada nas permissões
    return navigation.filter(item => {
      if (!item.required) return true;
      return hasPermission(item.required, 'read');
    });
  };

  return {
    profile,
    hasPermission,
    canAccess,
    getDashboardRoute,
    getDashboardTitle,
    getSidebarNavigation,
  };
}