import { Property, GeneratedDescription, AIConfig } from '../types';

class AIDescriptionService {
  private config: AIConfig;

  constructor(config: AIConfig = {
    model: 'gpt-4',
    tone: 'professional',
    language: 'pt-BR',
    includeKeywords: true,
    maxLength: 500,
    targetAudience: 'families'
  }) {
    this.config = config;
  }

  updateConfig(config: Partial<AIConfig>) {
    this.config = { ...this.config, ...config };
  }

  async generateDescription(property: Property): Promise<GeneratedDescription> {
    // Simulação de geração de descrição com IA
    // Em produção, isso seria uma chamada para uma API de IA real
    
    const baseDescription = this.buildBaseDescription(property);
    const title = this.generateTitle(property);
    const highlights = this.extractHighlights(property);
    const keywords = this.generateKeywords(property);
    
    return {
      propertyType: property.type,
      title,
      description: baseDescription,
      highlights,
      keywords,
      tone: this.config.tone
    };
  }

  async generateMultipleDescriptions(property: Property, tones: string[]): Promise<GeneratedDescription[]> {
    const descriptions: GeneratedDescription[] = [];
    
    for (const tone of tones) {
      const previousTone = this.config.tone;
      this.config.tone = tone as any;
      
      const description = await this.generateDescription(property);
      description.tone = tone as any;
      
      descriptions.push(description);
      this.config.tone = previousTone;
    }
    
    return descriptions;
  }

  private buildBaseDescription(property: Property): string {
    const { type, area, bedrooms, bathrooms, parkingSpaces, address, features } = property;
    
    let description = '';

    // Introdução baseada no tipo de imóvel
    switch (type) {
      case 'apartment':
        description += `Excelente apartamento localizado no bairro ${address.neighborhood}. `;
        break;
      case 'house':
        description += `Linda casa no bairro ${address.neighborhood}, perfeita para sua família. `;
        break;
      case 'commercial':
        description = `Imóvel comercial estratégico em ${address.neighborhood}. `;
        break;
      case 'land':
        description = `Terreno Jr ${area}m² no bairro ${address.neighborhood}. `;
        break;
    }

    // Características principais
    const characteristics = [];
    if (bedrooms && bedrooms > 0) characteristics.push(`${bedrooms} quarto${bedrooms > 1 ? 's' : ''}`);
    if (bathrooms && bathrooms > 0) characteristics.push(`${bathrooms} banhero${bathrooms > 1 ? 's' : ''}`);
    if (parkingSpaces && parkingSpaces > 0) characteristics.push(`${parkingSpaces} vaga${parkingSpaces > 1 ? 's' : ''} de garagem`);
    if (area && area > 0) characteristics.push(`${area}m² de área`);
    
    if (characteristics.length > 0) {
      description += `Imóvel com ${characteristics.join(', ')}. `;
    }

    // Destaques baseada no tom
    switch (this.config.tone) {
      case 'luxury':
        description += 'Acabamento de alto padrão e acabamentos sofisticados. ';
        break;
      case 'family':
        description += 'Ambiente seguro e tranquilo, ideal para crianças. ';
        break;
      case 'casual':
        description += 'Ótima localização e fácil acesso. ';
        break;
      default:
        description += 'Imóvel com ótima localização e boa valorização. ';
    }

    // Localização
    description += `Localizado em ${address.neighborhood}, ${address.city} - ${address.state}. `;

    // Características extras
    if (features && features.length > 0) {
      description += `Destaques: ${features.slice(0, 3).join(', ')}. `;
    }

    // Chamada para ação
    switch (this.config.targetAudience) {
      case 'families':
        description += 'Perfeito para sua família! Agende uma visita.';
        break;
      case 'young_professionals':
        description += 'Ideal para jovens profissionais. Entre em contato!';
        break;
      case 'investors':
        description += 'Excelente oportunidade de investimento. Saiba mais!';
        break;
      default:
        description += 'Não perca esta oportunidade. Entre em contato conosco!';
    }

    // Limitar tamanho
    if (description.length > this.config.maxLength) {
      description = description.substring(0, this.config.maxLength - 3) + '...';
    }

    return description;
  }

