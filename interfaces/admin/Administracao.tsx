import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Settings, 
  Users, 
  Shield, 
  Database, 
  Globe,
  Mail,
  Phone,
  Key,
  Lock,
  Unlock,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Check,
  X,
  AlertTriangle,
  Activity,
  Server,
  Zap,
  CreditCard,
  Bell,
  UserPlus,
  UserMinus,
  Save
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalProfiles: number;
  integrationsActive: number;
  storageUsed: number;
  apiCalls: number;
  uptime: number;
}

interface User {
  id: string;
  email: string;
  full_name: string | null;
  role: 'corretor' | 'gerente' | 'marketing' | 'admin';
  is_active: boolean;
  last_sign_in: string | null;
  created_at: string;
  avatar_url: string | null;
}

interface Integration {
  id: string;
  name: string;
  type: 'email' | 'whatsapp' | 'crm' | 'payment' | 'analytics';
  status: 'connected' | 'disconnected' | 'error';
  api_key: string | null;
  last_sync: string | null;
  description: string;
}

interface ConfigSetting {
  id: string;
  key: string;
  value: string;
  description: string;
  category: string;
  updated_at: string;
}

export default function Administracao() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activeUsers: 0,
    totalProfiles: 0,
    integrationsActive: 0,
    storageUsed: 0,
    apiCalls: 0,
    uptime: 99.9,
  });
  const [users, setUsers] = useState<User[]>([]);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [settings, setSettings] = useState<ConfigSetting[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'permissions' | 'integrations' | 'settings'>('users');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  async function loadAdminData() {
    try {
      // Métricas administrativas
      const [
        { count: totalUsers },
        { count: activeUsers },
        { count: totalProfiles },
        { data: usersData }
      ] = await Promise.all([
        supabase.auth.admin.listUsers().then(res => ({ count: res.data.users?.length || 0 })),
        supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('profiles').select('*').order('created_at', { ascending: false })
      ]);

      setStats({
        totalUsers: totalUsers,
        activeUsers: activeUsers || 0,
        totalProfiles: totalProfiles || 0,
        integrationsActive: 4,
        storageUsed: 2.3, // GB
        apiCalls: 15420,
        uptime: 99.9,
      });

      setUsers(usersData || []);

      // Integrações simuladas (em produção viriam do banco)
      setIntegrations([
        {
          id: '1',
          name: 'Mailchimp',
          type: 'email',
          status: 'connected',
          api_key: 'mk_****1234',
          last_sync: '2024-01-15T10:30:00Z',
          description: 'Gerenciamento de newsletters e email marketing'
        },
        {
          id: '2',
          name: 'Twilio WhatsApp',
          type: 'whatsapp',
          status: 'connected',
          api_key: 'tw_****5678',
          last_sync: '2024-01-15T09:15:00Z',
          description: 'Automação de mensagens WhatsApp'
        },
        {
          id: '3',
          name: 'Salesforce CRM',
          type: 'crm',
          status: 'error',
          api_key: 'sf_****9012',
          last_sync: '2024-01-14T16:20:00Z',
          description: 'Integração com CRM corporativo'
        },
        {
          id: '4',
          name: 'Stripe Payments',
          type: 'payment',
          status: 'connected',
          api_key: 'st_****3456',
          last_sync: '2024-01-15T11:00:00Z',
          description: 'Processamento de pagamentos online'
        }
      ]);

      // Configurações do sistema
      setSettings([
        {
          id: '1',
          key: 'app_name',
          value: 'Plataforma Imobiliária',
          description: 'Nome da aplicação',
          category: 'geral',
          updated_at: '2024-01-10T00:00:00Z'
        },
        {
          id: '2',
          key: 'default_currency',
          value: 'BRL',
          description: 'Moeda padrão do sistema',
          category: 'financeiro',
          updated_at: '2024-01-10T00:00:00Z'
        },
        {
          id: '3',
          key: 'max_lead_score',
          value: '100',
          description: 'Pontuação máxima para leads',
          category: 'leads',
          updated_at: '2024-01-10T00:00:00Z'
        },
        {
          id: '4',
          key: 'auto_assign_leads',
          value: 'true',
          description: 'Atribuição automática de leads',
          category: 'leads',
          updated_at: '2024-01-10T00:00:00Z'
        }
      ]);

    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    {
      title: 'Usuários Totais',
      value: stats.totalUsers,
      subtitle: 'Cadastrados',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Usuários Ativos',
      value: stats.activeUsers,
      subtitle: 'Conectados',
      icon: Activity,
      color: 'green'
    },
    {
      title: 'Perfis Criados',
      value: stats.totalProfiles,
      subtitle: 'No sistema',
      icon: Shield,
      color: 'purple'
    },
    {
      title: 'Integrações',
      value: stats.integrationsActive,
      subtitle: 'Conectadas',
      icon: Database,
      color: 'orange'
    },
    {
      title: 'Armazenamento',
      value: `${stats.storageUsed} GB`,
      subtitle: 'De 10 GB',
      icon: Server,
      color: 'yellow'
    },
    {
      title: 'Uptime',
      value: `${stats.uptime}%`,
      subtitle: 'Disponibilidade',
      icon: Zap,
      color: 'green'
    },
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700';
      case 'gerente': return 'bg-purple-100 text-purple-700';
      case 'marketing': return 'bg-blue-100 text-blue-700';
      case 'corretor': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getIntegrationIcon = (type: string) => {
    switch (type) {
      case 'email': return Mail;
      case 'whatsapp': return Phone;
      case 'crm': return Database;
      case 'payment': return CreditCard;
      case 'analytics': return Activity;
      default: return Globe;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
      case 'ativo':
      case 'ativa':
        return 'text-green-600 bg-green-100';
      case 'error':
      case 'inativo':
      case 'inativa':
        return 'text-red-600 bg-red-100';
      case 'disconnected':
      case 'pausada':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Administração</h1>
            <p className="text-gray-600 mt-1">Gestão de usuários, configurações e integrações</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <RefreshCw className="w-4 h-4" />
              Sincronizar
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card) => (
            <div key={card.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${card.color}-100`}>
                  <card.icon className={`w-6 h-6 text-${card.color}-600`} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-sm font-medium text-gray-900">{card.title}</p>
              <p className="text-xs text-gray-500 mt-1">{card.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'users', name: 'Usuários', icon: Users },
                { id: 'permissions', name: 'Permissões', icon: Shield },
                { id: 'integrations', name: 'Integrações', icon: Database },
                { id: 'settings', name: 'Configurações', icon: Settings }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Tab: Usuários */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <div className="relative">
                      <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Buscar usuários..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option>Todos os perfis</option>
                      <option>Admin</option>
                      <option>Gerente</option>
                      <option>Marketing</option>
                      <option>Corretor</option>
                    </select>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    <UserPlus className="w-4 h-4" />
                    Novo usuário
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Usuário</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Perfil</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Último acesso</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-blue-600">
                                  {user.full_name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{user.full_name || 'Sem nome'}</p>
                                <p className="text-sm text-gray-500">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              user.is_active ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'
                            }`}>
                              {user.is_active ? 'Ativo' : 'Inativo'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500">
                            {user.last_sign_in ? new Date(user.last_sign_in).toLocaleDateString('pt-BR') : 'Nunca'}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Edit className="w-4 h-4 text-gray-500" />
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                {user.is_active ? (
                                  <Lock className="w-4 h-4 text-red-500" />
                                ) : (
                                  <Unlock className="w-4 h-4 text-green-500" />
                                )}
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab: Integrações */}
            {activeTab === 'integrations' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Integrações Ativas</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Plus className="w-4 h-4" />
                    Nova integração
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {integrations.map((integration) => {
                    const IconComponent = getIntegrationIcon(integration.type);
                    return (
                      <div key={integration.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <IconComponent className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{integration.name}</h4>
                              <p className="text-sm text-gray-500">{integration.type}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(integration.status)}`}>
                            {integration.status}
                          </span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-4">{integration.description}</p>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">API Key:</span>
                            <span className="font-mono text-gray-900">{integration.api_key}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Última sincronização:</span>
                            <span className="text-gray-900">
                              {integration.last_sync ? new Date(integration.last_sync).toLocaleString('pt-BR') : 'Nunca'}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <Settings className="w-4 h-4" />
                            Configurar
                          </button>
                          {integration.status === 'connected' ? (
                            <button className="px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
                              <Pause className="w-4 h-4" />
                            </button>
                          ) : (
                            <button className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                              <Play className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab: Configurações */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Configurações do Sistema</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Save className="w-4 h-4" />
                    Salvar alterações
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {['geral', 'financeiro', 'leads', 'marketing'].map((category) => (
                    <div key={category} className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4 capitalize">{category}</h4>
                      <div className="space-y-4">
                        {settings.filter(setting => setting.category === category).map((setting) => (
                          <div key={setting.id} className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">
                              {setting.description}
                            </label>
                            <input
                              type="text"
                              value={setting.value}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <p className="text-xs text-gray-500">
                              Chave: {setting.key} • Atualizado: {new Date(setting.updated_at).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Permissões */}
            {activeTab === 'permissions' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Permissões por Perfil</h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Módulo</th>
                        <th className="text-center py-3 px-4 font-medium text-gray-900">Admin</th>
                        <th className="text-center py-3 px-4 font-medium text-gray-900">Gerente</th>
                        <th className="text-center py-3 px-4 font-medium text-gray-900">Marketing</th>
                        <th className="text-center py-3 px-4 font-medium text-gray-900">Corretor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { module: 'Usuários', admin: true, gerente: false, marketing: false, corretor: false },
                        { module: 'Configurações', admin: true, gerente: true, marketing: false, corretor: false },
                        { module: 'Relatórios', admin: true, gerente: true, marketing: true, corretor: false },
                        { module: 'Campanhas', admin: true, gerente: true, marketing: true, corretor: false },
                        { module: 'Leads', admin: true, gerente: true, marketing: true, corretor: true },
                        { module: 'Imóveis', admin: true, gerente: true, marketing: true, corretor: true }
                      ].map((permission) => (
                        <tr key={permission.module} className="border-b border-gray-100">
                          <td className="py-3 px-4 font-medium text-gray-900">{permission.module}</td>
                          <td className="py-3 px-4 text-center">
                            {permission.admin ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-600 mx-auto" />
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {permission.gerente ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-600 mx-auto" />
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {permission.marketing ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-600 mx-auto" />
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {permission.corretor ? (
                              <Check className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-red-600 mx-auto" />
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}