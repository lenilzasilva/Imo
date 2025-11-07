# 🏠 Sistema de Processamento de Imagens com Marca d'água - Imobiliária

[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://python.org)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-green.svg)](https://fastapi.tiangolo.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://typescriptlang.org)

Sistema completo de processamento automático de imagens com marca d'água desenvolvido especificamente para imobiliárias. Automatiza todo o fluxo de trabalho de imagens, desde o upload até a publicação em múltiplas plataformas.

## ✨ Funcionalidades Principais

- **📸 Upload e Otimização Automática**: Suporte para múltiplos formatos com otimização inteligente
- **🏷️ Marca d'água Customizável**: Logo da imobiliária com posicionamento flexível
- **📱 Redimensionamento Multi-Plataforma**: Geração automática para Instagram, Facebook, Sites e Portais
- **🗜️ Compressão Inteligente**: Algoritmo adaptativo sem perda de qualidade perceptível
- **📁 Organização Automática**: Estrutura hierárquica por imóvel com metadados
- **🖼️ Galeria Avançada**: Slideshow com zoom, busca e filtros

## 🚀 Início Rápido

### Instalação Automática

```bash
# Clone o repositório
git clone <repository-url>
cd image-processing

# Execute o instalador automático
python install.py
```

### Iniciar Sistema

**Windows:**
```bash
start_windows.bat
```

**Linux/Mac:**
```bash
./start_unix.sh
```

### Acessar Aplicação

- **Frontend**: http://localhost:3000
- **API**: http://localhost:8000
- **Documentação API**: http://localhost:8000/docs

## 📋 Pré-requisitos

- **Python 3.9+**
- **Node.js 16+**
- **pip** (gerenciador de pacotes Python)
- **npm** (gerenciador de pacotes Node.js)

## 🛠️ Instalação Manual

### Backend (Python/FastAPI)

```bash
cd backend

# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Executar API
uvicorn api:app --reload --host 0.0.0.0 --port 8000
```

### Frontend (React/TypeScript)

```bash
cd frontend

# Instalar dependências
npm install

# Executar aplicação
npm run dev
```

## 🏗️ Arquitetura

```
image-processing/
├── backend/               # API Python/FastAPI
│   ├── image_processor.py # Core de processamento
│   ├── api.py            # Endpoints da API
│   └── requirements.txt  # Dependências Python
├── frontend/             # Interface React/TypeScript
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── pages/       # Páginas da aplicação
│   │   └── services/    # Serviços API
│   └── package.json     # Dependências Node.js
├── docs/                # Documentação completa
└── examples/            # Exemplos de uso
```

## 📱 Plataformas Suportadas

### Instagram
- **Post Quadrado**: 1080x1080px
- **Story**: 1080x1920px

### Facebook
- **Post**: 1200x630px
- **Cover**: 851x315px

### Site
- **Hero**: 1920x1080px
- **Galeria**: 800x600px
- **Thumbnail**: 300x225px

### Portais Imobiliários
- **Principal**: 800x600px
- **Miniatura**: 200x150px

## 🎨 Configuração de Marca d'água

Adicione seu logo da imobiliária:

```bash
# Coloque seu arquivo em:
backend/watermarks/default_logo.png

# Configurações recomendadas:
# - Dimensões: 200x200px
# - Formato: PNG com transparência
# - Tamanho: < 500KB
```

### Personalização da Marca d'água

```python
watermark_config = {
    'opacity': 0.3,           # Opacidade (0.1 - 1.0)
    'position': 'bottom-right', # Posição
    'scale': 0.15,            # Tamanho relativo (5% - 30%)
    'margin': 20,             # Margem
    'margin_percent': True    # Usar porcentagem da imagem
}
```

## 📊 API Endpoints

### Upload e Processamento
- `POST /api/upload` - Upload e processamento de imagem
- `GET /api/gallery/{property_id}` - Obter galeria do imóvel
- `GET /api/properties` - Listar todos os imóveis

### Gestão de Imagens
- `GET /api/image/{property_id}/{type}/{filename}` - Servir imagem
- `DELETE /api/image/{property_id}/{filename}` - Deletar imagem

### Configurações
- `PUT /api/watermark-config` - Atualizar configuração
- `GET /api/health` - Verificar saúde da API

## 🐳 Deploy com Docker

```bash
# Executar com Docker Compose
docker-compose up --build

# Acessar aplicação
# Frontend: http://localhost:3000
# Backend: http://localhost:8000
```

### Dockerfile Customizado

```dockerfile
# Backend
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 📖 Exemplos de Uso

### Processamento Programático

```python
from image_processor import ImageProcessor

# Inicializar processador
processor = ImageProcessor(
    watermark_path="./watermark.png",
    storage_base_path="./storage"
)

# Processar imagem
image = Image.open("foto.jpg")
optimized = processor.optimize_image(image)
watermarked = processor.add_watermark(optimized)

# Organizar por imóvel
result = processor.organize_by_property(
    image=watermarked,
    property_id="imovel-001",
    original_filename="foto.jpg"
)
```

### Upload via API

```javascript
// Frontend React
const formData = new FormData();
formData.append('file', file);
formData.append('property_id', 'imovel-001');
formData.append('watermark_config', JSON.stringify({
    opacity: 0.3,
    position: 'bottom-right'
}));

const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
});