  private generateTitle(property: Property): string {
    const { type, bedrooms, area, address } = property;
    
    let title = '';
    
    switch (type) {
      case 'apartment':
        if (bedrooms && bedrooms > 0) {
          title = `Apartamento ${bedrooms} quarto${bedrooms > 1 ? 's' : ''}`;
        } else {
          title = 'Apartamento';
        }
        break;
      case 'house':
        if (bedrooms && bedrooms > 0) {
          title = `Casa ${bedrooms} quarto${bedrooms > 1 ? 's' : ''}`;
        } else {
          title = 'Casa';
        }
        break;
      case 'commercial':
        title = 'Imóvel Comercial';
        break;
      case 'land':
        title = `Terreno ${area}m²`;
        break;
    }

    // Adicionar bairro
    if (address.neighborhood) {
      title += ` - ${address.neighborhood}`;
    }

    // Adicionar área se disponível
    if (area && area > 0 && type !== 'land') {
      title += ` (${area}m²)`;
    }

    return title;
  }

  private extractHighlights(property: Property): string[] {
    const highlights: string[] = [];
    const { type, bedrooms, bathrooms, parkingSpaces, area, features, price } = property;

    // Destaques automáticos
    if (bedrooms && bedrooms > 0) highlights.push(`${bedrooms} quarto${bedrooms > 1 ? 's' : ''}`);
    if (bathrooms && bathrooms > 0) highlights.push(`${bathrooms} banhero${bathrooms > 1 ? 's' : ''}`);
    if (parkingSpaces && parkingSpaces > 0) highlights.push(`${parkingSpaces} vaga${parkingSpaces > 1 ? 's' : ''} de garagem`);
    if (area && area > 0) highlights.push(`${area}m² de área`);
    if (price && price > 0) highlights.push(`R$ ${price.toLocaleString('pt-BR')}`);

    // Adicionar características extras
    if (features) {
      highlights.push(...features.slice(0, 2));
    }

    // Destaques por tipo
    switch (type) {
      case 'apartment':
        highlights.push('Prédio com elevador');
        break;
      case 'house':
        highlights.push('Jardim privativo');
        break;
      case 'commercial':
        highlights.push('Acesso fácil');
        break;
      case 'land':
        highlights.push('Título regularizado');
        break;
    }

    return highlights;
  }

  private generateKeywords(property: Property): string[] {
    const keywords: string[] = [];
    const { type, address, bedrooms, bathrooms, area } = property;

    // Palavras-chave por tipo
    switch (type) {
      case 'apartment':
        keywords.push('apartamento', 'ap', 'residencial');
        break;
      case 'house':
        keywords.push('casa', 'residencial', 'familiar');
        break;
      case 'commercial':
        keywords.push('comercial', 'loja', 'escritório');
        break;
      case 'land':
        keywords.push('terreno', 'lote', 'residencial');
        break;
    }

    // Palavras-chave por características
    if (bedrooms && bedrooms > 0) keywords.push(`${bedrooms} quarto${bedrooms > 1 ? 's' : ''}`);
    if (bathrooms && bathrooms > 0) keywords.push(`${bathrooms} banhero${bathrooms > 1 ? 's' : ''}`);
    if (area && area > 0) keywords.push(`${area}m²`);

    // Palavras-chave por localização
    if (address.neighborhood) keywords.push(address.neighborhood.toLowerCase());
    if (address.city) keywords.push(address.city.toLowerCase());

    // Palavras-chave genéricas
    keywords.push('aluguel', 'venda', 'imóvel', 'corretor', 'imobiliaria');

    return keywords;
  }

  async enhanceDescription(description: string, property: Property): Promise<string> {
    // Simulação de melhoria de descrição existente
    const enhanced = description + ' Entre em contato conosco para mais informações e agende uma visita.';
    return enhanced;
  }

  async generateSocialMediaPost(property: Property): Promise<string> {
    const title = this.generateTitle(property);
    const price = property.price ? `R$ ${property.price.toLocaleString('pt-BR')}` : '';
    const area = property.area ? `${property.area}m²` : '';
    
    const post = `🏠 ${title}\n\n`;
    
    if (price) post += `💰 ${price}\n`;
    if (area) post += `📐 ${area}\n`;
    
    post += `\n📍 ${property.address.neighborhood}, ${property.address.city}\n\n`;
    post += `✨ ${property.features?.slice(0, 2).join(' • ') || 'Ótima localização'}\n\n`;
    post += `#imovel #${property.address.neighborhood.replace(/\s/g, '').toLowerCase()} #${property.type}`;
    
    return post;
  }
}

export const aiDescriptionService = new AIDescriptionService();