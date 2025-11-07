import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Users, 
  TrendingUp, 
  Target, 
  DollarSign, 
  Building2,
  Award,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
  UserCheck,
  UserX,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface GerenteStats {
  totalCorretores: number;
  totalLeads: number;
  totalVendas: number;
  metaMensal: number;
  realizadoMensal: number;
  conversao: number;
  ticketMedio: number;
  prazoMedioVenda: number;
}

interface CorretorPerformance {
  id: string;
  name: string;
  email: string;
  totalLeads: number;
  vendas: number;
  conversao: number;
  comissaoTotal: number;
  status: 'ativo' | 'inativo';
}

interface EquipeMeta {
  id: string;
  meta: number;
  realizado: number;
  percentual: number;
  periodo: string;
}

export default function DashboardGerente() {
  const [stats, setStats] = useState<GerenteStats>({
    totalCorretores: 0,
    totalLeads: 0,
    totalVendas: 0,
    metaMensal: 0,
    realizadoMensal: 0,
    conversao: 0,
    ticketMedio: 0,
    prazoMedioVenda: 0,
  });
  const [corretores, setCorretores] = useState<CorretorPerformance[]>([]);
  const [metas, setMetas] = useState<EquipeMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGerenteData();
  }, []);

  async function loadGerenteData() {
    try {
      const now = new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      
      // Métricas gerais
      const [
        { count: totalCorretores },
        { count: totalLeads },
        { count: totalVendas },
        { data: corretoresData },
        { data: leadsConvertidos }
      ] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'corretor'),
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('status', 'ganho'),
        supabase.from('profiles').select('*').eq('role', 'corretor'),
        supabase.from('leads').select('*').eq('status', 'ganho').gte('updated_at', monthStart)
      ]);

      // Calcular métricas
      const metaMensal = (totalCorretores || 0) * 5; // Meta: 5 vendas por corretor/mês
      const realizadoMensal = leadsConvertidos?.length || 0;
      const conversao = totalLeads > 0 ? (totalVendas / totalLeads) * 100 : 0;
      const ticketMedio = realizadoMensal > 0 ? 300000 / realizadoMensal : 0; // Exemplo: R$ 300k total

      setStats({
        totalCorretores: totalCorretores || 0,
        totalLeads: totalLeads || 0,
        totalVendas: totalVendas || 0,
        metaMensal,
        realizadoMensal,
        conversao,
        ticketMedio,
        prazoMedioVenda: 15, // Exemplo: 15 dias
      });

      // Performance dos corretores
      const corretoresComPerformance = await Promise.all(
        (corretoresData || []).map(async (corretor) => {
          const [leadStats, vendasData] = await Promise.all([
            supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', corretor.id),
            supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', corretor.id).eq('status', 'ganho')
          ]);

          const conversaoCorretor = leadStats.count && leadStats.count > 0 ? (vendasData.count || 0) / leadStats.count * 100 : 0;
          const comissaoTotal = (vendasData.count || 0) * 5000;

          return {
            id: corretor.id,
            name: corretor.full_name || 'Sem nome',
            email: corretor.email,
            totalLeads: leadStats.count || 0,
            vendas: vendasData.count || 0,
            conversao: conversaoCorretor,
            comissaoTotal,
            status: corretor.is_active ? 'ativo' as const : 'inativo' as const
          };
        })
      );

      setCorretores(corretoresComPerformance);

      // Metas da equipe
      setMetas([
        {
          id: '1',
          meta: metaMensal,
          realizado: realizadoMensal,
          percentual: metaMensal > 0 ? (realizadoMensal / metaMensal) * 100 : 0,
          periodo: 'Este mês'
        },
        {
          id: '2',
          meta: metaMensal * 12,
          realizado: realizadoMensal * 12,
          percentual: metaMensal > 0 ? (realizadoMensal * 12 / (metaMensal * 12)) * 100 : 0,
          periodo: 'Este ano'
        }
      ]);

    } catch (error) {
      console.error('Error loading gerente data:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    {
      title: 'Corretores Ativos',
      value: stats.totalCorretores,
      subtitle: 'Na equipe',
      icon: Users,
      color: 'blue',
      trend: '+2'
    },
    {
      title: 'Leads Totais',
      value: stats.totalLeads,
      subtitle: 'Pipeline completo',
      icon: Target,
      color: 'purple',
      trend: '+12%'
    },
    {
      title: 'Vendas Totais',
      value: stats.totalVendas,
      subtitle: 'Concluídas',
      icon: TrendingUp,
      color: 'green',
      trend: '+8%'
    },
    {
      title: 'Meta do Mês',
      value: `${Math.round((stats.realizadoMensal / stats.metaMensal) * 100)}%`,
      subtitle: `${stats.realizadoMensal} de ${stats.metaMensal}`,
      icon: Award,
      color: stats.realizadoMensal >= stats.metaMensal ? 'green' : 'orange',
      trend: stats.realizadoMensal >= stats.metaMensal ? '+5%' : '-3%'
    },
    {
      title: 'Taxa de Conversão',
      value: `${stats.conversao.toFixed(1)}%`,
      subtitle: 'Leads → Vendas',
      icon: BarChart3,
      color: stats.conversao >= 10 ? 'green' : 'red',
      trend: stats.conversao >= 10 ? '+2%' : '-1%'
    },
    {
      title: 'Ticket Médio',
      value: `R$ ${stats.ticketMedio.toLocaleString('pt-BR')}`,
      subtitle: 'Por venda',
      icon: DollarSign,
      color: 'yellow',
      trend: '+7%'
    },
  ];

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
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Executivo</h1>
          <p className="text-gray-600 mt-1">Visão geral da equipe e performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card) => (
            <div key={card.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${card.color}-100`}>
                  <card.icon className={`w-6 h-6 text-${card.color}-600`} />
                </div>
                <span className={`flex items-center text-sm font-medium ${
                  card.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {card.trend.startsWith('+') ? (
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 mr-1" />
                  )}
                  {card.trend}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-sm font-medium text-gray-900">{card.title}</p>
              <p className="text-xs text-gray-500 mt-1">{card.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance da Equipe */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Performance da Equipe</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Ver relatório completo
              </button>
            </div>
            <div className="space-y-4">
              {corretores.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhum corretor cadastrado</p>
              ) : (
                corretores.map((corretor) => (
                  <div key={corretor.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        corretor.status === 'ativo' ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {corretor.status === 'ativo' ? (
                          <UserCheck className="w-5 h-5 text-green-600" />
                        ) : (
                          <UserX className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{corretor.name}</p>
                        <p className="text-sm text-gray-500">{corretor.totalLeads} leads • {corretor.vendas} vendas</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-900">{corretor.conversao.toFixed(1)}%</span>
                        <div className={`w-2 h-2 rounded-full ${
                          corretor.conversao >= 15 ? 'bg-green-500' : 
                          corretor.conversao >= 10 ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                      </div>
                      <p className="text-xs text-gray-500">
                        R$ {corretor.comissaoTotal.toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Metas da Equipe */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Metas da Equipe</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Configurar metas
              </button>
            </div>
            <div className="space-y-6">
              {metas.map((meta) => (
                <div key={meta.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900">{meta.periodo}</h3>
                    <span className="text-sm text-gray-600">
                      {meta.realizado} / {meta.meta}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        meta.percentual >= 100 ? 'bg-green-500' :
                        meta.percentual >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(meta.percentual, 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-medium ${
                      meta.percentual >= 100 ? 'text-green-600' :
                      meta.percentual >= 80 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {meta.percentual.toFixed(0)}% concluído
                    </span>
                    {meta.percentual < 100 && (
                      <span className="text-gray-500">
                        Faltam {meta.meta - meta.realizado} vendas
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alertas e Ações */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-semibold text-red-900">Alertas</h3>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-red-700">• 3 corretores abaixo da meta</p>
              <p className="text-sm text-red-700">• 15 leads sem atribuição</p>
              <p className="text-sm text-red-700">• Meta do mês: 80% concluída</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Building2 className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-semibold text-blue-900">Portfolio</h3>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-blue-700">• 45 imóveis disponíveis</p>
              <p className="text-sm text-blue-700">• 12 em negociação</p>
              <p className="text-sm text-blue-700">• 8 vendidos este mês</p>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              <h3 className="text-lg font-semibold text-green-900">Conquistas</h3>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-green-700">• Melhor mês do ano</p>
              <p className="text-sm text-green-700">• Equipe 100% ativa</p>
              <p className="text-sm text-green-700">• Meta do trimestre: 95%</p>
            </div>
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 text-left transition-colors">
            <Users className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Gerenciar Equipe</h3>
            <p className="text-sm text-blue-100">Corretores e permissões</p>
          </button>
          
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl p-6 text-left transition-colors">
            <Target className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Definir Metas</h3>
            <p className="text-sm text-purple-100">Configurar objetivos</p>
          </button>
          
          <button className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 text-left transition-colors">
            <BarChart3 className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Relatórios</h3>
            <p className="text-sm text-green-100">Analytics detalhados</p>
          </button>
          
          <button className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl p-6 text-left transition-colors">
            <Clock className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Reuniões</h3>
            <p className="text-sm text-orange-100">Agendar com a equipe</p>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}