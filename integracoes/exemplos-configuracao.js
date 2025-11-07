// Códigos de Integração - Plataforma Imobiliária
// Arquivo: /workspace/integracoes/exemplos-configuracao.js

// 1. MANYCHAT INTEGRATION
// ========================

// ManyChat API Client
class ManyChatIntegration {
  constructor(apiKey, baseUrl = 'https://api.manychat.com') {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  // Enviar lead para ManyChat
  async createLead(leadData) {
    try {
      const response = await fetch(`${this.baseUrl}/v1/subscribers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          first_name: leadData.name,
          email: leadData.email,
          phone: leadData.phone,
          fields: {
            source: 'website',
            property_interest: leadData.propertyType,
            budget: leadData.budget,
            location: leadData.interestArea
          }
        })
      });
      
      return await response.json();
    } catch (error) {
      console.error('ManyChat API Error:', error);
      return { success: false, error: error.message };
    }
  }

  // Webhook handler para receber leads do WhatsApp
  static async handleWebhook(req, res) {
    const { data } = req.body;
    
    // Processar novo lead
    if (data.type === 'lead_generated') {
      const lead = {
        name: data.first_name,
        email: data.email || null,
        phone: data.phone,
        source: 'whatsapp',
        score: 85, // Alta prioridade - vêm via WhatsApp
        status: 'new',
        notes: `Lead qualificado via WhatsApp. Interest: ${data.fields.property_interest}`
      };

      // Salvar no Supabase
      const { data: newLead } = await supabase
        .from('leads')
        .insert([lead])
        .select();

      // Notificar equipe
      await this.sendNotification(newLead[0].id);
    }

    res.status(200).json({ received: true });
  }
}

// 2. LISTMONK INTEGRATION
// =======================

class ListmonkIntegration {
  constructor(baseUrl, apiToken) {
    this.baseUrl = baseUrl;
    this.apiToken = apiToken;
  }

  // Adicionar contato a lista
  async addToList(email, name, listId = 1) {
    try {
      const response = await fetch(`${this.baseUrl}/api/subscribers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiToken}`
        },
        body: JSON.stringify({
          email,
          name,
          status: 'enabled',
          lists: [listId],
          attributes: {
            created_at: new Date().toISOString(),
            source: 'imobiliaria_platform'
          }
        })
      });
      
      return await response.json();
    } catch (error) {
      console.error('Listmonk API Error:', error);
      return { success: false, error: error.message };
    }
  }

  // Enviar campanha automática
  async sendCampaign(campaignData) {
    const campaign = {
      name: `Auto Campaign - ${campaignData.lead.name}`,
      type: 'regular',
      from_email: 'contato@imobiliaria.com',
      from_name: 'Imobiliária',
      subject: `Novos imóveis em ${campaignData.property.area}`,
      content: this.generateEmailTemplate(campaignData),
      list_ids: [1], // Lista de leads
      send_at: new Date().getTime() + 300000 // Enviar em 5 minutos
    };

    const response = await fetch(`${this.baseUrl}/api/campaigns`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiToken}`
      },
      body: JSON.stringify(campaign)
    });

