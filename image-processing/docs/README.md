# Sistema de Processamento de Imagens com Marca d'água - Imobiliária

## Visão Geral

Sistema completo de processamento automático de imagens para imobiliárias, desenvolvido com tecnologias modernas e focado na automatização completa do fluxo de trabalho.

### 🚀 Funcionalidades Principais

1. **Upload e Otimização Automática**
   - Suporte para JPEG, PNG, WebP
   - Otimização inteligente sem perda de qualidade perceptível
   - Redimensionamento automático com recorte inteligente
   - Filtros de melhoria automática (nitidez, contraste)

2. **Sistema de Marca d'água Customizável**
   - Logo da imobiliária configurável
   - Posicionamento flexível (cantos, centro)
   - Controle de opacidade e escala
   - Margens personalizáveis

3. **Redimensionamento para Diferentes Plataformas**
   - Instagram (posts, stories, square)
   - Facebook (posts, cover)
   - Site (hero, galeria, thumbnails)
   - Portais imobiliários (principal, miniatura)

4. **Compressão Inteligente**
   - Algoritmo adaptativo baseado no conteúdo
   - Controle de qualidade por plataforma
   - Otimização de tamanho sem perda visual

5. **Organização Automática por Imóvel**
   - Estrutura de pastas hierárquica
   - Versões original, processada e para plataformas
   - Metadados JSON para cada galeria

6. **Galeria Avançada com Zoom e Slideshow**
   - Visualização em grade responsiva
   - Slideshow com navegação por teclado
   - Zoom e visualização em tela cheia
   - Busca por tags e descrições

## 🏗️ Arquitetura do Sistema

```
image-processing/
├── backend/
│   ├── image_processor.py     # Core de processamento
│   ├── api.py                # API FastAPI
│   └── requirements.txt      # Dependências Python
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── pages/           # Páginas da aplicação
│   │   ├── services/        # Serviços e API
│   │   └── App.tsx          # Aplicação principal
│   ├── package.json         # Dependências Node.js
│   └── vite.config.ts       # Configuração Vite
├── docs/                    # Documentação
└── examples/               # Exemplos de uso
```

## 🛠️ Tecnologias Utilizadas

### Backend
- **Python 3.9+**: Linguagem principal
- **FastAPI**: Framework web moderno
- **PIL/Pillow**: Processamento de imagens
- **OpenCV**: Visão computacional para recorte inteligente
- **NumPy**: Operações numéricas
- **AIOFiles**: Operações assíncronas de arquivo

### Frontend
- **React 18**: Biblioteca de interface
- **TypeScript**: Tipagem estática
- **Vite**: Build tool moderno
- **Tailwind CSS**: Framework CSS utility-first
- **Framer Motion**: Animações
- **React Dropzone**: Upload de arquivos
- **React Image Gallery**: Galeria de imagens

## 📦 Instalação e Configuração

### Pré-requisitos
- Python 3.9+
- Node.js 16+
- pip ou poetry (Python)
- npm ou yarn (Node.js)

### 1. Backend - Python/FastAPI

```bash
# Navegar para o diretório backend
cd image-processing/backend

# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente
export WATERMARK_PATH="./watermark.png"
export STORAGE_PATH="./storage"
export API_HOST="0.0.0.0"
export API_PORT="8000"

# Executar servidor de desenvolvimento
uvicorn api:app --reload --host $API_HOST --port $API_PORT
```

### 2. Frontend - React/TypeScript

```bash
# Navegar para o diretório frontend
cd image-processing/frontend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
echo "REACT_APP_API_URL=http://localhost:8000" > .env

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

### 3. Configuração da Marca d'água

1. Coloque seu logo da imobiliária em `backend/watermark.png`
2. Configure as dimensões adequadas (recomendado: 200x200px)
3. Use fundo transparente (PNG)

## 🔧 API Endpoints

### Upload e Processamento
- `POST /api/upload` - Upload e processamento de imagem
- `GET /api/gallery/{property_id}` - Obter galeria do imóvel
- `GET /api/properties` - Listar todos os imóveis

### Gestão de Imagens
- `GET /api/image/{property_id}/{type}/{filename}` - Servir imagem
- `DELETE /api/image/{property_id}/{filename}` - Deletar imagem

### Configurações
- `PUT /api/watermark-config` - Atualizar configuração da marca d'água
- `GET /api/health` - Verificar saúde da API

## 🎨 Interface do Usuário

### Dashboard
- Visão geral das galerias
- Estatísticas de processamento
- Status do sistema
- Busca rápida de imóveis

### Upload
- Drag & drop de múltiplos arquivos
- Configuração de marca d'água em tempo real
- Preview das configurações
- Progresso de processamento individual

### Galeria
- Visualização em grade responsiva
- Slideshow com zoom
- Filtros por plataforma
- Download individual
- Busca por tags e descrições

## 📊 Estrutura de Arquivos

```
storage/
└── properties/
    └── {property_id}/
        ├── original/           # Imagens originais
        ├── processed/          # Versões processadas
        │   ├── opt_*.jpg       # Otimizadas sem marca d'água
        │   └── wm_*.jpg        # Com marca d'água
        ├── platforms/          # Versões por plataforma
        │   ├── instagram/
        │   ├── facebook/
        │   ├── site/
        │   └── portal/
        └── gallery_metadata.json # Metadados da galeria
