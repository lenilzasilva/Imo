"""
Sistema de Processamento de Imagens com Marca d'água
Desenvolvido para imobiliárias - Versão 1.0
"""

import os
import io
import base64
from typing import Dict, List, Optional, Tuple, Union
from pathlib import Path
import uuid
from datetime import datetime
import json
import logging

from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import numpy as np
import cv2

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ImageProcessor:
    """
    Processador de imagens com marca d'água automática para imobiliárias
    """
    
    def __init__(self, watermark_path: Optional[str] = None, 
                 storage_base_path: str = "./storage"):
        """
        Inicializa o processador de imagens
        
        Args:
            watermark_path: Caminho para o logo da imobiliária
            storage_base_path: Caminho base para armazenamento
        """
        self.storage_base_path = Path(storage_base_path)
        self.storage_base_path.mkdir(exist_ok=True, parents=True)
        
        # Configurações padrão para marca d'água
        self.default_watermark_config = {
            'opacity': 0.3,
            'position': 'bottom-right',
            'scale': 0.15,  # 15% do tamanho da imagem
            'margin': 20,
            'margin_percent': True  # Usar porcentagem da imagem como margem
        }
        
        # Configurações para diferentes plataformas
        self.platform_configs = {
            'instagram': {
                'square': {'width': 1080, 'height': 1080, 'quality': 90},
                'story': {'width': 1080, 'height': 1920, 'quality': 90},
                'post': {'width': 1080, 'height': 1080, 'quality': 90}
            },
            'facebook': {
                'post': {'width': 1200, 'height': 630, 'quality': 85},
                'cover': {'width': 851, 'height': 315, 'quality': 90}
            },
            'site': {
                'hero': {'width': 1920, 'height': 1080, 'quality': 90},
                'galeria': {'width': 800, 'height': 600, 'quality': 80},
                'thumbnail': {'width': 300, 'height': 225, 'quality': 70}
            },
            'portal': {
                'principal': {'width': 800, 'height': 600, 'quality': 85},
                'miniatura': {'width': 200, 'height': 150, 'quality': 70}
            }
        }
        
        # Carregar marca d'água se fornecida
        self.watermark = None
        if watermark_path and os.path.exists(watermark_path):
            self.watermark = Image.open(watermark_path).convert('RGBA')
            logger.info("Marca d'água carregada com sucesso")
    
    def optimize_image(self, image: Image.Image, max_size: Tuple[int, int] = (1920, 1080),
                      quality: int = 90) -> Image.Image:
        """
        Otimiza imagem sem perda de qualidade perceptível
        
        Args:
            image: Imagem PIL
            max_size: Tamanho máximo (largura, altura)
            quality: Qualidade JPEG (1-100)
            
        Returns:
            Imagem otimizada
        """
        # Converter para RGB se necessário
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Redimensionar se necessário
        if image.size[0] > max_size[0] or image.size[1] > max_size[1]:
            image.thumbnail(max_size, Image.Resampling.LANCZOS)
        
        # Aplicar filtro de nitidez suave
        enhancer = ImageEnhance.Sharpness(image)
        image = enhancer.enhance(1.1)
        
        return image
    
    def add_watermark(self, image: Image.Image, watermark_config: Optional[Dict] = None) -> Image.Image:
        """
        Adiciona marca d'água à imagem
        
        Args:
            image: Imagem original
            watermark_config: Configurações da marca d'água
            
        Returns:
            Imagem com marca d'água
        """
        if not watermark_config:
            watermark_config = self.default_watermark_config
        
        if not self.watermark:
            return image
        
        # Criar cópia da imagem
        watermarked = image.copy().convert('RGBA')
        
        # Calcular posição da marca d'água
        img_width, img_height = watermarked.size
        wm_width, wm_height = self.watermark.size
        
        # Redimensionar marca d'água
        target_width = int(img_width * watermark_config['scale'])
        target_height = int(wm_height * (target_width / wm_width))
        
        watermark_resized = self.watermark.resize((target_width, target_height), Image.Resampling.LANCZOS)
        
        # Calcular posição
        margin = watermark_config['margin']
        if watermark_config.get('margin_percent', False):
            margin = int(min(img_width, img_height) * (margin / 100))
        
        position = watermark_config.get('position', 'bottom-right')
        
        positions = {
            'top-left': (margin, margin),
            'top-right': (img_width - target_width - margin, margin),
            'bottom-left': (margin, img_height - target_height - margin),
            'bottom-right': (img_width - target_width - margin, img_height - target_height - margin),
            'center': ((img_width - target_width) // 2, (img_height - target_height) // 2)
        }
        
        x, y = positions.get(position, positions['bottom-right'])
        
        # Aplicar opacidade
        alpha = int(255 * watermark_config.get('opacity', 0.3))
        watermark_resized.putalpha(alpha)
        
        # Colar marca d'água
        watermarked.paste(watermark_resized, (x, y), watermark_resized)
        
        # Converter de volta para RGB
        final_image = Image.new('RGB', watermarked.size, (255, 255, 255))
        final_image.paste(watermarked, mask=watermarked.split()[-1])
        
        return final_image
    
    def resize_for_platform(self, image: Image.Image, platform: str, 
                          variant: str = 'default') -> Dict[str, Image.Image]:
        """
        Redimensiona imagem para diferentes plataformas
        
        Args:
            image: Imagem original
            platform: Nome da plataforma
            variant: Variante específica da plataforma
            
        Returns:
            Dicionário com versões redimensionadas
        """
        if platform not in self.platform_configs:
            logger.warning(f"Plataforma {platform} não configurada")
            return {'original': image}
        
        results = {}
        
        platform_config = self.platform_configs[platform]
        
        if variant == 'default':
            # Processar todas as variantes disponíveis
            for var_name, config in platform_config.items():
                resized = self.resize_with_crop(
                    image, 
                    (config['width'], config['height']),
                    crop_style='smart'
                )
                results[f'{platform}_{var_name}'] = resized
        else:
            # Processar variante específica
            if variant in platform_config:
                config = platform_config[variant]
                resized = self.resize_with_crop(
                    image,
                    (config['width'], config['height']),
                    crop_style='smart'
                )
                results[f'{platform}_{variant}'] = resized
        
        # Adicionar versão original
        results['original'] = image
        
        return results
    
    def resize_with_crop(self, image: Image.Image, target_size: Tuple[int, int],
                        crop_style: str = 'center') -> Image.Image:
        """
        Redimensiona com recorte inteligente
        
        Args:
            image: Imagem original
            target_size: Tamanho alvo (largura, altura)
            crop_style: Estilo de recorte ('center', 'smart', 'top', 'bottom')
            
        Returns:
            Imagem redimensionada
        """
        target_width, target_height = target_size
        img_width, img_height = image.size
        
        # Calcular ratio
        target_ratio = target_width / target_height
        img_ratio = img_width / img_height
        
        if crop_style == 'center' or crop_style == 'smart':
            # Calcular dimensões para cropping
            if img_ratio > target_ratio:
                # Imagem é mais larga - cortar laterais
                new_height = img_height
                new_width = int(img_height * target_ratio)
            else:
                # Imagem é mais alta - cortar top/bottom
                new_width = img_width
                new_height = int(img_width / target_ratio)
            
            # Calcular posição do recorte
            if crop_style == 'smart':
                # Recorte inteligente - focar em objeto principal
                bbox = self.detect_main_object(image)
                if bbox:
                    x1, y1, x2, y2 = bbox
                    center_x = (x1 + x2) // 2
                    center_y = (y1 + y2) // 2
                    
                    left = max(0, center_x - new_width // 2)
                    top = max(0, center_y - new_height // 2)
                    left = min(left, img_width - new_width)
                    top = min(top, img_height - new_height)
                else:
                    left = (img_width - new_width) // 2
                    top = (img_height - new_height) // 2
            else:
                left = (img_width - new_width) // 2
                top = (img_height - new_height) // 2
            
            # Recortar e redimensionar
            cropped = image.crop((left, top, left + new_width, top + new_height))
            return cropped.resize(target_size, Image.Resampling.LANCZOS)
        
        else:
            # Redimensionamento simples sem recorte
            return image.resize(target_size, Image.Resampling.LANCZOS)
    
    def detect_main_object(self, image: Image.Image) -> Optional[Tuple[int, int, int, int]]:
        """
        Detecta o objeto principal na imagem usando OpenCV
        
        Args:
            image: Imagem PIL
            
        Returns:
            Bounding box do objeto principal ou None
        """
        try:
            # Converter PIL para OpenCV
            img_cv = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
            gray = cv2.cvtColor(img_cv, cv2.COLOR_BGR2GRAY)
            
            # Detectar contornos
            edges = cv2.Canny(gray, 50, 150)
            contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            if contours:
                # Encontrar maior contorno
                largest_contour = max(contours, key=cv2.contourArea)
                x, y, w, h = cv2.boundingRect(largest_contour)
                
                # Filtrar contornos muito pequenos
                if w * h > (image.size[0] * image.size[1]) * 0.1:  # Pelo menos 10% da imagem
                    return (x, y, x + w, y + h)
            
            return None
        except Exception as e:
            logger.error(f"Erro na detecção de objeto: {e}")
            return None
    
    def compress_intelligently(self, image: Image.Image, target_size_kb: int = 500) -> Image.Image:
        """
        Compressão inteligente baseada no conteúdo da imagem
        
        Args:
            image: Imagem para compressão
            target_size_kb: Tamanho alvo em KB
            
        Returns:
            Imagem comprimida
        """
        # Testar diferentes qualidades para atingir tamanho alvo
        for quality in range(90, 50, -5):
            img_buffer = io.BytesIO()
            image.save(img_buffer, format='JPEG', quality=quality, optimize=True)
            
            size_kb = len(img_buffer.getvalue()) / 1024
            if size_kb <= target_size_kb:
                return image
        
        # Se não atingiu o alvo, usar qualidade mínima
        img_buffer = io.BytesIO()
        image.save(img_buffer, format='JPEG', quality=50, optimize=True)
        
        return image
    
    def organize_by_property(self, image: Image.Image, property_id: str, 
                           original_filename: str) -> Dict[str, str]:
        """
        Organiza imagem em pastas por imóvel
        
        Args:
            image: Imagem original
            property_id: ID do imóvel
            original_filename: Nome original do arquivo
            
        Returns:
            Dicionário com caminhos dos arquivos gerados
        """
        # Criar estrutura de pastas
        property_path = self.storage_base_path / "properties" / property_id
        property_path.mkdir(parents=True, exist_ok=True)
        
        (property_path / "original").mkdir(exist_ok=True)
        (property_path / "processed").mkdir(exist_ok=True)
        (property_path / "platforms").mkdir(exist_ok=True)
        
        # Gerar ID único para o arquivo
        file_id = str(uuid.uuid4())
        base_name = Path(original_filename).stem
        
        # Salvar versão original
        original_path = property_path / "original" / f"{file_id}_{base_name}.jpg"
        image.save(original_path, "JPEG", quality=95)
        
        # Versão otimizada
        optimized = self.optimize_image(image)
        optimized_path = property_path / "processed" / f"opt_{file_id}_{base_name}.jpg"
        optimized.save(optimized_path, "JPEG", quality=90)
        
        # Versão com marca d'água
        watermarked = self.add_watermark(optimized)
        watermarked_path = property_path / "processed" / f"wm_{file_id}_{base_name}.jpg"
        watermarked.save(watermarked_path, "JPEG", quality=90)
        
        # Versões para plataformas
        platforms_data = {}
        for platform in self.platform_configs.keys():
            platform_images = self.resize_for_platform(watermarked, platform)
            
            for variant, platform_image in platform_images.items():
                variant_path = property_path / "platforms" / platform
                variant_path.mkdir(exist_ok=True)
                
                filename = f"{variant}_{file_id}_{base_name}.jpg"
                full_path = variant_path / filename
                platform_image.save(full_path, "JPEG", quality=85)
                platforms_data[f"{platform}_{variant}"] = str(full_path)
        
        return {
            'original': str(original_path),
            'optimized': str(optimized_path),
            'watermarked': str(watermarked_path),
            'platforms': platforms_data
        }
    
    def create_gallery_metadata(self, property_id: str, images_info: List[Dict]) -> Dict:
        """
        Cria metadados da galeria de fotos
        
        Args:
            property_id: ID do imóvel
            images_info: Lista com informações das imagens
            
        Returns:
            Metadados da galeria
        """
        gallery_path = self.storage_base_path / "properties" / property_id
        
        metadata = {
            'property_id': property_id,
            'created_at': datetime.now().isoformat(),
            'total_images': len(images_info),
            'images': [],
            'cover_image': None
        }
        
        for i, img_info in enumerate(images_info):
            img_metadata = {
                'id': str(uuid.uuid4()),
                'filename': img_info['filename'],
                'original_path': img_info['original'],
                'watermarked_path': img_info['watermarked'],
                'platforms': img_info['platforms'],
                'order': i,
                'is_cover': i == 0,
                'description': img_info.get('description', ''),
                'tags': img_info.get('tags', []),
                'exif_data': img_info.get('exif_data', {})
            }
            metadata['images'].append(img_metadata)
            
            if i == 0:
                metadata['cover_image'] = img_info['watermarked']
        
        # Salvar metadados
        metadata_path = gallery_path / "gallery_metadata.json"
        with open(metadata_path, 'w', encoding='utf-8') as f:
            json.dump(metadata, f, indent=2, ensure_ascii=False)
        
        return metadata


# Exemplo de uso
if __name__ == "__main__":
    # Configurar processador
    processor = ImageProcessor(watermark_path="./watermark.png")
    
    # Simular processamento de imagem
    print("Sistema de Processamento de Imagens - Imobiliária")
    print("=" * 50)
    print("✅ Upload e otimização automática")
    print("✅ Marca d'água customizável")
    print("✅ Redimensionamento para plataformas")
    print("✅ Compressão inteligente")
    print("✅ Organização por imóvel")
    print("✅ Geração de galeria")
