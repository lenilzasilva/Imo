// Integração do Workflow de Anúncios com a Plataforma Imobiliária
// Este arquivo deve ser integrado no projeto principal da plataforma

import React, { useState } from 'react';
import { Property } from '../../types/property';
import { WorkflowManager } from '../workflow-anuncios';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Image, 
  Calendar, 
  BarChart3, 
  Settings,
  Download,
  Share2,
  Zap
} from 'lucide-react';

// Página principal do workflow integrada
export const AdWorkflowPage: React.FC<{ propertyId: string }> = ({ propertyId }) => {
  const [activeTab, setActiveTab] = useState('editor');
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar dados do imóvel
  React.useEffect(() => {
    const loadProperty = async () => {
      try {
        const response = await fetch(`/api/properties/${propertyId}`);
        const data = await response.json();
        setProperty(data);
      } catch (error) {
        console.error('Erro ao carregar imóvel:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProperty();
  }, [propertyId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Imóvel não encontrado</h2>
        <Button onClick={() => window.history.back()}>Voltar</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => window.history.back()}
              >
                ← Voltar
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Criação de Anúncio
                </h1>
                <p className="text-sm text-gray-500">{property.title}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant={property.type === 'apartment' ? 'default' : 'secondary'}>
                {property.type === 'apartment' && 'Apartamento'}
                {property.type === 'house' && 'Casa'}
                {property.type === 'commercial' && 'Comercial'}
                {property.type === 'land' && 'Terreno'}
              </Badge>
              
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="editor" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Editor</span>
            </TabsTrigger>
            <TabsTrigger value="templates" className="flex items-center space-x-2">
              <Image className="w-4 h-4" />
              <span>Templates</span>
            </TabsTrigger>
            <TabsTrigger value="schedule" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Agendar</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="export" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Exportar</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="editor">
            <WorkflowManager
              property={property}
              onSave={handleSaveAd}
              onExport={handleExportAd}
              onSchedule={handleScheduleAd}
            />
          </TabsContent>

          <TabsContent value="templates">
            <TemplateLibrary property={property} />
          </TabsContent>

          <TabsContent value="schedule">
            <ScheduleManager property={property} />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard property={property} />
          </TabsContent>

          <TabsContent value="export">
            <ExportManager property={property} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Componente da Biblioteca de Templates
const TemplateLibrary: React.FC<{ property: Property }> = ({ property }) => {
  const [templates, setTemplates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    // Carregar templates do backend
    fetch('/api/templates')
      .then(res => res.json())
      .then(data => setTemplates(data))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Biblioteca de Templates</h2>
        <p className="text-gray-600 mt-1">
          Escolha um template para começar a criar seu anúncio
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template: any) => (
          <Card key={template.id} className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="aspect-video bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                <Image className="w-8 h-8 text-gray-400" />
              </div>
              <CardTitle className="text-lg">{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <Badge variant={template.category === 'premium' ? 'default' : 'secondary'}>
                  {template.category}
                </Badge>
                <Button size="sm">
                  Usar Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Componente do Gerenciador de Agendamentos
const ScheduleManager: React.FC<{ property: Property }> = ({ property }) => {
  const [scheduledAds, setScheduledAds] = useState([]);
  const [showNewSchedule, setShowNewSchedule] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Agendamentos</h2>
          <p className="text-gray-600 mt-1">
            Gerencie as publicações agendadas para este imóvel
          </p>
        </div>
        <Button onClick={() => setShowNewSchedule(true)}>
          <Calendar className="w-4 h-4 mr-2" />
          Novo Agendamento
        </Button>
      </div>

      <div className="grid gap-4">
        {scheduledAds.map((ad: any) => (
          <Card key={ad.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{ad.title}</h3>
                  <p className="text-sm text-gray-500">
                    Agendado para {new Date(ad.scheduledDate).toLocaleString('pt-BR')}
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    {ad.platforms.map((platform: string) => (
                      <Badge key={platform} variant="outline" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={ad.status === 'scheduled' ? 'default' : 'secondary'}>
                    {ad.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {scheduledAds.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum agendamento encontrado
              </h3>
              <p className="text-gray-600 mb-4">
                Comece agendando sua primeira publicação
              </p>
              <Button onClick={() => setShowNewSchedule(true)}>
                Criar Agendamento
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

// Componente do Dashboard de Analytics
const AnalyticsDashboard: React.FC<{ property: Property }> = ({ property }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-600 mt-1">
          Acompanhe o desempenho dos seus anúncios
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Visualizações</p>
                <p className="text-3xl font-bold">2,543</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Interesses</p>
                <p className="text-3xl font-bold">324</p>
              </div>
              <Share2 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Contatos</p>
                <p className="text-3xl font-bold">89</p>
              </div>
              <Zap className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conversões</p>
                <p className="text-3xl font-bold">12</p>
              </div>
              <Download className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance por Plataforma</CardTitle>
          <CardDescription>
            Comparação de resultados entre diferentes canais de divulgação
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {['Facebook', 'Instagram', 'Site Web', 'OLX', 'Mercado Livre'].map((platform) => (
              <div key={platform} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-sm font-medium">{platform[0]}</span>
                  </div>
                  <span className="font-medium">{platform}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <span>Vis: 1,234</span>
                  <span>Int: 89</span>
                  <span>Cont: 23</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Componente do Gerenciador de Exportações
const ExportManager: React.FC<{ property: Property }> = ({ property }) => {
  const [exports, setExports] = useState([]);

  const handleExport = async (format: string) => {
    try {
      const response = await fetch('/api/export/ad', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          propertyId: property.id,
          format,
        }),
      });

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `${property.title}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao exportar:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Exportar Anúncio</h2>
        <p className="text-gray-600 mt-1">
          Exporte seu anúncio em diferentes formatos
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { format: 'pdf', name: 'PDF', description: 'Para impressão e compartilhamento' },
          { format: 'png', name: 'PNG', description: 'Para redes sociais e websites' },
          { format: 'html', name: 'HTML', description: 'Para publicação web' },
          { format: 'docx', name: 'DOCX', description: 'Para documentos editáveis' },
        ].map((exportOption) => (
          <Card key={exportOption.format} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{exportOption.name}</CardTitle>
              <CardDescription>{exportOption.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => handleExport(exportOption.format)}
                className="w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar {exportOption.name}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exportações Recentes</CardTitle>
          <CardDescription>
            Histórico de exportações para este imóvel
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exports.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Nenhuma exportação encontrada
              </p>
            ) : (
              exports.map((exp: any) => (
                <div key={exp.id} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <p className="font-medium">{exp.format.toUpperCase()}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(exp.createdAt).toLocaleString('pt-BR')}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Download
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Funções de callback
const handleSaveAd = async (adContent: any) => {
  try {
    const response = await fetch('/api/ads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(adContent),
    });

    if (!response.ok) {
      throw new Error('Erro ao salvar anúncio');
    }

    // Mostrar notificação de sucesso
    console.log('Anúncio salvo com sucesso!');
  } catch (error) {
    console.error('Erro ao salvar:', error);
  }
};

const handleExportAd = async (adContent: any, format: string) => {
  try {
    const response = await fetch('/api/export/ad', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        adContent,
        format,
        quality: 'high',
      }),
    });

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `${adContent.title}.${format}`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Erro ao exportar:', error);
  }
};

const handleScheduleAd = async (adContent: any, config: any) => {
  try {
    const response = await fetch('/api/schedule', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        adContent,
        config,
      }),
    });

    if (!response.ok) {
      throw new Error('Erro ao agendar publicação');
    }

    console.log('Publicação agendada com sucesso!');
  } catch (error) {
    console.error('Erro ao agendar:', error);
  }
};