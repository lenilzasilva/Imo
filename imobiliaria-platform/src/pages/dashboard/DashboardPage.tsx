import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { TrendingUp, TrendingDown, Users, Building2, CheckCircle, Clock } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface DashboardStats {
  totalLeads: number;
  newLeadsThisMonth: number;
  totalProperties: number;
  availableProperties: number;
  totalSales: number;
  salesThisMonth: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    newLeadsThisMonth: 0,
    totalProperties: 0,
    availableProperties: 0,
    totalSales: 0,
    salesThisMonth: 0,
  });
  const [recentLeads, setRecentLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      // Get current month start
      const now = new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

      // Load all stats in parallel
      const [
        { count: totalLeads },
        { count: newLeadsThisMonth },
        { count: totalProperties },
        { count: availableProperties },
        { count: totalSales },
        { count: salesThisMonth },
        { data: recentLeadsData }
      ] = await Promise.all([
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*', { count: 'exact', head: true }).gte('created_at', monthStart),
        supabase.from('properties').select('*', { count: 'exact', head: true }),
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('status', 'disponivel'),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('status', 'ganho'),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('status', 'ganho').gte('updated_at', monthStart),
        supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(5)
      ]);

      setStats({
        totalLeads: totalLeads || 0,
        newLeadsThisMonth: newLeadsThisMonth || 0,
        totalProperties: totalProperties || 0,
        availableProperties: availableProperties || 0,
        totalSales: totalSales || 0,
        salesThisMonth: salesThisMonth || 0,
      });

      setRecentLeads(recentLeadsData || []);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    {
      title: 'Leads do Mês',
      value: stats.newLeadsThisMonth,
      total: stats.totalLeads,
      icon: Users,
      color: 'blue',
      trend: '+12%'
    },
    {
      title: 'Imóveis Disponíveis',
      value: stats.availableProperties,
      total: stats.totalProperties,
      icon: Building2,
      color: 'green',
      trend: '+5%'
    },
    {
      title: 'Vendas do Mês',
      value: stats.salesThisMonth,
      total: stats.totalSales,
      icon: CheckCircle,
      color: 'purple',
      trend: '+8%'
    },
    {
      title: 'Em Negociação',
      value: 0,
      total: stats.totalLeads,
      icon: Clock,
      color: 'orange',
      trend: '-2%'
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
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Visão geral das suas operações</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )}
                  {card.trend}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-sm text-gray-600">{card.title}</p>
              <p className="text-xs text-gray-400 mt-1">Total: {card.total}</p>
            </div>
          ))}
        </div>

        {/* Recent Leads */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Leads Recentes</h2>
          {recentLeads.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Nenhum lead cadastrado ainda</p>
          ) : (
            <div className="space-y-3">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{lead.name}</p>
                      <p className="text-sm text-gray-500">{lead.email || lead.phone || 'Sem contato'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      lead.status === 'novo' ? 'bg-blue-100 text-blue-700' :
                      lead.status === 'contatado' ? 'bg-yellow-100 text-yellow-700' :
                      lead.status === 'ganho' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {lead.status}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 text-left transition-colors">
            <Building2 className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Novo Imóvel</h3>
            <p className="text-sm text-blue-100">Cadastrar novo imóvel</p>
          </button>
          
          <button className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 text-left transition-colors">
            <Users className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Novo Lead</h3>
            <p className="text-sm text-green-100">Adicionar novo lead</p>
          </button>
          
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl p-6 text-left transition-colors">
            <CheckCircle className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Registrar Venda</h3>
            <p className="text-sm text-purple-100">Converter lead em venda</p>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
