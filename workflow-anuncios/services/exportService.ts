import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { AdContent, ExportOptions, PlatformConfig } from '../types';

class ExportService {
  async exportAd(adContent: AdContent, options: ExportOptions): Promise<Blob> {
    switch (options.format) {
      case 'pdf':
        return this.exportToPDF(adContent, options);
      case 'png':
      case 'jpg':
        return this.exportToImage(adContent, options);
      case 'html':
        return this.exportToHTML(adContent, options);
      case 'docx':
        return this.exportToDocx(adContent, options);
      default:
        throw new Error(`Formato não suportado: ${options.format}`);
    }
  }

  async exportToPDF(adContent: AdContent, options: ExportOptions): Promise<Blob> {
    const { quality, size, customDimensions, includeWatermark, watermarkText } = options;
    
    let dimensions = this.getDimensions(size, customDimensions);
    
    const canvas = await this.renderAdToCanvas(adContent, dimensions, quality);
    
    const pdf = new jsPDF({
      orientation: dimensions.width > dimensions.height ? 'landscape' : 'portrait',
      unit: 'mm',
      format: this.getPDFFormat(size)
    });

    const imgData = canvas.toDataURL('image/jpeg', this.getQualityValue(quality));
    pdf.addImage(imgData, 'JPEG', 0, 0, dimensions.width / 3.78, dimensions.height / 3.78);

    // Adicionar marca d'água se solicitado
    if (includeWatermark && watermarkText) {
      this.addWatermark(pdf, watermarkText, dimensions);
    }

    return new Blob([pdf.output('blob')], { type: 'application/pdf' });
  }

