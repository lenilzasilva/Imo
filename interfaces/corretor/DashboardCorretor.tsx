import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Users, 
  Calendar, 
  Target, 
  TrendingUp, 
  Clock, 
  MapPin,
  Phone,
  Mail,
  Star,
  CheckCircle2,
  AlertCircle,
  BarChart3
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface CorretorStats {
  myLeads: number;
  leadsEmNegociacao: number;
  vendasEsteMes: number;
  comissoes: number;
  visitasAgendadas: number;
  followUpsPendentes: number;
}

interface Lead {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: string;
  score: number;
  interested_property_id: string | null;
  notes: string | null;
  created_at: string;
  next_contact: string | null;
}

interface Visita {
  id: string;
  lead_name: string;
  property_title: string;
  scheduled_at: string;
  status: 'agendada' | 'confirmada' | 'cancelada' | 'realizada';
  address: string;
}

export default function DashboardCorretor() {
  const [stats, setStats] = useState<CorretorStats>({
    myLeads: 0,
    leadsEmNegociacao: 0,
    vendasEsteMes: 0,
    comissoes: 0,
    visitasAgendadas: 0,
    followUpsPendentes: 0,
  });
  const [myLeads, setMyLeads] = useState<Lead[]>([]);
  const [visitas, setVisitas] = useState<Visita[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCorretorData();
  }, []);

  async function loadCorretorData() {
    try {
      const now = new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      
      // Buscar ID do usuário atual
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Métricas do corretor
      const [
        { count: myLeadsCount },
        { count: negociacaoCount },
        { count: vendasCount },
        { count: visitasCount },
        { count: followUpsCount },
        { data: leadsData },
        { data: visitasData }
      ] = await Promise.all([
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', user.id),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', user.id).in('status', ['qualificado', 'proposta', 'negociacao']),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', user.id).eq('status', 'ganho').gte('updated_at', monthStart),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', user.id).eq('status', 'visita_agendada'),
        supabase.from('leads').select('*', { count: 'exact', head: true }).eq('assigned_to', user.id).not('next_contact', 'is', null).lte('next_contact', new Date().toISOString()),
        supabase.from('leads').select('*').eq('assigned_to', user.id).order('created_at', { ascending: false }).limit(5),
        supabase.from('leads').select('*, properties!inner(title, address)').eq('assigned_to', user.id).eq('status', 'visita_agendada').limit(5)
      ]);

      setStats({
        myLeads: myLeadsCount || 0,
        leadsEmNegociacao: negociacaoCount || 0,
        vendasEsteMes: vendasCount || 0,
        comissoes: (vendasCount || 0) * 5000, // Exemplo: R$ 5.000 por venda
        visitasAgendadas: visitasCount || 0,
        followUpsPendentes: followUpsCount || 0,
      });

      setMyLeads(leadsData || []);
      
      // Converter dados de visitas
      const visitasConverted = visitasData?.map((lead: any) => ({
        id: lead.id,
        lead_name: lead.name,
        property_title: lead.properties?.title || 'Imóvel não especificado',
        scheduled_at: lead.next_contact || '',
        status: 'agendada' as const,
        address: lead.properties?.address || ''
      })) || [];

      setVisitas(visitasConverted);

    } catch (error) {
      console.error('Error loading corretor data:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    {
      title: 'Meus Leads',
      value: stats.myLeads,
      subtitle: 'Total atribuídos',
      icon: Users,
      color: 'blue',
      urgent: false
    },
    {
      title: 'Em Negociação',
      value: stats.leadsEmNegociacao,
      subtitle: 'Leads ativos',
      icon: Target,
      color: 'purple',
      urgent: false
    },
    {
      title: 'Vendas do Mês',
      value: stats.vendasEsteMes,
      subtitle: 'Conversões',
      icon: TrendingUp,
      color: 'green',
      urgent: false
    },
    {
      title: 'Comissões',
      value: `R$ ${stats.comissoes.toLocaleString('pt-BR')}`,
      subtitle: 'Este mês',
      icon: Star,
      color: 'yellow',
      urgent: false
    },
    {
      title: 'Visitas Agendadas',
      value: stats.visitasAgendadas,
      subtitle: 'Para hoje',
      icon: Calendar,
      color: 'orange',
      urgent: stats.visitasAgendadas > 0
    },
    {
      title: 'Follow-ups',
      value: stats.followUpsPendentes,
      subtitle: 'Urgentes',
      icon: AlertCircle,
      color: 'red',
      urgent: stats.followUpsPendentes > 0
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
          <h1 className="text-3xl font-bold text-gray-900">Meu Dashboard</h1>
          <p className="text-gray-600 mt-1">Acompanhe seus leads e performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {statCards.map((card) => (
            <div key={card.title} className={`
              bg-white rounded-xl shadow-sm border p-6 transition-all hover:shadow-md
              ${card.urgent ? 'border-red-200 bg-red-50' : 'border-gray-200'}
            `}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${
                  card.urgent ? 'bg-red-100' : `bg-${card.color}-100`
                }`}>
                  <card.icon className={`w-6 h-6 ${
                    card.urgent ? 'text-red-600' : `text-${card.color}-600`
                  }`} />
                </div>
                {card.urgent && (
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-sm font-medium text-gray-900">{card.title}</p>
              <p className="text-xs text-gray-500 mt-1">{card.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Meus Leads Recentes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Meus Leads</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Ver todos
              </button>
            </div>
            <div className="space-y-3">
              {myLeads.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhum lead ainda</p>
              ) : (
                myLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{lead.name}</p>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          {lead.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {lead.phone}
                            </span>
                          )}
                          {lead.email && (
                            <span className="flex items-center gap-1">
                              <Mail className="w-3 h-3" />
                              {lead.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        lead.status === 'novo' ? 'bg-blue-100 text-blue-700' :
                        lead.status === 'contatado' ? 'bg-yellow-100 text-yellow-700' :
                        lead.status === 'qualificado' ? 'bg-purple-100 text-purple-700' :
                        lead.status === 'proposta' ? 'bg-orange-100 text-orange-700' :
                        lead.status === 'negociacao' ? 'bg-red-100 text-red-700' :
                        lead.status === 'ganho' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {lead.status}
                      </span>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span className="text-xs text-gray-500">{lead.score}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Agenda de Visitas */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Visitas Agendadas</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Agendar visita
              </button>
            </div>
            <div className="space-y-3">
              {visitas.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Nenhuma visita agendada</p>
              ) : (
                visitas.map((visita) => (
                  <div key={visita.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{visita.lead_name}</p>
                        <p className="text-sm text-gray-600">{visita.property_title}</p>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate max-w-40">{visita.address}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(visita.scheduled_at).toLocaleDateString('pt-BR')}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(visita.scheduled_at).toLocaleTimeString('pt-BR', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                        visita.status === 'agendada' ? 'bg-yellow-100 text-yellow-700' :
                        visita.status === 'confirmada' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {visita.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 text-left transition-colors">
            <Users className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Novo Lead</h3>
            <p className="text-sm text-blue-100">Adicionar lead manualmente</p>
          </button>
          
          <button className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 text-left transition-colors">
            <Calendar className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Agendar Visita</h3>
            <p className="text-sm text-green-100">Marcar visita com cliente</p>
          </button>
          
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl p-6 text-left transition-colors">
            <BarChart3 className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Relatório</h3>
            <p className="text-sm text-purple-100">Ver minha performance</p>
          </button>
          
          <button className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl p-6 text-left transition-colors">
            <Clock className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold mb-1">Follow-up</h3>
            <p className="text-sm text-orange-100">Contatar leads pendentes</p>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}