    return await response.json();
  }

  // Template de email
  generateEmailTemplate(data) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Novos Imóveis - ${data.property.area}</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #1e40af; color: white; padding: 20px; text-align: center; }
            .property-card { border: 1px solid #ddd; margin: 15px 0; padding: 15px; border-radius: 8px; }
            .price { color: #059669; font-weight: bold; font-size: 1.2em; }
            .cta-button { background: #1e40af; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🏠 Imóveis em ${data.property.area}</h1>
                <p>Olá ${data.lead.name}, encontrei propriedades que podem interessar!</p>
            </div>
            
            <div class="property-card">
                <h2>${data.property.title}</h2>
                <p><strong>📍 ${data.property.address}</strong></p>
                <p class="price">💰 ${data.property.price}</p>
                <ul>
                    <li>🛏️ ${data.property.bedrooms} quartos</li>
                    <li>🚿 ${data.property.bathrooms} banheiros</li>
                    <li>🏠 ${data.property.area} m²</li>
                    <li>🅿️ ${data.property.parking} vagas</li>
                </ul>
                <p>${data.property.description}</p>
                <a href="${data.visitUrl}" class="cta-button">Agendar Visita</a>
            </div>
            
            <div style="margin-top: 30px; text-align: center;">
                <p>Precisa de ajuda? Entre em contato:</p>
                <p>📱 WhatsApp: (11) 99999-9999</p>
                <p>📧 email: contato@imobiliaria.com</p>
            </div>
        </div>
    </body>
    </html>
    `;
  }
}

// 3. ESPOCRM INTEGRATION
// ======================

class EspoCRMIntegration {
  constructor(baseUrl, apiKey) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  // Criar lead no CRM
  async createLead(leadData) {
    const lead = {
      name: leadData.name,
      emailAddress: leadData.email,
      phoneNumber: leadData.phone,
      source: leadData.source,
      description: leadData.notes || '',
      status: 'New'
    };

    try {
      const response = await fetch(`${this.baseUrl}/api/v1/Lead`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(lead)
      });

      return await response.json();
    } catch (error) {
      console.error('EspoCRM API Error:', error);
      return { success: false, error: error.message };
    }
  }

  // Sincronizar propriedade
  async syncProperty(propertyData) {
    const property = {
      name: propertyData.title,
      address: propertyData.address,
      price: propertyData.price,
      bedrooms: propertyData.bedrooms,
      bathrooms: propertyData.bathrooms,
      area: propertyData.area,
      description: propertyData.description
    };

    const response = await fetch(`${this.baseUrl}/api/v1/Property`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify(property)
    });

    return await response.json();
  }

  // Webhook handler
  static async handleWebhook(req, res) {
    const { data } = req.body;
    
    // Processar mudanças no CRM
    if (data.type === 'lead_updated') {
      // Atualizar status no Supabase
      const { error } = await supabase
        .from('leads')
        .update({ 
          status: data.lead.stage,
          updated_at: new Date().toISOString()
        })
        .eq('email', data.lead.email);
    }

    res.status(200).json({ received: true });
  }
}

// 4. GOOGLE ANALYTICS INTEGRATION
// ===============================

class GoogleAnalyticsIntegration {
  constructor(measurementId, apiSecret) {
    this.measurementId = measurementId;
    this.apiSecret = apiSecret;
    this.baseUrl = 'https://www.google-analytics.com/mp/collect';
  }

  // Rastrear evento de lead
  async trackLead(leadData) {
    const event = {
      client_id: this.generateClientId(),
      events: [{
        name: 'lead_generated',
        params: {
          lead_source: leadData.source,
          lead_value: leadData.estimatedValue || 0,
          property_type: leadData.propertyType,
          location: leadData.interestArea
        }
      }]
    };

    return this.sendEvent(event);
  }

  // Rastrear visualização de propriedade
  async trackPropertyView(propertyData) {
    const event = {
      client_id: this.generateClientId(),
      events: [{
        name: 'property_view',
        params: {
          property_id: propertyData.id,
          property_price: propertyData.price,
          property_type: propertyData.type,
          property_location: propertyData.area
        }
      }]
    };

    return this.sendEvent(event);
  }

  // Enviar evento para GA
  async sendEvent(eventData) {
    try {
      const response = await fetch(`${this.baseUrl}?measurement_id=${this.measurementId}&api_secret=${this.apiSecret}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventData)
      });

      return await response.json();
    } catch (error) {
      console.error('Google Analytics Error:', error);
      return { success: false, error: error.message };
    }
  }

  // Gerar client ID único
  generateClientId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}

// 5. GOOGLE MAPS INTEGRATION
// ==========================