const result = await response.json();
```

## 🔧 Configurações Avançadas

### Adicionar Nova Plataforma

```python
# Em image_processor.py
processor.platform_configs['nova_plataforma'] = {
    'post': {
        'width': 1200,
        'height': 800,
        'quality': 90
    }
}
```

### Configurar Qualidade de Compressão

```python
# Compressão específica por caso de uso
def compress_for_web(self, image):
    return self.compress_intelligently(image, target_size_kb=300)

def compress_for_print(self, image):
    return image.save("high_quality.jpg", quality=95)
```

## 📈 Monitoramento

### Métricas Disponíveis
- Tempo de processamento por imagem
- Taxa de sucesso de uploads
- Uso de armazenamento
- Performance da API

### Logs Implementados
- Processamento de imagens
- Erros da API
- Operações de arquivo
- Métricas de performance

## 🧪 Testes

### Executar Testes

```bash
# Backend
cd backend
python -m pytest tests/ -v

# Frontend
cd frontend
npm test

# Integração
python examples/test_integration.py
```

## 🔒 Segurança

- ✅ Validação de tipos de arquivo
- ✅ Limite de tamanho de upload
- ✅ Sanitização de nomes
- ✅ Isolamento de uploads
- ✅ CORS configurado
- ✅ Rate limiting

## 📱 Responsividade

- 📱 Mobile-first design
- 🖥️ Desktop otimizado
- 🎯 Touch-friendly
- ⚡ Performance otimizada

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🆘 Suporte

- 📧 **Email**: suporte@imagempro.com
- 💬 **Chat**: Suporte técnico em tempo real
- 📚 **Documentação**: [docs/README.md](docs/README.md)
- 🐛 **Issues**: [GitHub Issues](issues)

## 🎯 Roadmap

### Versão 1.1
- [ ] Integração com cloud storage (AWS S3, Google Cloud)
- [ ] Batch processing para múltiplas imagens
- [ ] Dashboard de analytics avançado
- [ ] API de webhooks

### Versão 1.2
- [ ] Machine learning para classificação automática
- [ ] Filtros inteligentes
- [ ] Watermark dinâmico com informações do imóvel
- [ ] Integração com CRMs imobiliários

### Versão 2.0
- [ ] Aplicativo mobile nativo
- [ ] IA para melhoria automática
- [ ] Marketplace de templates
- [ ] Multi-tenant para corretoras

## 📞 Contato

**Desenvolvido com ❤️ para Imobiliárias**

- Website: [www.imagempro.com](https://www.imagempro.com)
- LinkedIn: [/company/imagempro](https://linkedin.com/company/imagempro)
- Twitter: [@imagempro](https://twitter.com/imagempro)

---

⭐ **Se este projeto foi útil, considere dar uma estrela no GitHub!**