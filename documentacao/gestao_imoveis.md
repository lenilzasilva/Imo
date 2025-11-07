# Gestão de Imóveis 🏠

## Índice
1. [Introdução à Gestão de Imóveis](#introdução-à-gestão-de-imóveis)
2. [Listagem e Visualização](#listagem-e-visualização)
3. [Cadastro de Imóveis](#cadastro-de-imóveis)
4. [Edição de Imóveis](#edição-de-imóveis)
5. [Gestão de Imagens](#gestão-de-imagens)
6. [Status e Ciclo de Vida](#status-e-ciclo-de-vida)
7. [Busca e Filtros](#busca-e-filtros)
8. [Atribuição e Responsáveis](#atribuição-e-responsáveis)
9. [Relatórios e Analytics](#relatórios-e-analytics)
10. [Integrações com Portais](#integrações-com-portais)
11. [Boas Práticas](#boas-práticas)

---

## Introdução à Gestão de Imóveis

A **Gestão de Imóveis** é o coração da sua operação imobiliária. Esta seção permite que você cadastre, edite, organize e monitore todo o seu portfólio de propriedades.

### Tipos de Imóveis Suportados

```
🏢 RESIDENCIAL
├── 🏠 Casa
├── 🏢 Apartamento
├── 🏞️ Sobrado
├── 🏘️ Kitnet/Studio
└── 🌾 Fazenda/Chácara

🏪 COMERCIAL  
├── 🏢 Sala Comercial
├── 🏬 Loja
├── 🏭 Galpão
├── 🏨 Hotel/Pousada
└── 📦 Depósito

🌍 TERRENOS
├── 🏞️ Terreno Urbano
├── 🌾 Terreno Rural
├── 🏖️ Praia/Mar
└── ⛰️ Montanha
```

### Tipos de Transação

#### 💰 Venda
- **Preço fixo** ou **sob consulta**
- **Aceita proposta** de negociação
- **Possibilita financiamento**
- **Documentação completa**

#### 🏠 Aluguel
- **Valor mensal** ou **temporada**
- **Condições** de garantia
- **Prazo** do contrato
- **IPTU e despesas**

#### 🏖️ Temporada
- **Período específico** (férias, feriados)
- **Valor diário/semanal**
- **Regras** de uso
- **Mobiliado** ou **não**

---

## Listagem e Visualização

### Visualização em Cards

#### Layout Padrão
```
┌─────────────────────────────────────┐
│  [📷 Foto Principal]                │
│                                     │
│  Título do Imóvel                   │
│  💰 R$ 450.000 | 3🏠 2🚿 1🚗       │
│  📍 Centro, São Paulo               │
│                                     │
│  🟢 Disponível | 👤 João Silva     │
└─────────────────────────────────────┘
```

#### Informações por Card

##### Foto Principal
- **Primeira imagem** enviada
- **Redimensionada** automaticamente (400x300px)
- **Marca d'água** aplicada
- **SEO otimizado** para web

##### Título
- **Nome completo** do imóvel
- **Características principais**
- **Localização resumida**

##### Preço
- **Formato brasileiro**: R$ 450.000
- **Alternativo**: R$ 4.500/mês (aluguel)
- **Destaque** visual para chamar atenção

##### Características
- **3🏠**: Quartos
- **2🚿**: Banheiros  
- **1🚗**: Vagas de garagem
- **85m²**: Área total

##### Localização
- **Bairro**, Cidade
- **Ícone** de localização
- **Link para mapa** (opcional)

##### Status e Responsável
- **Status atual** com cor
- **Corretor responsável**
- **Disponibilidade** de contato

### Visualização em Lista

#### Tabela Detalhada
| Foto | Título | Tipo | Preço | Status | Responsável | Ações |
|------|--------|------|-------|--------|-------------|-------|
| 🖼️ | Apt 3q Centro | Apartamento | R$ 450k | 🟢 Disponível | João Silva | 👁️📝🗑️ |

#### Colunas Disponíveis
- **Foto**: Imagem principal
- **Título**: Nome do imóvel
- **Tipo**: Categoria
- **Preço**: Valor da transação
- **Quartos**: Quantidade
- **Banheiros**: Quantidade
- **Vagas**: Garagem
- **Área**: Total e construída
- **Cidade/Bairro**: Localização
- **Status**: Situação atual
- **Responsável**: Corretor
- **Data Cadastro**: Quando foi cadastrado
- **Última Atualização**: Mudanças recentes
- **Ações**: Visualizar/Editar/Excluir

### Ordenação e Organização

#### Opções de Ordenação
1. **📅 Mais Recentes**: Últimos cadastros
2. **💰 Menor Preço**: Crescente
3. **💰 Maior Preço**: Decrescente  
4. **🔤 Nome A-Z**: Alfabética
5. **📊 Relevância**: Para buscas
6. **⭐ Destaque**: Imóveis em evidência

#### Agrupamento
- **Por Status**: Disponível, vendido, etc.
- **Por Tipo**: Casa, apartamento, etc.
- **Por Responsável**: Por corretor
- **Por Preço**: Faixas de valor
- **Por Localização**: Por cidade/bairro

---

## Cadastro de Imóveis

### Wizard de Cadastro

#### Etapa 1: Informações Básicas ⭐ (Obrigatório)

##### Dados Essenciais
```
Título do Imóvel *
Exemplo: "Apartamento 3 quartos - Centro"

Descrição *
Exemplo: "Apartamento reformado com vista panorâmica, 
localizado no coração do centro da cidade, próximo ao 
metrô, comércios e serviços."

Tipo de Imóvel * ⭐ (selecione)
├── 🏢 Apartamento
├── 🏠 Casa
├── 🏞️ Sobrado
├── 🏬 Loja
├── 🏭 Galpão
└── 🏞️ Terreno

Tipo de Transação * ⭐ (selecione)
├── 💰 Venda
├── 🏠 Aluguel
└── 🏖️ Temporada

Preço *
Formatos aceitos:
• Venda: 450000 (apenas números)
• Aluguel: 2500 (valor mensal)
• Temporada: 150 (valor diário)
```

##### Validações Automáticas
- **Título**: Mín. 10 caracteres
- **Descrição**: Mín. 50 caracteres
- **Preço**: Mín. R$ 1.000
- **Tipo**: Deve estar na lista
- **Transação**: Obrigatório

#### Etapa 2: Localização ⭐ (Obrigatório)

##### Endereço Completo
```
Endereço *
Exemplo: "Rua das Flores, 123"

CEP * 
Exemplo: "01310-100"
→ Sistema busca automaticamente:
  - Cidade
  - Estado  
  - Bairro
  - Coordenadas

Cidade * (auto-preenchido pelo CEP)
Estado * (auto-preenchido pelo CEP)
Bairro * (auto-preenchido pelo CEP)
Complemento (opcional)
Exemplo: "Apto 45, Bloco B"
```

##### Localização Avançada
```
Latitude (opcional)
Para mapas precisos
Exemplo: -23.5615

Longitude (opcional)  
Exemplo: -46.6562

Ponto de Referência (opcional)
Exemplo: "Próximo ao Shopping XYZ"
```

##### Recursos de Mapas
- **Busca automática** por CEP
- **Geolocalização** inteligente
- **Visualização** no mapa (próxima versão)
- **Cálculo de distância** (próxima versão)

#### Etapa 3: Características

##### Divisões
```
Quartos (opcional)
0 - 20 quartos
Padrão: "3"

Banheiros (opcional)  
0 - 15 banheiros
Padrão: "2"

Vagas de Garagem (opcional)
0 - 10 vagas
Padrão: "1"
```

##### Áreas
```
Área Total (m²) (opcional)
Exemplo: "85.5"
→ Apenas números (decimais com ponto)

Área Construída (m²) (opcional)
Exemplo: "80.0"
→ Pode ser menor que a total
```

##### Características Especiais
```
Características (lista)
Adicione quantas quiser:
✅ Piscina
✅ Churrasqueira  
✅ Varanda
✅ Sacada
✅ Garden
✅ Playgroud
✅ Portão eletrônico
✅ Vigilância
✅エレベador
✅ academia
✅ salão de festas
✅ playground
✅ campo de futebol
```

#### Etapa 4: Status e Atribuição

##### Status do Imóvel ⭐ (selecione)
```
🟢 Disponível
   • Imóvel pronto para venda/aluguel
   • Visível para clientes
   • Ativo em campanhas

🔄 Em Negociação
   • Possível cliente interessado
   • Mantém visível para outros
   • Atualize quando finalizar

💰 Vendido/Alugado
   • Transação finalizada
   • Remove da listagem ativa
   • Mantém histórico

🔒 Reservado  
   • Compromissado mas não finalizado
   • Bloqueado para novos clientes
   • Status temporário

🗑️ Removido
   • Não disponível para negócio
   • Arquivado para histórico
```

##### Responsabilidade
```
Proprietário (opcional)
Nome do dono do imóvel
Exemplo: "Maria Silva"
→ Para imóveis de terceiros

Corretor Responsável * ⭐ (selecione)
├── João Silva (você)
├── Ana Santos  
├── Pedro Costa
└── [Outro da equipe]

Criado por ⭐ (automático)
Seu nome como criador
→ Para controle de auditoria
```

#### Etapa 5: Upload de Imagens

##### Especificações Técnicas
```
Formatos Aceitos: JPG, PNG, WEBP
Tamanho Máximo: 10MB por arquivo
Quantidade: 1-20 imagens
Resolução: Mín. 800x600px (recomendado: 1920x1080)

Processamento Automático:
✅ Marca d'água aplicada
✅ Redimensionamento otimizado
✅ Compressão para web
✅ Geração de thumbnail
```

##### Interface de Upload

###### Drag & Drop
- **Arraste** as imagens para a área
- **Múltipla seleção** possível
- **Preview instantâneo**
- **Barra de progresso**

###### Selecionar Arquivos
- **Clique** na área de upload
- **Selecione** arquivos do computador
- **Navegação** por pastas
- **Seleção múltipla**

###### Organização de Imagens
- **Primeira imagem** = foto principal
- **Reordenar** por arrastar
- **Remover** individualmente
- **Adicionar legendas** (próxima versão)

##### Boas Práticas para Fotos

###### Sequência Recomendada
1. **🏠 Fachada externa** (primeira impressão)
2. **🚪 Entrada/sala** (ambiente principal)
3. **🍳 Cozinha** (funcionalidade)
4. **🛏️ Quartos** (privacidade)
5. **🚿 Banheiros** (limpeza)
6. **🚗 Garagem** (praticidade)
7. **🌅 Vista/varanda** (diferencial)
8. **🔍 Detalhes** (acabamentos)

###### Dicas de Qualidade
- **Iluminação natural** sempre que possível
- **Angulos amplos** para mostrar espaços
- **Horários** 10h-16h (melhor luz)
- **Limpeza** antes da sessão
- **Ambientes** organizados e arrumados

---

## Edição de Imóveis

### Acesso à Edição

#### Via Listagem
1. **Clique** no card do imóvel
2. **Botão** "Editar" (canto superior direito)

#### Via Detalhes
1. **Visualize** o imóvel
2. **Botão** "Editar" na barra de ações

### Campos Editáveis

#### Informação Básica
- **Título**: Mudar nome/descrição
- **Descrição**: Atualizar detalhes
- **Preço**: Ajustar valor
- **Status**: Alterar disponibilidade

#### Características
- **Adicionar/remover** características
- **Atualizar** áreas
- **Modificar** quartos/banheiros

#### Responsabilidade
- **Transferir** para outro corretor
- **Atualizar** proprietário
- **Modificar** disponibilidade

### Versionamento

#### Histórico de Alterações
```
Data: 15/01/2025 14:30
Usuário: João Silva
Alterações:
  • Preço: R$ 400.000 → R$ 450.000
  • Status: Disponível → Em Negociação
  • Descrição: Adicionado informação sobre vista

Data: 10/01/2025 10:15  
Usuário: João Silva
Alterações:
  • Imagens: Adicionadas 3 fotos
  • Características: Adicionado "Piscina"
```

#### Controle de Versão
- **Todas as mudanças** são registradas
- **Usuário responsável** por cada alteração
- **Data/hora** de cada modificação
- **Possibilidade** de reverter (admin)

---

## Gestão de Imagens

### Processamento Automático

#### Marca D'água
```
Posição: Canto inferior direito
Opacidade: 30%
Texto: "Nome da Imobiliária"
Fonte: Arial, 14px
Cor: Branco com contorno preto
```

#### Redimensionamento
```
Foto Principal: 800x600px
Thumbnails: 300x200px  
Galeria: 1200x900px
Otimização: WebP + JPEG fallback
```

#### Compressão
```
Qualidade: 85%
Formato: WebP (se suportado)
Tamanho máximo: 200KB
Progressive JPEG para imagens grandes
```

### Organização Visual

#### Galeria de Imagens
```
┌─────┬─────┬─────┬─────┐
│  🖼️  │  🖼️  │  🖼️  │  🖼️  │
│  01  │  02  │  03  │  04  │
└─────┴─────┴─────┴─────┘
     [Ver Todas (+8)]
```

#### Visualização Detalhada
- **Zoom** para ver detalhes
- **Navegação** por setas
- **Descrição** de cada foto
- **Download** disponível (opcional)

### Backup e Segurança

#### Armazenamento
- **Supabase Storage** (100GB incluído)
- **CDN global** para velocidade
- **Backup automático** diário
- **Retenção** de 1 ano

#### Controle de Acesso
- **Links seguros** com expiração
- **Watermark** para proteção
- **Logs de acesso** para monitoramento
- **Detecção** dedownloads suspeitos

---

## Status e Ciclo de Vida

### Workflow de Status

```mermaid
graph LR
    A[Disponível] --> B[Em Negociação]
    B --> C[Vendido/Alugado]
    B --> D[Reservado]
    C --> E[Removido]
    D --> C
    B --> A
```

### Descrição de Cada Status

#### 🟢 Disponível
**Características:**
- **Visível** para todos os clientes
- **Ativo** em campanhas de marketing
- **Aceita** visitas e propostas
- **Contato** via todos os canais

**Quando usar:**
- **Imóvel novo** no portfólio
- **Após negociação** concluída sem sucesso
- **Reposicionamento** de preço

#### 🔄 Em Negociação
**Características:**
- **Visível** mas com etiqueta "Em Negociação"
- **Prioridade** para o cliente interessado
- **Bloqueio** temporário para outros
- **Prazo** de 7 dias para finalizar

**Quando usar:**
- **Cliente fez proposta**
- **Visita agendada** para fechamento
- **Documentação** sendo preparada

**Alertas automáticos:**
- **3 dias**: Notificação para atualizar status
- **7 dias**: Retorna para "Disponível" automaticamente

#### 💰 Vendido/Alugado
**Características:**
- **Removido** da listagem ativa
- **Histórico** preservado
- **Não aparece** em buscas
- **Arquivado** para relatórios

**Quando usar:**
- **Contrato assinado**
- **Chaves entregues**
- **Pagamento** confirmado

**Ações Pós-Venda:**
- **Enviar pesquisa** de satisfação
- **Programar** follow-up para indicações
- **Arquivar** documentação

#### 🔒 Reservado
**Características:**
- **Visível** apenas para staff
- **Bloqueado** para novos clientes
- **Prazo** de 15 dias
- **Status** intermediário

**Quando usar:**
- **Sinal de entrada** recebido
- **Análise** de crédito em andamento
- **Documentação** sendo preparada

#### 🗑️ Removido
**Características:**
- **Oculto** completamente
- **Mantido** para histórico
- **Pode ser** reativado
- **Não aparece** em relatórios

**Quando usar:**
- **Imóvel withdrawn** pelo proprietário
- **Problemas** técnicos/legais
- **Repurpose** do imóvel

### Transições Automáticas

#### Por Tempo
```
Disponível → Em Negociação
Quando: Proposta recebida
Automático: Não

Em Negociação → Disponível  
Quando: 7 dias sem progresso
Automático: Sim (opcional)

Reservado → Disponível
Quando: 15 dias sem progressão
Automático: Sim (opcional)
```

#### Por Ação
```
Qualquer Status → Vendido
Quando: Contrato finalizado
Automático: Não (manual)

Qualquer Status → Removido
Quando: Solicitação do proprietário
Automático: Não (manual)
```

---

## Busca e Filtros

### Busca Textual

#### Campos Indexados
- **Título do imóvel**
- **Descrição**
- **Endereço**
- **Bairro**
- **Cidade**
- **Características**

#### Operadores de Busca
```
Busca simples: "apartamento 3 quartos"
Busca exata: "Apartamento Centro - Torre A"
Busca por preço: "r$ 400000"
Busca por código: "#12345"

Operadores lógicos:
• AND: "casa AND piscina"
• OR: "apartment OR kitnet"  
• NOT: "casa NOT comercial"
```

#### Sugestões Automáticas
- **Histórico** de buscas
- **Sugestões** baseadas no que digita
- **Filtros rápidos** por tipo
- **Buscas populares** da equipe

### Filtros Avançados

#### Por Tipo
```
🏢 Residencial
├── 🏠 Casa
├── 🏢 Apartamento  
├── 🏞️ Sobrado
└── 🏘️ Kitnet

🏪 Comercial
├── 🏬 Loja
├── 🏢 Sala
├── 🏭 Galpão
└── 📦 Depósito

🌍 Terrenos
└── 🏞️ Terreno
```

#### Por Status
- **Todos**: Qualquer status
- **Ativos**: Disponível + Em Negociação
- **Vendidos**: Vendido + Alugado
- **Arquivados**: Removido

#### Por Preço
```
Venda (R$):
├── Até R$ 300.000
├── R$ 300.000 - R$ 500.000
├── R$ 500.000 - R$ 1.000.000
├── R$ 1.000.000 - R$ 2.000.000
└── Acima de R$ 2.000.000

Aluguel (R$/mês):
├── Até R$ 1.000
├── R$ 1.000 - R$ 3.000
├── R$ 3.000 - R$ 5.000
├── R$ 5.000 - R$ 10.000
└── Acima de R$ 10.000
```

#### Por Localização
```
Cidade:
├── São Paulo
├── Rio de Janeiro
├── Belo Horizonte
└── [Adicionar]

Bairro:
├── Centro
├── Vila Madalena
├── Copacabana
└── [Adicionar]

Raio (km):
├── Até 5 km
├── 5-10 km
├── 10-20 km
└── Personalizado
```

#### Por Características
```
🏠 Quartos:
├── 1 quarto
├── 2 quartos
├── 3 quartos
└── 4+ quartos

🚿 Banheiros:
├── 1 banheiro
├── 2 banheiros
└── 3+ banheiros

🚗 Vagas:
├── Sem vaga
├── 1 vaga
└── 2+ vagas

🏞️ Área:
├── Até 50m²
├── 50-100m²
├── 100-200m²
└── 200+m²
```

#### Por Responsável
- **Todos**: Todos os corretores
- **Meus**: Apenas os meus imóveis
- **Por corretor**: Filtrar por nome
- **Sem responsável**: Imóveis órfãos

### Filtros Salvos

#### Como Salvar
1. **Configure** os filtros desejados
2. **Clique** em "Salvar Filtro"
3. **Dê um nome** ao filtro
4. **Defina** como padrão (opcional)

#### Filtros Prédeterminados
```
💰 Imóveis Premium
Preço: > R$ 1.000.000
Status: Disponível
Características: Piscina, Churrasqueira

🏠 Mais Vendidos
Status: Vendido
Período: Últimos 6 meses
Ordenar: Por número de vendas

⏰ Urgentes
Status: Disponível há > 90 dias
Preço: Reduzido recentemente
```

---

## Atribuição e Responsáveis

### Sistema de Atribuição

#### Tipos de Responsabilidade

##### 🏠 Proprietário
```
Nome: Maria Silva
Email: maria@email.com
Telefone: (11) 99999-8888
Comissão: 6%
Documentação: Completa

Função:
• Confirmação de preço
• Autorização para visitas
• Decisão sobre propostas
• Assinatura de contratos
```

##### 👨‍💼 Corretor Responsável
```
Nome: João Silva
Email: joao@imobiliaria.com
Telefone: (11) 99999-7777
Especialidade: Residencial
Meta mensal: R$ 2.000.000

Função:
• Captação de leads
• Visitas e apresentações
• Negociação
• Follow-up
```

##### ⚙️ Criado por
```
Usuário: Ana Santos (sistema)
Data: 15/01/2025
Origem: Importação via portal

Função:
• Controle de auditoria
• Rastreabilidade
• Responsabilidade legal
```

#### Regras de Atribuição

##### Automática por Tipo
```
Apartamento → Corretor Especialista em Residencial
Loja → Corretor Especialista em Comercial
Terreno → Corretor Especialista em Terrenos
Casa Luxo → Corretor Senior
```

##### Por Valor
```
Até R$ 300.000 → Corretor Júnior
R$ 300.000 - R$ 1.000.000 → Corretor Pleno
Acima de R$ 1.000.000 → Corretor Senior
```

##### Por Zona Geográfica
```
Centro → Corretor João (especialista Centro)
Zona Sul → Corretor Ana (especialista Zona Sul)
Zona Norte → Corretor Pedro (especialista Zona Norte)
```

##### Por Carga de Trabalho
```
Baixa → Qualquer disponível
Média → Distribuição equilibrada
Alta → Apenas senior
```

### Transferência de Imóveis

#### Quando Transferir
- **Mudança** de corretor
- **Licença/médica** do responsável
- **Reorganização** da equipe
- **Solicitação** do proprietário

#### Processo de Transferência
1. **Solicitação** do responsável atual
2. **Aprovação** do gerente
3. **Notificação** ao proprietário
4. **Atualização** no sistema
5. **Handover** documentado

#### Manutenção de Histórico
- **Controle** de auditoria completo
- **Identificação** de quem fez o quê
- **Rastreabilidade** para relatórios
- **Compliance** com regulations

---

## Relatórios e Analytics

### Relatórios de Imóveis

#### Relatório de Performance
```
Período: Janeiro 2025

📊 MÉTRICAS PRINCIPAIS:
• Total de imóveis: 156
• Imóveis vendidos: 12
• Taxa de conversão: 7.7%
• Valor médio de venda: R$ 485.000
• Tempo médio de venda: 45 dias

🏆 TOP PERFORMERS:
• Apartamento Centro: 15 visitas → 3 vendas
• Casa Vila Madalena: 8 visitas → 2 vendas

⚠️ OPORTUNIDADES:
• 23 imóveis há > 90 dias disponíveis
• 8 imóveis sem fotos adequadas
• 5 imóveis com preço acima do mercado
```

#### Relatório por Corretor
```
Corretor: João Silva
Período: Janeiro 2025

📈 PERFORMANCE:
• Imóveis cadastrados: 23
• Imóveis vendidos: 5
• Taxa de conversão: 21.7%
• Valor total vendidas: R$ 2.850.000

🏠 PORTFÓLIO ATUAL:
• Disponíveis: 15
• Em negociação: 3
• Vendidos neste mês: 5

🎯 METAS:
• Meta mensal: R$ 2.000.000 ✅ (142.5%)
• Meta anual: R$ 24.000.000 (11.9%)
```

#### Relatório de Mercado
```
Análise: Bairro Centro, São Paulo
Período: Últimos 6 meses

💰 PREÇOS:
• Preço médio: R$ 450.000
• Preço mediano: R$ 420.000
• Maior preço: R$ 850.000
• Menor preço: R$ 280.000

📊 VOLUME:
• Anúncios ativos: 156
• Vendidos: 23
• Taxa de rotatividade: 14.7%
• Tempo médio no mercado: 52 dias

🏢 TIPOS MAIS PROCURADOS:
• Apartamento 3q: 45%
• Apartamento 2q: 30%
• Kitnet: 15%
• Casa: 10%
```

### Analytics Avançados

#### Dashboard de Imóveis

##### KPIs Principais
- **Total cadastrado**: Volume do portfólio
- **Disponíveis**: Imóveis ativos
- **Vendidos no mês**: Performance mensal
- **Taxa de conversão**: Eficiência
- **Valor médio**: Preço de mercado

##### Gráficos
- **Evolução**: Imóveis cadastrados vs vendidos
- **Mix**: Distribuição por tipo
- **Valor**: Preço médio por tipo
- **Tempo**: Dias no mercado
- **Origem**: Como foram captados

##### Filtros Interativos
- **Período**: 30, 60, 90 dias
- **Corretor**: Performance individual
- **Tipo**: Por categoria
- **Status**: Lifecycle completo

#### Métricas de Marketing

##### Performance por Canal
```
Website:
• Visualizações: 1.234
• Leads gerados: 23
• Conversão: 1.9%
• Custo por lead: R$ 15

Portal ZAP:
• Visualizações: 856
• Leads gerados: 34
• Conversão: 4.0%
• Custo por lead: R$ 25

Instagram:
• Alcance: 5.600
• Leads gerados: 12
• Conversão: 0.2%
• Custo por lead: R$ 8
```

##### ROI por Tipo de Imóvel
```
Apartamento Centro:
• Investimento: R$ 500
• Vendas: 3 unidades
• Receita: R$ 1.350.000
• ROI: 270.000%

Casa Vila Madalena:
• Investimento: R$ 800
• Vendas: 2 unidades  
• Receita: R$ 2.200.000
• ROI: 275.000%
```

---

## Integrações com Portais

### Portais Suportados

#### ZAP Imóveis
```
API: Integrada
Status: ✅ Ativo
Frequência: A cada 30 minutos
Campos mapeados:
• Título e descrição
• Fotos (até 20)
• Preço e características
• Localização
• Status (disponível/vendido)
```

#### Viva Real
```
API: Integrada
Status: ✅ Ativo  
Frequência: A cada 30 minutos
Campos mapeados:
• Título e descrição
• Fotos (até 15)
• Preço e características
• Localização
• Contato do corretor
```

#### OLX Imóveis
```
API: Em desenvolvimento
Status: ⏳ Planejado
Previsão: Fevereiro 2025
```

### Sincronização Automática

#### Processo Automático
```
1. Platform → Portal
   • Novo imóvel cadastrado
   • Atualização de preço
   • Mudança de status
   • Nova foto adicionada

2. Portal → Platform
   • Visualizações
   • Contatos recebidos
   • Chats iniciados
   • Leads capturados
```

#### Configuração por Portal
```
ZAP Imóveis:
✅ Sincronização automática
⏰ Frequência: 30 min
📝 Formato: XML específico
🔄 Bidirecional: Sim

Viva Real:
✅ Sincronização automática
⏰ Frequência: 1 hora
📝 Formato: API REST
🔄 Bidirecional: Sim

OLX:
⏳ Em desenvolvimento
⏰ Frequência: TBD
📝 Formato: TBD
🔄 Bidirecional: TBD
```

### Gestão de Leads de Portal

#### Captura Automática
```
Origem: Portal ZAP
Leads:
• Nome: João Silva
• Email: joao@email.com
• Telefone: (11) 99999-9999
• Imóvel: Apartamento Centro
• Mensagem: "Interessado no imóvel"

Status: Novo Lead
Score: 75
Atribuição: Corretor responsável
```

#### Qualificação Automática
- **Email válido**: Score +10
- **Telefone completo**: Score +10
- **Mensagem detalhada**: Score +15
- **Urgência expressa**: Score +20

---

## Boas Práticas

### Cadastro de Imóveis

#### Informações Essenciais
```
✅ Título descritivo
✅ Descrição completa (mín. 100 palavras)
✅ Preço correto e competitivo
✅ Endereço completo com CEP
✅ Todas as características preenchidas
✅ Fotos profissionais (mín. 5)
✅ Status correto
✅ Responsável atribuído
```

#### Checklist de Qualidade
```
📸 FOTOS:
□ Fachada externa
□ Sala principal  
□ Cozinha
□ Quartos principais
□ Banheiros
□ Áreas de serviço
□ Vagas de garagem
□ Diferenciais (vista, varanda, etc.)

📝 INFORMAÇÕES:
□ Título claro e atrativo
□ Descrição convincente
□ Preço dentro do mercado
□ Localização precisa
□ Características completas
□ Status atualizado
```

### Gestão de Preços

#### Pesquisa de Mercado
```
Fontes de pesquisa:
• Portais imobiliários
• sites de comparação
• Análise de anúncios similares
• Consulta com corretores da região
• Dados históricos da imobiliária

Frequência de revisão:
• Mensal para imóveis > 90 dias
• Semanal para imóveis novos
• Quinzenal em mercados voláteis
• Ajustes baseados em feedback
```

#### Estratégias de Precificação
```
PREÇO INICIAL:
• 5-10% acima do mercado (máximo)
• Meta realista baseada em dados
• Flexibilidade para negociação

AJUSTES:
• Redução de 5% após 30 dias
• Redução de 10% após 60 dias
• Estratégias especiais para新年
• Promoções sazonais
```

### Relacionamento com Proprietários

#### Comunicação Regular
```
Cadastro inicial:
• Confirmar informações
• Explicar processo de vendas
• Definir estratégia de preço
• Agendar revisões periódicas

Updates mensais:
• Performance do imóvel
• Mercado da região
• Feedback de visitas
• Ajustes recomendados

Pós-venda:
• Feedback sobre o processo
• Pesquisa de satisfação
• Indicações de amigos
• Relacionamento para futuros negócios
```

### Otimização Contínua

#### Análise de Performance
```
KPIs a monitorar:
• Tempo médio no mercado
• Taxa de conversão por tipo
• Preço pedido vs preço fechado
• Número de visitas por imóvel
• Leads gerados por origem

Ajustes baseados em dados:
• Preços pouco competitivos
• Fotos que não convertem
• Descrições que não geram leads
• Tipos de imóveis menos procurados
```

#### Melhoria de Processo
```
SEMANALMENTE:
• Revisar imóveis com >7 dias sem interesse
• Atualizar preços obsoletos
• Adicionar novas fotos se necessário
• Verificar qualidade dos leads

MENSUALMENTE:
• Análise completa de performance
• Ajustes estratégicos de preços
• Treinamento da equipe
• Atualização de materiais
```

---

## 📞 Suporte e Ajuda

### Problemas Comuns

#### Cadastro
**❌ "Erro ao salvar imóvel"**
- ✅ Verifique conexão com internet
- ✅ Confirme todos os campos obrigatórios
- ✅ Teste com campos mínimos

**❌ "Fotos não carregam"**
- ✅ Verifique tamanho (máx. 10MB)
- ✅ Confirme formato (JPG, PNG)
- ✅ Tenteuploadar individualmente

#### Visualização
**❌ "Imóvel não aparece na listagem"**
- ✅ Verifique status (pode estar removido)
- ✅ Confirme filtros ativos
- ✅ Limpe cache do navegador

**❌ "Dados não atualizam"**
- ✅ Force refresh (Ctrl+F5)
- ✅ Verifique última atualização
- ✅ Aguarde 30s para sincronização

#### Integração
**❌ "Não sincroniza com portais"**
- ✅ Verifique configuração da API
- ✅ Confirme credenciais válidas
- ✅ Teste conexão manualmente

### Contato Técnico
- 📧 **Email**: tech@plataforma-imobiliaria.com
- 💬 **Chat**: Canto inferior direito
- 📱 **WhatsApp**: (11) 99999-9999
- 🕒 **Horário**: 8h às 18h (seg-sex)

### Treinamentos Disponíveis
- 🎥 **Webinar**: "Gestão Eficaz de Imóveis" (quinzenal)
- 📚 **Curso online**: Platform Mastery (autoguiado)
- 👥 **Treinamento in-company**: Para equipes (sob demanda)

---

*A gestão eficiente de imóveis é a base para o sucesso da sua operação. **Use estas práticas** para maximizar sua performance e resultados!* 🏠📈✨