```

## 🔍 Algoritmos Implementados

### 1. Otimização Inteligente
```python
def optimize_image(self, image, max_size=(1920, 1080), quality=90):
    # Redimensionamento proporcional
    if image.size[0] > max_size[0] or image.size[1] > max_size[1]:
        image.thumbnail(max_size, Image.Resampling.LANCZOS)
    
    # Melhoria de nitidez sutil
    enhancer = ImageEnhance.Sharpness(image)
    image = enhancer.enhance(1.1)
    
    return image
```

### 2. Recorte Inteligente
```python
def resize_with_crop(self, image, target_size, crop_style='smart'):
    # Detecção de objeto principal com OpenCV
    bbox = self.detect_main_object(image)
    
    # Recorte centrado no objeto principal
    if bbox and crop_style == 'smart':
        # Lógica de recorte inteligente
    else:
        # Recorte central simples
```

### 3. Compressão Adaptativa
```python
def compress_intelligently(self, image, target_size_kb=500):
    # Teste de qualidades para atingir tamanho alvo
    for quality in range(90, 50, -5):
        # Testar compressão e verificar tamanho
        if calculated_size <= target_size_kb:
            return compressed_image
```

## 🔒 Segurança e Boas Práticas

### Upload Seguro
- Validação de tipo de arquivo
- Limite de tamanho de arquivo
- Sanitização de nomes de arquivo
- Isolamento de uploads

### Armazenamento
- Organização hierárquica segura
- Controle de permissões
- Backup automático de originais
- Limpeza de arquivos temporários

### API Security
- Rate limiting
- Validação de entrada
- CORS configurado adequadamente
- Logging de auditoria

## 📈 Monitoramento e Logs

### Métricas Coletadas
- Tempo de processamento por imagem
- Taxa de sucesso de uploads
- Uso de armazenamento
- Performance da API

### Logs Implementados
- Processamento de imagens
- Erros da API
- Operações de arquivo
- Métricas de performance

## 🚀 Otimizações de Performance

### Backend
- Processamento assíncrono
- Cache de configurações
- Pool de conexões
- Compressão em streaming

### Frontend
- Lazy loading de componentes
- Otimização de bundle
- CDN para assets estáticos
- Virtualização de listas grandes

## 🔧 Configurações Avançadas

### Plataformas Suportadas

```python
platform_configs = {
    'instagram': {
        'square': {'width': 1080, 'height': 1080, 'quality': 90},
        'story': {'width': 1080, 'height': 1920, 'quality': 90},
    },
    'facebook': {
        'post': {'width': 1200, 'height': 630, 'quality': 85},
        'cover': {'width': 851, 'height': 315, 'quality': 90},
    },
    'site': {
        'hero': {'width': 1920, 'height': 1080, 'quality': 90},
        'galeria': {'width': 800, 'height': 600, 'quality': 80},
    }
}
```

### Marca d'água
```python
watermark_config = {
    'opacity': 0.3,           # 30% de opacidade
    'position': 'bottom-right', # Posição
    'scale': 0.15,            # 15% do tamanho da imagem
    'margin': 20,             # Margem de 20px ou 20%
    'margin_percent': True    # Usar porcentagem
}
```

## 📱 Responsividade

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Otimizações Móveis
- Thumbnails menores
- Carregamento progressivo
- Gestos de swipe na galeria
- Interface touch-friendly

## 🔄 Integração com Sistemas Externos

### APIs de Terceiros
- Sistema de gestão imobiliária
- Portais de anúncios
- Redes sociais
- Storage em nuvem (S3, Google Cloud)

### Webhooks
- Notificações de processamento
- Sincronização com CRMs
- Integração com sistemas de backup

## 📋 Testes

### Backend Tests
```bash
cd backend
python -m pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Testes de Integração
```bash
# Teste completo do fluxo
python examples/integration_test.py
```

## 🚀 Deploy

### Docker (Recomendado)

```dockerfile
# Dockerfile exemplo
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  api:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      - ./storage:/app/storage
      - ./watermarks:/app/watermarks
  
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - api
```

### Deploy na Nuvem

#### AWS
- ECS para containerização
- S3 para armazenamento
- CloudFront para CDN
- RDS para metadados

#### Google Cloud
- Cloud Run para API
- Cloud Storage para imagens
- Cloud CDN para entrega

## 📞 Suporte e Contato

### Documentação
- Wiki do projeto: `/docs/wiki`
- API Reference: `/docs/api`
- Guias de usuário: `/docs/user-guides`

### Issues e Bugs
- GitHub Issues: `/issues`
- Email: suporte@imagempro.com
- Chat: suporte técnico em tempo real

### Comunidade
- Discord: comunidade de desenvolvedores
- Stack Overflow: tag `imagempro`
- Medium: blog técnico

---

## 📄 Licença

Este projeto é licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## 🤝 Contribuições

Contribuições são bem-vindas! Por favor, leia o arquivo CONTRIBUTING.md para detalhes sobre como contribuir.

---

**Desenvolvido com ❤️ para Imobiliárias**