class GoogleMapsIntegration {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://maps.googleapis.com/maps/api';
  }

  // Geocodificar endereço
  async geocodeAddress(address) {
    try {
      const response = await fetch(
        `${this.baseUrl}/geocode/json?address=${encodeURIComponent(address)}&key=${this.apiKey}`
      );
      
      const data = await response.json();
      
      if (data.status === 'OK') {
        return {
          lat: data.results[0].geometry.location.lat,
          lng: data.results[0].geometry.location.lng,
          formatted_address: data.results[0].formatted_address
        };
      } else {
        throw new Error('Geocoding failed: ' + data.status);
      }
    } catch (error) {
      console.error('Google Maps Geocoding Error:', error);
      return null;
    }
  }

  // Calcular distância entre dois pontos
  async calculateDistance(origin, destination) {
    try {
      const response = await fetch(
        `${this.baseUrl}/distancematrix/json?origins=${origin}&destinations=${destination}&key=${this.apiKey}`
      );
      
      const data = await response.json();
      
      if (data.status === 'OK') {
        return {
          distance: data.rows[0].elements[0].distance.text,
          duration: data.rows[0].elements[0].duration.text
        };
      } else {
        throw new Error('Distance calculation failed: ' + data.status);
      }
    } catch (error) {
      console.error('Google Maps Distance Error:', error);
      return null;
    }
  }
}

// 6. UTILITÁRIOS DE INTEGRAÇÃO
// =============================

// Service para coordenar todas as integrações
class IntegrationService {
  constructor() {
    this.manychat = null;
    this.listmonk = null;
    this.espocrm = null;
    this.ga = null;
    this.maps = null;
  }

  // Inicializar todas as integrações
  initialize(config) {
    this.manychat = new ManyChatIntegration(config.manychatApiKey);
    this.listmonk = new ListmonkIntegration(config.listmonkUrl, config.listmonkToken);
    this.espocrm = new EspoCRMIntegration(config.espocrmUrl, config.espocrmApiKey);
    this.ga = new GoogleAnalyticsIntegration(config.gaMeasurementId, config.gaApiSecret);
    this.maps = new GoogleMapsIntegration(config.googleMapsApiKey);
  }

  // Processar novo lead
  async processNewLead(leadData) {
    try {
      // 1. Salvar no Supabase
      const { data: newLead } = await supabase
        .from('leads')
        .insert([leadData])
        .select()
        .single();

      // 2. Adicionar ao ManyChat
      await this.manychat.createLead(newLead);

      // 3. Adicionar ao Listmonk
      await this.listmonk.addToList(newLead.email, newLead.name);

      // 4. Criar no EspoCRM
      await this.espocrm.createLead(newLead);

      // 5. Track no Google Analytics
      await this.ga.trackLead(newLead);

      // 6. Enviar email automático
      await this.listmonk.sendCampaign({
        lead: newLead,
        property: { area: newLead.interestArea }
      });

      return { success: true, leadId: newLead.id };
    } catch (error) {
      console.error('Lead Processing Error:', error);
      return { success: false, error: error.message };
    }
  }

  // Processar nova propriedade
  async processNewProperty(propertyData) {
    try {
      // 1. Geocodificar endereço
      const location = await this.maps.geocodeAddress(propertyData.address);
      
      if (location) {
        propertyData.latitude = location.lat;
        propertyData.longitude = location.lng;
      }

      // 2. Salvar no Supabase
      const { data: newProperty } = await supabase
        .from('properties')
        .insert([propertyData])
        .select()
        .single();

      // 3. Sincronizar com EspoCRM
      await this.espocrm.syncProperty(newProperty);

      // 4. Track visualização
      await this.ga.trackPropertyView(newProperty);

      return { success: true, propertyId: newProperty.id };
    } catch (error) {
      console.error('Property Processing Error:', error);
      return { success: false, error: error.message };
    }
  }
}

// Exportar classes
module.exports = {
  ManyChatIntegration,
  ListmonkIntegration,
  EspoCRMIntegration,
  GoogleAnalyticsIntegration,
  GoogleMapsIntegration,
  IntegrationService
};