import React from 'react';
import { WorkflowManager } from './components/WorkflowManager';
import { Property, AdTemplate, ScheduleConfig } from './types';

// Exemplo de como usar o Workflow de Anúncios
const ExampleUsage: React.FC = () => {
  // Dados de exemplo de um imóvel
  const exampleProperty: Property = {
    id: 'prop-001',
    type: 'apartment',
    title: 'Apartamento Moderno 3 Quartos',
    description: 'Excelente apartamento em localização privilegiada, próximo ao centro comercial. Apartamento com 3 quartos amplos, 2 banheiros, 1 vaga de garagem. Área de serviço, cozinha planejada, piso laminado. Prédio com elevador, portaria 24h, playground e piscina.',
    price: 450000,
    area: 85,
    bedrooms: 3,
    bathrooms: 2,
    parkingSpaces: 1,
    address: {
      street: 'Rua das Flores',
      number: '123',
      neighborhood: 'Centro',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01000-000',
    },
    features: [
      'Portaria 24h',
      'Elevador',
      'Playground',
      'Piscina',
      'Churrasqueira',
      'Academia',
    ],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
    ],
    coordinates: {
      lat: -23.5505,
      lng: -46.6333,
    },
  };

  // Funções de callback para integração com o sistema
  const handleSave = (adContent: any) => {
    console.log('Anúncio salvo:', adContent);
    // Aqui você salvaria no seu banco de dados
    // await saveAdToDatabase(adContent);
  };

  const handleExport = (adContent: any, format: string) => {
    console.log(`Exportando anúncio em formato ${format}:`, adContent);
    // Aqui você lidaria com a exportação
  };

  const handleSchedule = (adContent: any, config: ScheduleConfig) => {
    console.log('Agendando publicação:', { adContent, config });
    // Aqui você integraria com APIs de redes sociais
    // await scheduleOnSocialMedia(adContent, config);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <WorkflowManager
        property={exampleProperty}
        onSave={handleSave}
        onExport={handleExport}
        onSchedule={handleSchedule}
        initialTemplateId="apt-premium-1" // Opcional: especificar template inicial
      />
    </div>
  );
};

export default ExampleUsage;

// =============================================================================
// INTEGRAÇÃO COM SUPABASE
// =============================================================================

// Exemplo de como integrar com Supabase para salvar anúncios
export const saveAdToSupabase = async (adContent: any) => {
  const { createClient } = await import('@supabase/supabase-js');
  
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data, error } = await supabase
    .from('ad_content')
    .insert([{
      id: adContent.id,
      property_id: adContent.propertyId,
      template_id: adContent.templateId,
      title: adContent.title,
      description: adContent.description,
      blocks: adContent.blocks,
      status: adContent.status,
      platforms: adContent.platforms,
      created_at: adContent.createdAt,
      updated_at: adContent.updatedAt,
    }])
    .select()
    .single();

  if (error) {
    throw new Error(`Erro ao salvar: ${error.message}`);
  }

  return data;
};

// =============================================================================
// INTEGRAÇÃO COM REDES SOCIAIS
// =============================================================================

// Exemplo de integração com Facebook/Instagram API
export const publishToFacebook = async (adContent: any, accessToken: string) => {
  const response = await fetch(`https://graph.facebook.com/v18.0/{page-id}/feed`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: generateSocialMediaPost(adContent),
      access_token: accessToken,
    }),
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || 'Erro ao publicar no Facebook');
  }

  return data;
};

// Gerar post para redes sociais
const generateSocialMediaPost = (adContent: any): string => {
  const propertyBlock = adContent.blocks.find((block: any) => block.type === 'price');
  const imageBlock = adContent.blocks.find((block: any) => block.type === 'image');
  
  let post = `🏠 ${adContent.title}\n\n`;
  
  if (propertyBlock?.content?.price) {
    post += `💰 ${propertyBlock.content.price}\n`;
  }
  
  post += `\n📍 ${adContent.description?.substring(0, 100)}...\n\n`;
  post += `#imovel #aluguel #venda #corretor`;
  
  return post;
};

// =============================================================================
// GERAÇÃO AUTOMÁTICA DE CONTEÚDO COM IA
// =============================================================================

// Exemplo de como usar OpenAI para gerar descrições
export const generateWithOpenAI = async (property: Property) => {
  const response = await fetch('/api/openai/description', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      property,
      tone: 'professional',
      targetAudience: 'families',
    }),
  });

  const data = await response.json();
  return data.description;
};

// =============================================================================
// ANALYTICS E RELATÓRIOS
// =============================================================================

// Função para registrar analytics do workflow
export const trackWorkflowEvent = (event: string, properties: any) => {
  // Google Analytics, Mixpanel, etc.
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', event, properties);
  }
  
  // Ou enviar para seu próprio sistema de analytics
  fetch('/api/analytics', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      event,
      properties,
      timestamp: new Date().toISOString(),
    }),
  });
};

// =============================================================================
// CONFIGURAÇÕES E PERSONALIZAÇÃO
// =============================================================================

// Configuração do workflow
export const WORKFLOW_CONFIG = {
  features: {
    aiDescription: true,
    templates: true,
    dragAndDrop: true,
    preview: true,
    export: true,
    scheduling: true,
    analytics: true,
  },
  limits: {
    maxBlocksPerAd: 20,
    maxImagesPerGallery: 10,
    maxTextLength: 2000,
  },
  integrations: {
    supabase: true,
    openai: false, // Set to true if using OpenAI
    facebook: false, // Set to true if integrating with Facebook
    instagram: false, // Set to true if integrating with Instagram
  },
};

// =============================================================================
// HOOKS PERSONALIZADOS PARA INTEGRAÇÃO
// =============================================================================

// Hook para integração com Supabase
export const useSupabaseWorkflow = () => {
  const [adContent, setAdContent] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const saveToDatabase = async (data: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const savedData = await saveAdToSupabase(data);
      setAdContent(savedData);
      trackWorkflowEvent('ad_saved', { ad_id: data.id });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      trackWorkflowEvent('ad_save_error', { error: err });
    } finally {
      setLoading(false);
    }
  };

  return {
    adContent,
    loading,
    error,
    saveToDatabase,
  };
};

// Hook para integração com redes sociais
export const useSocialMediaWorkflow = () => {
  const [scheduledPosts, setScheduledPosts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);

  const schedulePost = async (adContent: any, config: ScheduleConfig) => {
    setLoading(true);
    
    try {
      const posts = await Promise.all(
        config.platforms.map(async (platform) => {
          // Aqui você integraria com cada plataforma específica
          switch (platform) {
            case 'facebook':
              return await publishToFacebook(adContent, 'your-access-token');
            case 'instagram':
              return await publishToInstagram(adContent, 'your-access-token');
            default:
              return null;
          }
        })
      );
      
      setScheduledPosts(prev => [...prev, ...posts.filter(Boolean)]);
      trackWorkflowEvent('post_scheduled', { platforms: config.platforms });
    } catch (error) {
      console.error('Erro ao agendar posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    scheduledPosts,
    loading,
    schedulePost,
  };
};

// Exemplo de publicação no Instagram (simplificado)
const publishToInstagram = async (adContent: any, accessToken: string) => {
  // Implementação would depend on Instagram Basic Display API or Instagram Graph API
  console.log('Publishing to Instagram:', adContent.title);
  return { platform: 'instagram', id: 'post-123' };
};