  async exportToImage(adContent: AdContent, options: ExportOptions): Promise<Blob> {
    const { quality, size, customDimensions, format, includeWatermark, watermarkText } = options;
    
    let dimensions = this.getDimensions(size, customDimensions);
    const canvas = await this.renderAdToCanvas(adContent, dimensions, quality);
    
    // Adicionar marca d'água se solicitado
    if (includeWatermark && watermarkText) {
      this.addWatermarkToCanvas(canvas, watermarkText);
    }

    const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const qualityValue = this.getQualityValue(quality);
    
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          throw new Error('Erro ao gerar imagem');
        }
      }, mimeType, qualityValue);
    });
  }

  async exportToHTML(adContent: AdContent, options: ExportOptions): Promise<Blob> {
    const html = this.generateHTML(adContent);
    const css = this.generateCSS(adContent, options);
    
    const fullHTML = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${adContent.title}</title>
  <style>${css}</style>
</head>
<body>
  ${html}
</body>
</html>`;

    return new Blob([fullHTML], { type: 'text/html' });
  }

  async exportToDocx(adContent: AdContent, options: ExportOptions): Promise<Blob> {
    // Implementação básica para DOCX
    // Em produção, seria recomendado usar uma biblioteca como docx.js
    
    const content = this.generateTextContent(adContent);
    const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    
    return blob;
  }

  private async renderAdToCanvas(adContent: AdContent, dimensions: { width: number; height: number }, quality: string): Promise<HTMLCanvasElement> {
    // Criar elemento temporário para renderização
    const tempDiv = document.createElement('div');
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    tempDiv.style.top = '-9999px';
    tempDiv.style.width = `${dimensions.width}px`;
    tempDiv.style.height = `${dimensions.height}px`;
    tempDiv.style.backgroundColor = 'white';
    
    document.body.appendChild(tempDiv);
    
    // Renderizar o conteúdo do anúncio
    tempDiv.innerHTML = this.generateHTML(adContent);
    
    try {
      const canvas = await html2canvas(tempDiv, {
        width: dimensions.width,
        height: dimensions.height,
        scale: this.getQualityScale(quality),
        backgroundColor: '#ffffff'
      });
      
      return canvas;
    } finally {
      document.body.removeChild(tempDiv);
    }
  }

  private generateHTML(adContent: AdContent): string {
    let html = '';
    
    for (const block of adContent.blocks) {
      if (!block.isVisible) continue;
      
      switch (block.type) {
        case 'header':
          html += `
            <div class="header" style="
              background-color: ${block.style.backgroundColor || 'transparent'};
              color: ${block.style.textColor || '#000000'};
              font-size: ${block.style.fontSize || 16}px;
              font-weight: ${block.style.fontWeight || 'normal'};
              border-radius: ${block.style.borderRadius || 0}px;
              padding: ${block.style.padding || 10}px;
              margin: ${block.style.margin || 0}px;
            ">
              <h1>${block.content.title}</h1>
              ${block.content.subtitle ? `<h2>${block.content.subtitle}</h2>` : ''}
            </div>
          `;
          break;
          
        case 'image':
          if (block.content.src) {
            html += `
              <div class="image" style="
                width: ${block.size.width}px;
                height: ${block.size.height}px;
                border-radius: ${block.style.borderRadius || 0}px;
              ">
                <img src="${block.content.src}" alt="${block.content.alt || ''}" style="
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                ">
              </div>
            `;
          }
          break;
          
        case 'price':
          html += `
            <div class="price" style="
              background-color: ${block.style.backgroundColor || 'transparent'};
              color: ${block.style.textColor || '#000000'};
              font-size: ${block.style.fontSize || 16}px;
              font-weight: ${block.style.fontWeight || 'bold'};
              border-radius: ${block.style.borderRadius || 0}px;
              padding: ${block.style.padding || 10}px;
              margin: ${block.style.margin || 0}px;
              text-align: center;
            ">
              ${block.content.priceLabel ? `<div>${block.content.priceLabel}</div>` : ''}
              <div class="amount">${block.content.price}</div>
            </div>
          `;
          break;
          
        case 'features':
          html += `
            <div class="features" style="
              background-color: ${block.style.backgroundColor || 'transparent'};
              border-radius: ${block.style.borderRadius || 0}px;
              padding: ${block.style.padding || 10}px;
              margin: ${block.style.margin || 0}px;
            ">
              <ul>
                ${block.content.features.map((feature: any) => 
                  typeof feature === 'string' 
                    ? `<li>${feature}</li>`
                    : `<li>${feature.label} ${feature.unit}</li>`
                ).join('')}
              </ul>
            </div>
          `;
          break;
          
        case 'description':
          html += `
            <div class="description" style="
              font-size: ${block.style.fontSize || 14}px;
              line-height: ${block.style.lineHeight || 1.5};
              padding: ${block.style.padding || 10}px;
            ">
              ${block.content.description}
            </div>
          `;
          break;
      }
    }
    
    return `<div class="ad-container">${html}</div>`;
  }

  private generateCSS(adContent: AdContent, options: ExportOptions): string {
    return `
      .ad-container {
        width: 100%;
        height: 100%;
        padding: 20px;
        box-sizing: border-box;
        font-family: Arial, sans-serif;
      }
      
      .header h1 {
        margin: 0;
        font-size: 24px;
      }
      
      .header h2 {
        margin: 5px 0 0 0;
        font-size: 16px;
        opacity: 0.8;
      }
      
      .price .amount {
        font-size: 28px;
        font-weight: bold;
      }
      
      .features ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      
      .features li {
        padding: 5px 0;
        border-bottom: 1px solid #eee;
      }
      
      .features li:last-child {
        border-bottom: none;
      }
    `;
  }

  private generateTextContent(adContent: AdContent): string {
    let content = `${adContent.title}\n\n`;
    
    for (const block of adContent.blocks) {
      if (!block.isVisible) continue;
      
      switch (block.type) {
        case 'header':
          content += `${block.content.title}\n`;
          if (block.content.subtitle) {
            content += `${block.content.subtitle}\n`;
          }
          content += '\n';
          break;
          
        case 'price':
          content += `${block.content.priceLabel || 'Preço'}: ${block.content.price}\n\n`;
          break;
          
        case 'description':
          content += `${block.content.description}\n\n`;
          break;
          
        case 'features':
          content += 'Características:\n';
          block.content.features.forEach((feature: any) => {
            if (typeof feature === 'string') {
              content += `• ${feature}\n`;
            } else {
              content += `• ${feature.label} ${feature.unit}\n`;
            }
          });
          content += '\n';
          break;
      }
    }
    
    return content;
  }

  private getDimensions(size: string, custom?: { width: number; height: number }): { width: number; height: number } {
    switch (size) {
      case 'a4':
        return { width: 794, height: 1123 };
      case 'a3':
        return { width: 1123, height: 1588 };
      case 'square':
        return { width: 1080, height: 1080 };
      case 'story':
        return { width: 1080, height: 1920 };
      case 'custom':
        return custom || { width: 800, height: 600 };
      default:
        return { width: 800, height: 600 };
    }
  }

  private getPDFFormat(size: string): string {
    switch (size) {
      case 'a4':
        return 'a4';
      case 'a3':
        return 'a3';
      default:
        return 'a4';
    }
  }

  private getQualityValue(quality: string): number {
    switch (quality) {
      case 'high':
        return 1.0;
      case 'medium':
        return 0.8;
      case 'low':
        return 0.6;
      default:
        return 0.8;
    }
  }

  private getQualityScale(quality: string): number {
    switch (quality) {
      case 'high':
        return 2;
      case 'medium':
        return 1.5;
      case 'low':
        return 1;
      default:
        return 1.5;
    }
  }

  private addWatermark(pdf: jsPDF, text: string, dimensions: { width: number; height: number }) {
    const pageWidth = pdf.internal.pageSize.width;
    const pageHeight = pdf.internal.pageSize.height;
    
    pdf.setFontSize(50);
    pdf.setTextColor(200, 200, 200);
    
    // Adicionar marca d'água diagonalmente
    pdf.text(text, pageWidth / 2, pageHeight / 2, {
      angle: 45,
      align: 'center'
    });
  }

  private addWatermarkToCanvas(canvas: HTMLCanvasElement, text: string) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#000000';
    ctx.font = '48px Arial';
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 4);
    ctx.fillText(text, -200, 0);
    ctx.restore();
  }

  async exportToMultipleFormats(adContent: AdContent, formats: ExportOptions[]): Promise<{ format: string; blob: Blob }[]> {
    const results = [];
    
    for (const format of formats) {
      try {
        const blob = await this.exportAd(adContent, format);
        results.push({
          format: format.format,
          blob
        });
      } catch (error) {
        console.error(`Erro ao exportar para ${format.format}:`, error);
      }
    }
    
    return results;
  }
}

export const exportService = new ExportService();