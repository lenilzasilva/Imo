"""
API FastAPI para Processamento de Imagens com Marca d'água
Sistema completo para imobiliárias
"""

from fastapi import FastAPI, File, UploadFile, HTTPException, Form, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import shutil
from pathlib import Path
import tempfile
import json
from datetime import datetime
import logging

from image_processor import ImageProcessor

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Criar aplicação FastAPI
app = FastAPI(
    title="API de Processamento de Imagens - Imobiliária",
    description="Sistema completo de upload, marca d'água e otimização automática de imagens",
    version="1.0.0"
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modelos Pydantic
class ImageProcessingRequest(BaseModel):
    property_id: str
    watermark_config: Optional[Dict[str, Any]] = None
    platforms: Optional[List[str]] = None
    add_watermark: bool = True
    optimize: bool = True

class WatermarkConfig(BaseModel):
    opacity: float = 0.3
    position: str = "bottom-right"
    scale: float = 0.15
    margin: int = 20
    margin_percent: bool = True

class GalleryResponse(BaseModel):
    property_id: str
    total_images: int
    cover_image: str
    images: List[Dict[str, Any]]

# Instância global do processador
processor = None

@app.on_event("startup")
async def startup_event():
    """Inicializar o processador de imagens"""
    global processor
    
    # Configurar caminhos
    storage_path = os.environ.get("STORAGE_PATH", "./storage")
    watermark_path = os.environ.get("WATERMARK_PATH", "./watermark.png")
    
    # Criar processador
    processor = ImageProcessor(
        watermark_path=watermark_path,
        storage_base_path=storage_path
    )
    
    logger.info("Processador de imagens inicializado com sucesso")

# Endpoint de upload e processamento
@app.post("/api/upload")
async def upload_image(
    file: UploadFile = File(...),
    property_id: str = Form(...),
    watermark_config: Optional[str] = Form(None),
    platforms: Optional[str] = Form(None),
    add_watermark: bool = Form(True),
    optimize: bool = Form(True)
):
    """
    Upload e processamento automático de imagem
    
    - **file**: Arquivo de imagem
    - **property_id**: ID do imóvel
    - **watermark_config**: Configurações da marca d'água (JSON)
    - **platforms**: Plataformas para redimensionamento (JSON array)
    - **add_watermark**: Se deve adicionar marca d'água
    - **optimize**: Se deve otimizar a imagem
    """
    try:
        # Validar arquivo
        if not file.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="Arquivo deve ser uma imagem")
        
        # Processar configurações
        wm_config = {}
        if watermark_config:
            try:
                wm_config = json.loads(watermark_config)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Configuração da marca d'água inválida")
        
        target_platforms = []
        if platforms:
            try:
                target_platforms = json.loads(platforms)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Lista de plataformas inválida")
        
        # Ler arquivo
        contents = await file.read()
        
        # Verificar se o processador está inicializado
        if not processor:
            raise HTTPException(status_code=500, detail="Processador não inicializado")
        
        # Salvar temporariamente
        with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as tmp_file:
            tmp_file.write(contents)
            tmp_path = tmp_file.name
        
        try:
            # Carregar imagem
            from PIL import Image
            image = Image.open(tmp_path)
            
            # Processar imagem
            if optimize:
                image = processor.optimize_image(image)
            
            if add_watermark:
                image = processor.add_watermark(image, wm_config)
            
            # Organizar por imóvel
            result = processor.organize_by_property(
                image=image,
                property_id=property_id,
                original_filename=file.filename
            )
            
            return JSONResponse({
                "success": True,
                "message": "Imagem processada com sucesso",
                "data": {
                    "property_id": property_id,
                    "original_filename": file.filename,
                    "paths": result,
                    "processed_at": datetime.now().isoformat()
                }
            })
        
        finally:
            # Limpar arquivo temporário
            os.unlink(tmp_path)
    
    except Exception as e:
        logger.error(f"Erro no processamento: {e}")
        raise HTTPException(status_code=500, detail=f"Erro interno: {str(e)}")

# Endpoint para obter galeria do imóvel
@app.get("/api/gallery/{property_id}")
async def get_gallery(property_id: str) -> GalleryResponse:
    """
    Obtém galeria de fotos de um imóvel
    """
    try:
        gallery_path = Path(processor.storage_base_path) / "properties" / property_id
        metadata_path = gallery_path / "gallery_metadata.json"
        
        if not metadata_path.exists():
            raise HTTPException(status_code=404, detail="Galeria não encontrada")
        
        with open(metadata_path, 'r', encoding='utf-8') as f:
            metadata = json.load(f)
        
        return GalleryResponse(**metadata)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro ao obter galeria: {e}")
        raise HTTPException(status_code=500, detail="Erro interno")

