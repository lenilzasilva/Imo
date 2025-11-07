import { useEffect, useState } from 'react';
import { supabase, Campaign } from '@/lib/supabase';
import DashboardLayout from '@/components/layout/DashboardLayout';
import CampaignForm from '@/components/forms/CampaignForm';
import ConfirmDialog from '@/components/ConfirmDialog';
import { Megaphone, Plus, Play, Pause, Edit, Trash2, Calendar } from 'lucide-react';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; campaignId: string | null }>({
    show: false,
    campaignId: null
  });

  useEffect(() => {
    loadCampaigns();
  }, []);

  async function loadCampaigns() {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCampaigns(data || []);
    } catch (error) {
      console.error('Error loading campaigns:', error);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(campaign: Campaign) {
    setEditingCampaign(campaign);
    setShowForm(true);
  }

  function handleDelete(id: string) {
    setDeleteConfirm({ show: true, campaignId: id });
  }

  async function confirmDelete() {
    if (!deleteConfirm.campaignId) return;

    try {
      const { error } = await supabase.from('campaigns').delete().eq('id', deleteConfirm.campaignId);
      if (error) throw error;
      await loadCampaigns();
    } catch (error) {
      console.error('Error deleting campaign:', error);
      alert('Erro ao excluir campanha');
    } finally {
      setDeleteConfirm({ show: false, campaignId: null });
    }
  }

  function cancelDelete() {
    setDeleteConfirm({ show: false, campaignId: null });
  }

  async function handleToggleStatus(campaign: Campaign) {
    try {
      const newStatus = campaign.status === 'ativa' ? 'pausada' : 'ativa';
      const { error } = await supabase
        .from('campaigns')
        .update({ status: newStatus })
        .eq('id', campaign.id);

      if (error) throw error;
      await loadCampaigns();
    } catch (error) {
      console.error('Error updating campaign:', error);
      alert('Erro ao atualizar campanha');
    }
  }

  function handleFormSuccess() {
    loadCampaigns();
  }

  function handleCloseForm() {
    setShowForm(false);
    setEditingCampaign(null);
  }

  const activeCampaigns = campaigns.filter(c => c.status === 'ativa').length;
  const scheduledCampaigns = campaigns.filter(c => c.status === 'agendada').length;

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campanhas</h1>
            <p className="text-gray-600 mt-1">Gerencie suas campanhas de marketing</p>
          </div>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nova Campanha
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Total de Campanhas</h3>
              <Megaphone className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{campaigns.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Campanhas Ativas</h3>
              <Play className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{activeCampaigns}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Agendadas</h3>
              <Calendar className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{scheduledCampaigns}</p>
          </div>
        </div>

        {/* Campaigns List */}
        {campaigns.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Megaphone className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma campanha ativa</h3>
            <p className="text-gray-500 mb-6">
              Crie sua primeira campanha de marketing para começar a gerar leads
            </p>
            <button 
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Criar Primeira Campanha
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{campaign.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        campaign.status === 'ativa' ? 'bg-green-100 text-green-700' :
                        campaign.status === 'agendada' ? 'bg-purple-100 text-purple-700' :
                        campaign.status === 'pausada' ? 'bg-yellow-100 text-yellow-700' :
                        campaign.status === 'finalizada' ? 'bg-gray-100 text-gray-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {campaign.status}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 uppercase">
                        {campaign.campaign_type}
                      </span>
                    </div>
                    {campaign.scheduled_at && (
                      <p className="text-sm text-gray-500 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Agendada para: {new Date(campaign.scheduled_at).toLocaleString('pt-BR')}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {(campaign.status === 'ativa' || campaign.status === 'pausada') && (
                      <button
                        onClick={() => handleToggleStatus(campaign)}
                        className={`p-2 rounded-lg transition-colors ${
                          campaign.status === 'ativa'
                            ? 'bg-yellow-50 hover:bg-yellow-100 text-yellow-600'
                            : 'bg-green-50 hover:bg-green-100 text-green-600'
                        }`}
                        title={campaign.status === 'ativa' ? 'Pausar' : 'Ativar'}
                      >
                        {campaign.status === 'ativa' ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5" />
                        )}
                      </button>
                    )}
                    <button
                      onClick={() => handleEdit(campaign)}
                      className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                      title="Editar"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(campaign.id)}
                      className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                      title="Excluir"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Impressões</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {campaign.metrics?.impressions || 0}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Cliques</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {campaign.metrics?.clicks || 0}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Conversões</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {campaign.metrics?.conversions || 0}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Custo</p>
                    <p className="text-lg font-semibold text-gray-900">
                      R$ {campaign.metrics?.cost || 0}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Form Modal */}
        {showForm && (
          <CampaignForm
            onClose={handleCloseForm}
            onSuccess={handleFormSuccess}
            editCampaign={editingCampaign}
          />
        )}

        {/* Delete Confirmation Dialog */}
        {deleteConfirm.show && (
          <ConfirmDialog
            title="Excluir Campanha"
            message="Tem certeza que deseja excluir esta campanha? Esta ação não pode ser desfeita."
            confirmText="Excluir"
            cancelText="Cancelar"
            type="danger"
            onConfirm={confirmDelete}
            onCancel={cancelDelete}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
