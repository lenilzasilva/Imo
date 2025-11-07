import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Megaphone, 
  Target, 
  TrendingUp, 
  Users, 
  Mail, 
  MessageSquare,
  Facebook,
  Instagram,
  Search,
  Play,
  Pause,
  BarChart3,
  Calendar,
  Zap,
  DollarSign,
  Eye,
  MousePointer,
  ShoppingCart,
  Clock,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface MarketingStats {
  campanhasAtivas: number;
  totalLeads: number;
  ctr: number;
  cpl: number;
  conversao: number;
  roas: number;
  alcanceTotal: number;
  engagement: number;
}

interface Campanha {
  id: string;
  name: string;
  campaign_type: string;
  status: 'rascunho' | 'agendada' | 'ativa' | 'pausada' | 'finalizada';
  target_audience: any;
  content: any;
  scheduled_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  metrics: {
    impressions: number;
    clicks: number;
    conversions: number;
    cost: number;
  };
  created_at: string;
}

interface Automacao {
  id: string;
  name: string;
  type: 'email' | 'whatsapp' | 'sms';
  trigger: string;
  status: 'ativa' | 'pausada' | 'inativa';
  conversions: number;
  created_at: string;
}

export default function PainelMarketing() {
  const [stats, setStats] = useState<MarketingStats>({
    campanhasAtivas: 0,
    totalLeads: 0,
    ctr: 0,
    cpl: 0,
    conversao: 0,
    roas: 0,
    alcanceTotal: 0,
    engagement: 0,
  });
  const [campanhas, setCampanhas] = useState<Campanha[]>([]);
  const [automacoes, setAutomacoes] = useState<Automacao[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMarketingData();
  }, []);

  async function loadMarketingData() {
    try {
      // Métricas de marketing
      const [
        { count: campanhasAtivas },
        { data: campanhasData },
        { count: totalLeads },
        { data: leadsData }
      ] = await Promise.all([
        supabase.from('campaigns').select('*', { count: 'exact', head: true }).eq('status', 'ativa'),
        supabase.from('campaigns').select('*').order('created_at', { ascending: false }).limit(10),
        supabase.from('leads').select('*', { count: 'exact', head: true }).in('source', ['website', 'facebook', 'instagram', 'google_ads']),
        supabase.from('leads').select('*').in('source', ['website', 'facebook', 'instagram', 'google_ads']).limit(10)
      ]);

      // Calcular métricas consolidadas
      const totalImpressions = campanhasData?.reduce((acc, camp) => acc + (camp.metrics?.impressions || 0), 0) || 0;
      const totalClicks = campanhasData?.reduce((acc, camp) => acc + (camp.metrics?.clicks || 0), 0) || 0;
      const totalConversions = campanhasData?.reduce((acc, camp) => acc + (camp.metrics?.conversions || 0), 0) || 0;
      const totalCost = campanhasData?.reduce((acc, camp) => acc + (camp.metrics?.cost || 0), 0) || 0;
      
      const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
      const cpl = totalLeads && totalLeads > 0 ? totalCost / totalLeads : 0;
      const conversao = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;
      const roas = totalCost > 0 ? (totalConversions * 50000) / totalCost : 0; // Exemplo: R$ 50k por conversão

      setStats({
        campanhasAtivas: campanhasAtivas || 0,
        totalLeads: totalLeads || 0,
        ctr,
        cpl,
        conversao,
        roas,
        alcanceTotal: totalImpressions,
        engagement: totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0,
      });

      setCampanhas(campanhasData || []);

      // Automacões simuladas (seriam buscadas do banco em uma implementação real)
      setAutomacoes([
        {
          id: '1',
          name: 'Boas-vindas Newsletters',
          type: 'email',
          trigger: 'Lead novo',
          status: 'ativa',
          conversions: 45,
          created_at: '2024-01-15T00:00:00Z'
        },
        {
          id: '2',
          name: 'Follow-up Visitas',
          type: 'whatsapp',
          trigger: 'Após visita',
          status: 'ativa',
          conversions: 32,
          created_at: '2024-01-10T00:00:00Z'
        },
        {
          id: '3',
          name: 'Reengajamento Inativos',
          type: 'email',
          trigger: '30 dias sem contato',
          status: 'pausada',
          conversions: 18,
          created_at: '2024-01-05T00:00:00Z'
        }
      ]);

    } catch (error) {
      console.error('Error loading marketing data:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    {
      title: 'Campanhas Ativas',
      value: stats.campanhasAtivas,
      subtitle: 'Rodando agora',
      icon: Megaphone,
      color: 'blue'
    },
    {
      title: 'Leads Gerados',
      value: stats.totalLeads,
      subtitle: 'Este mês',
      icon: Users,
      color: 'green'
    },
    {
      title: 'CTR',
      value: `${stats.ctr.toFixed(2)}%`,
      subtitle: 'Taxa de clique',
      icon: MousePointer,
      color: 'purple'
    },
    {
      title: 'CPL',
      value: `R$ ${stats.cpl.toFixed(2)}`,
      subtitle: 'Custo por lead',
      icon: DollarSign,
      color: 'yellow'
    },
    {
      title: 'Conversão',
      value: `${stats.conversao.toFixed(1)}%`,
      subtitle: 'Lead → Cliente',
      icon: ShoppingCart,
      color: 'orange'
    },
    {
      title: 'ROAS',
      value: `${stats.roas.toFixed(1)}x`,
      subtitle: 'Retorno sobre gasto',
      icon: TrendingUp,
      color: 'green'
    },
  ];

  const getCampanhaIcon = (type: string) => {
    switch (type) {
      case 'email': return Mail;
      case 'whatsapp': return MessageSquare;
      case 'facebook': return Facebook;
      case 'instagram': return Instagram;
      case 'google_ads': return Search;
      default: return Megaphone;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativa': return 'bg-green-100 text-green-700';
      case 'pausada': return 'bg-yellow-100 text-yellow-700';
      case 'agendada': return 'bg-blue-100 text-blue-700';
      case 'rascunho': return 'bg-gray-100 text-gray-700';
      case 'finalizada': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getAutomacaoIcon = (type: string) => {
    switch (type) {
      case 'email': return Mail;
      case 'whatsapp': return MessageSquare;
      case 'sms': return MessageSquare;
      default: return Zap;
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
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Painel de Marketing</h1>
          <p className="text-gray-600 mt-1">Gestão de campanhas e automações</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Campanhas Recentes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Campanhas</h2>
              <div className="flex gap-2">
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  <Plus className="w-4 h-4 inline mr-1" />
                  Nova campanha
                </button>
              </div>
            </div>
            <div className="space-y-3">
              {campanhas.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhuma campanha criada</p>
              ) : (
                campanhas.map((campanha) => {
                  const IconComponent = getCampanhaIcon(campanha.campaign_type);
                  return (
                    <div key={campanha.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{campanha.name}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {campanha.metrics?.impressions?.toLocaleString('pt-BR') || 0}
                            </span>
                            <span className="flex items-center gap-1">
                              <MousePointer className="w-3 h-3" />
                              {campanha.metrics?.clicks?.toLocaleString('pt-BR') || 0}
                            </span>
                            <span className="flex items-center gap-1">
                              <ShoppingCart className="w-3 h-3" />
                              {campanha.metrics?.conversions || 0}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(campanha.status)}`}>
                          {campanha.status}
                        </span>
                        <div className="flex gap-1">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Edit className="w-4 h-4 text-gray-500" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            {campanha.status === 'ativa' ? (
                              <Pause className="w-4 h-4 text-gray-500" />
                            ) : (
                              <Play className="w-4 h-4 text-gray-500" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Automações */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Automações</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                <Plus className="w-4 h-4 inline mr-1" />
                Nova automação
              </button>
            </div>
            <div className="space-y-3">
              {automacoes.map((automacao) => {
                const IconComponent = getAutomacaoIcon(automacao.type);
                return (
                  <div key={automacao.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{automacao.name}</p>
                        <p className="text-sm text-gray-500">
                          {automacao.type} • {automacao.trigger}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                          <ShoppingCart className="w-3 h-3" />
                          <span>{automacao.conversions} conversões</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        automacao.status === 'ativa' ? 'bg-green-100 text-green-700' :
                        automacao.status === 'pausada' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {automacao.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Canal de Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Performance por Canal</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Facebook className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Facebook Ads</h3>
              <p className="text-2xl font-bold text-blue-600 mt-1">245</p>
              <p className="text-sm text-gray-600">Leads gerados</p>
            </div>
            <div className="text-center p-4 bg-pink-50 rounded-lg">
              <Instagram className="w-8 h-8 text-pink-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Instagram</h3>
              <p className="text-2xl font-bold text-pink-600 mt-1">189</p>
              <p className="text-sm text-gray-600">Leads gerados</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <MessageSquare className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">WhatsApp</h3>
              <p className="text-2xl font-bold text-green-600 mt-1">156</p>
              <p className="text-sm text-gray-600">Conversas iniciadas</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <Search className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Google Ads</h3>
              <p className="text-2xl font-bold text-red-600 mt-1">312</p>
              <p className="text-sm text-gray-600">Cliques gerados</p>
            </div>
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 text-left transition-colors">
            <Megaphone className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Nova Campanha</h3>
            <p className="text-sm text-blue-100">Criar anúncio</p>
          </button>
          
          <button className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 text-left transition-colors">
            <Zap className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Automatização</h3>
            <p className="text-sm text-green-100">Criar fluxo</p>
          </button>
          
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl p-6 text-left transition-colors">
            <BarChart3 className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Analytics</h3>
            <p className="text-sm text-purple-100">Ver relatórios</p>
          </button>
          
          <button className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl p-6 text-left transition-colors">
            <Target className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Audiência</h3>
            <p className="text-sm text-orange-100">Segmentar leads</p>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}