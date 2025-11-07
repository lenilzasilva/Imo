import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { BarChart3, TrendingUp, Users, Building2, DollarSign } from 'lucide-react';

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalProperties: 0,
    totalSales: 0,
    conversionRate: 0,
  });
  const [leadsBySource, setLeadsBySource] = useState<{name: string, value: number, color: string}[]>([]);
  const [leadsByStatus, setLeadsByStatus] = useState<{name: string, value: number, color: string}[]>([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  async function loadAnalytics() {
    try {
      // Get totals
      const [leadsResult, propertiesResult, salesResult] = await Promise.all([
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('properties').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('status', 'ganho'),
      ]);

      const totalLeads = leadsResult.count || 0;
      const totalSales = salesResult.count || 0;

      setStats({
        totalLeads,
        totalProperties: propertiesResult.count || 0,
        totalSales,
        conversionRate: totalLeads > 0 ? ((totalSales / totalLeads) * 100) : 0,
      });

      // Get leads data for charts
      const { data: leadsData } = await supabase.from('leads').select('*');

      if (leadsData) {
        const sourceData = processLeadsBySource(leadsData);
        setLeadsBySource(sourceData);

        const statusData = processLeadsByStatus(leadsData);
        setLeadsByStatus(statusData);
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  }

  function processLeadsBySource(leads: any[]) {
    const sourceCounts: { [key: string]: number } = {};
    
    leads.forEach(lead => {
      const source = lead.source || 'Não especificado';
      sourceCounts[source] = (sourceCounts[source] || 0) + 1;
    });

    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
    return Object.entries(sourceCounts).map(([name, value], index) => ({
      name: capitalizeFirst(name),
      value,
      color: colors[index % colors.length],
    }));
  }

  function processLeadsByStatus(leads: any[]) {
    const statusCounts: { [key: string]: number } = {};
    
    leads.forEach(lead => {
      const status = lead.status;
      statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    const statusColors: { [key: string]: string } = {
      novo: '#3B82F6',
      contatado: '#F59E0B',
      qualificado: '#8B5CF6',
      visita_agendada: '#EC4899',
      proposta: '#06B6D4',
      negociacao: '#F97316',
      ganho: '#10B981',
      perdido: '#EF4444',
    };

    return Object.entries(statusCounts).map(([name, value]) => ({
      name: capitalizeFirst(name),
      value,
      color: statusColors[name] || '#6B7280',
    }));
  }

  function capitalizeFirst(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace('_', ' ');
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  const maxValue = Math.max(...leadsByStatus.map(s => s.value), 1);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Análise detalhada de performance</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-blue-100">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalLeads}</h3>
            <p className="text-sm text-gray-600">Total de Leads</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-green-100">
                <Building2 className="w-6 h-6 text-green-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalProperties}</h3>
            <p className="text-sm text-gray-600">Imóveis Cadastrados</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-purple-100">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalSales}</h3>
            <p className="text-sm text-gray-600">Vendas Fechadas</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-orange-100">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {stats.conversionRate.toFixed(1)}%
            </h3>
            <p className="text-sm text-gray-600">Taxa de Conversão</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Leads por Status - Bar Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Leads por Status</h3>
            {leadsByStatus.length > 0 ? (
              <div className="space-y-4">
                {leadsByStatus.map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700">{item.name}</span>
                      <span className="font-bold" style={{ color: item.color }}>{item.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(item.value / maxValue) * 100}%`,
                          backgroundColor: item.color 
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Sem dados disponíveis</p>
            )}
          </div>

          {/* Leads por Origem - Pie Chart Style */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Leads por Origem</h3>
            {leadsBySource.length > 0 ? (
              <div className="space-y-3">
                {leadsBySource.map((item) => {
                  const total = leadsBySource.reduce((sum, i) => sum + i.value, 0);
                  const percentage = ((item.value / total) * 100).toFixed(1);
                  return (
                    <div key={item.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium text-gray-700">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">{percentage}%</span>
                        <span className="font-bold text-gray-900">{item.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Sem dados disponíveis</p>
            )}
          </div>

          {/* Performance Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo de Performance</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Leads Ativos</p>
                  <p className="text-xl font-bold text-blue-600">
                    {stats.totalLeads - stats.totalSales}
                  </p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Taxa de Fechamento</p>
                  <p className="text-xl font-bold text-green-600">
                    {stats.conversionRate.toFixed(1)}%
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Imóveis Ativos</p>
                  <p className="text-xl font-bold text-purple-600">{stats.totalProperties}</p>
                </div>
                <Building2 className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