# Endpoint para obter imagem específica
@app.get("/api/image/{property_id}/{image_type}/{filename}")
async def get_image(property_id: str, image_type: str, filename: str):
    """
    Serve imagem processada
    
    - **image_type**: Tipo de imagem (original, watermarked, platforms)
    - **filename**: Nome do arquivo
    """
    try:
        base_path = Path(processor.storage_base_path) / "properties" / property_id
        
        if image_type == "original":
            image_path = base_path / "original" / filename
        elif image_type == "watermarked":
            image_path = base_path / "processed" / filename
        elif image_type == "platforms":
            parts = filename.split('_', 1)
            if len(parts) > 1:
                platform = parts[0]
                image_path = base_path / "platforms" / platform / filename
            else:
                raise HTTPException(status_code=400, detail="Nome de arquivo inválido")
        else:
            raise HTTPException(status_code=400, detail="Tipo de imagem inválido")
        
        if not image_path.exists():
            raise HTTPException(status_code=404, detail="Imagem não encontrada")
        
        return FileResponse(str(image_path))
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro ao servir imagem: {e}")
        raise HTTPException(status_code=500, detail="Erro interno")

# Endpoint para listar todos os imóveis
@app.get("/api/properties")
async def list_properties():
    """Lista todos os imóveis com galerias"""
    try:
        properties_path = Path(processor.storage_base_path) / "properties"
        
        if not properties_path.exists():
            return {"properties": []}
        
        properties = []
        for property_dir in properties_path.iterdir():
            if property_dir.is_dir():
                metadata_path = property_dir / "gallery_metadata.json"
                if metadata_path.exists():
                    with open(metadata_path, 'r', encoding='utf-8') as f:
                        metadata = json.load(f)
                        properties.append({
                            "property_id": property_dir.name,
                            "total_images": metadata.get("total_images", 0),
                            "cover_image": metadata.get("cover_image", ""),
                            "created_at": metadata.get("created_at", "")
                        })
        
        return {"properties": properties}
    
    except Exception as e:
        logger.error(f"Erro ao listar imóveis: {e}")
        raise HTTPException(status_code=500, detail="Erro interno")

# Endpoint para deletar imagem
@app.delete("/api/image/{property_id}/{filename}")
async def delete_image(property_id: str, filename: str):
    """Remove imagem da galeria do imóvel"""
    try:
        base_path = Path(processor.storage_base_path) / "properties" / property_id
        
        # Remover de todas as pastas
        files_to_remove = [
            base_path / "original" / filename,
            base_path / "processed" / filename,
            base_path / "processed" / filename.replace("opt_", "").replace("wm_", ""),
        ]
        
        # Verificar pastas de plataformas
        platforms_path = base_path / "platforms"
        if platforms_path.exists():
            for platform_dir in platforms_path.iterdir():
                if platform_dir.is_dir():
                    files_to_remove.append(platform_dir / filename)
        
        removed_count = 0
        for file_path in files_to_remove:
            if file_path.exists():
                file_path.unlink()
                removed_count += 1
        
        # Atualizar metadados da galeria
        metadata_path = base_path / "gallery_metadata.json"
        if metadata_path.exists():
            with open(metadata_path, 'r', encoding='utf-8') as f:
                metadata = json.load(f)
            
            # Remover imagem dos metadados
            metadata["images"] = [
                img for img in metadata["images"] 
                if not (img["filename"] == filename or 
                       img["filename"] in filename or 
                       filename in img["filename"])
            ]
            
            metadata["total_images"] = len(metadata["images"])
            
            # Atualizar cover se necessário
            if metadata["images"] and not any(img.get("is_cover", False) for img in metadata["images"]):
                if metadata["images"]:
                    metadata["images"][0]["is_cover"] = True
                    metadata["cover_image"] = metadata["images"][0]["watermarked_path"]
            
            with open(metadata_path, 'w', encoding='utf-8') as f:
                json.dump(metadata, f, indent=2, ensure_ascii=False)
        
        return {
            "success": True,
            "message": f"Imagem removida com sucesso",
            "files_removed": removed_count
        }
    
    except Exception as e:
        logger.error(f"Erro ao deletar imagem: {e}")
        raise HTTPException(status_code=500, detail="Erro interno")

# Endpoint para atualizar configurações de marca d'água
@app.put("/api/watermark-config")
async def update_watermark_config(config: WatermarkConfig):
    """Atualiza configurações globais da marca d'água"""
    try:
        # Atualizar configurações do processador
        processor.default_watermark_config = config.dict()
        
        return {
            "success": True,
            "message": "Configurações atualizadas com sucesso",
            "config": config.dict()
        }
    
    except Exception as e:
        logger.error(f"Erro ao atualizar configuração: {e}")
        raise HTTPException(status_code=500, detail="Erro interno")

# Endpoint de saúde da API
@app.get("/api/health")
async def health_check():
    """Verifica o status da API"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "storage_path": processor.storage_base_path if processor else None,
        "watermark_loaded": processor.watermark is not None if processor else False
    }

# Servir arquivos estáticos (se necessário)
@app.get("/")
async def root():
    """Endpoint raiz da API"""
    return {
        "message": "API de Processamento de Imagens - Imobiliária",
        "version": "1.0.0",
        "endpoints": {
            "upload": "/api/upload",
            "gallery": "/api/gallery/{property_id}",
            "properties": "/api/properties",
            "health": "/api/health"
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
