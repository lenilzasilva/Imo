# Guia de Instalação e Configuração Inicial 🚀

## Índice
1. [Requisitos do Sistema](#requisitos-do-sistema)
2. [Instalação da Plataforma](#instalação-da-plataforma)
3. [Configuração Inicial](#configuração-inicial)
4. [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
5. [Configuração de Integrações](#configuração-de-integrações)
6. [Configuração de Usuários](#configuração-de-usuários)
7. [Testes de Funcionalidade](#testes-de-funcionalidade)
8. [Configurações de Produção](#configurações-de-produção)
9. [Backup e Segurança](#backup-e-segurança)

---

## Requisitos do Sistema

### Especificações Mínimas

#### Servidor de Aplicação
- **Sistema Operacional**: Linux Ubuntu 20.04+ / CentOS 8+ / Windows Server 2019+
- **Memória RAM**: 4GB mínimo, 8GB recomendado
- **CPU**: 2 cores mínimo, 4 cores recomendado
- **Armazenamento**: 50GB SSD mínimo
- **Largura de Banda**: 100 Mbps mínimo

#### Banco de Dados
- **PostgreSQL**: Versão 13+ (usando Supabase)
- **Conexões simultâneas**: 50+ suportadas
- **Backup automático**: Configurado

#### Ferramentas Necessárias
- **Node.js**: Versão 18+
- **npm/pnpm**: Gerenciador de pacotes
- **Git**: Controle de versão
- **Nginx**: Servidor web (opcional)
- **SSL Certificate**: Para HTTPS (produção)

### Especificações Recomendadas

#### Ambiente de Produção
- **Memória RAM**: 16GB
- **CPU**: 8 cores
- **Armazenamento**: 200GB SSD
- **CDN**: CloudFlare ou AWS CloudFront
- **Load Balancer**: Para alta disponibilidade

---

## Instalação da Plataforma

### Método 1: Instalação Rápida (Recomendado)

#### 1. Clone o Repositório
```bash
git clone https://github.com/sua-empresa/imobiliaria-platform.git
cd imobiliaria-platform
```

#### 2. Instale as Dependências
```bash
# Usando pnpm (recomendado)
npm install -g pnpm
pnpm install

# Ou usando npm
npm install
```

#### 3. Configure as Variáveis de Ambiente
```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite as configurações
nano .env
```

**Conteúdo do .env:**
```env
# Database
DATABASE_URL=postgresql://usuario:senha@localhost:5432/imobiliaria_db

# Supabase
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua_chave_anonima
SUPABASE_SERVICE_ROLE_KEY=sua_chave_service_role

# Auth
JWT_SECRET=seu_jwt_secret_muito_seguro
NEXTAUTH_SECRET=seu_nextauth_secret

# APIs Externas
MANYCHAT_API_KEY=sua_api_key_manychat
LISTMONK_API_KEY=sua_api_key_listmonk
ESPOCRM_URL=https://seu-crm.exemplo.com
ESPOCRM_API_KEY=sua_api_key

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASS=sua_senha_app

# Storage
UPLOAD_MAX_SIZE=10485760
STORAGE_PROVIDER=supabase
```

#### 4. Execute o Build
```bash
# Desenvolvimento
pnpm dev

# Produção
pnpm build
pnpm start
```

### Método 2: Instalação com Docker

#### 1. Usando Docker Compose (Mais Fácil)
```bash
# Clone o repositório
git clone https://github.com/sua-empresa/imobiliaria-platform.git
cd imobiliaria-platform

# Configure as variáveis
cp .env.example .env
# Edite o .env com suas configurações

# Inicie todos os serviços
docker-compose up -d
```

#### 2. Serviços Inclusos
- **Frontend**: React application
- **Backend**: Node.js API
- **Database**: PostgreSQL
- **Redis**: Cache e sessões
- **Nginx**: Reverse proxy

#### 3. Verificar Instalação
```bash
# Status dos containers
docker-compose ps

# Logs da aplicação
docker-compose logs -f frontend

# Acessar container
docker-compose exec frontend bash
```

---

## Configuração Inicial

### 1. Configuração da Base de Dados

#### Conectar ao Supabase
1. **Acesse**: https://supabase.com/dashboard
2. **Crie um novo projeto**
3. **Anote as credenciais**:
   - Project URL
   - API Keys (anon e service_role)
4. **Configure no arquivo .env**

#### Executar Migrações
```bash
# Via CLI do Supabase (se instalado)
supabase db reset

# Ou via script
npm run migrate
```

#### Verificar Estrutura das Tabelas
```sql
-- Execute no SQL Editor do Supabase
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

**Tabelas esperadas:**
- `profiles`
- `properties`
- `property_images`
- `leads`
- `lead_activities`
- `campaigns`
- `integrations`
- `activity_logs`

### 2. Configuração de Autenticação

#### Configurar Supabase Auth
1. **Dashboard → Authentication → Settings**
2. **Configure**:
   - Site URL: https://sua-imobiliaria.com
   - Redirect URLs: https://sua-imobiliaria.com/***
   - Email confirmation: Ativado (opcional)
   - Password recovery: Ativado

#### Configurar RLS (Row Level Security)
```sql
-- Ativar RLS em todas as tabelas
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Políticas básicas já implementadas
-- Revisar em: supabase/migrations/
```

### 3. Configuração de Storage

#### Bucket de Imagens
```sql
-- Criar bucket via SQL
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true);

-- Política para acesso público
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'property-images');
```

#### Configurar Processamento de Imagens
1. **Edge Function já configurada**: `image-upload-watermark`
2. **URL da função**: https://seu-projeto.supabase.co/functions/v1/image-upload-watermark
3. **Configuração automática** na plataforma

---

## Configuração de Integrações

### 1. WhatsApp Business API

#### Via ManyChat (Recomendado)

**Passo a passo:**

1. **Criar conta ManyChat**
   - Acesse: https://manychat.com
   - Cadastre-se com seu número WhatsApp
   - Configure o WhatsApp Business

2. **Obter API Key**
   - Settings → API
   - Generate New API Key
   - Copie a chave

3. **Configurar no sistema**
   ```env
   MANYCHAT_API_KEY=mc_api_key_aqui
   MANYCHAT_WEBHOOK_URL=https://sua-imobiliaria.com/webhooks/manychat
   ```

4. **Testar integração**
   ```bash
   curl -X POST https://sua-imobiliaria.com/api/integrations/manychat/test
   ```

#### Via Blip (Para volumes maiores)

1. **Contratar Blip**
2. **Configurar credenciais**
3. **Mapear campos** no sistema
4. **Testar fluxo** completo

### 2. Email Marketing (Listmonk)

#### Instalação Listmonk (self-hosted)
```bash
# Via Docker
docker run --name listmonk -d \
  -p 9000:9000 \
  -v listmonk:/listmonk \
  -v /path/to/listmonk-data:/listmonk/data \
  listmonk/listmonk:latest

# Configuração inicial
# Acesse: http://localhost:9000/setup
```

#### Configurar Integração
```env
LISTMONK_BASE_URL=https://seu-listmonk.com
LISTMONK_API_KEY=listmonk_api_key_aqui
```

#### Templates Recomendados
- Newsletter semanal
- Novos imóveis
- Leads qualificados
- Follow-up automático

### 3. CRM (EspoCRM)

#### Instalar EspoCRM
```bash
# Via Docker
docker run --name espocrm -d \
  -p 8080:80 \
  -v espocrm_data:/var/www/html \
  --link mysql:mysql \
  espocrm/espocrm:latest
```

#### Configurar Conexão
```env
ESPOCRM_URL=https://seu-crm.com
ESPOCRM_CLIENT_ID=client_id
ESPOCRM_CLIENT_SECRET=client_secret
ESPOCRM_USERNAME=admin
ESPOCRM_PASSWORD=senha
```

#### Campos Mapeados
- **Contatos**: Nome, email, telefone
- **Leads**: Status, score, origem
- **Oportunidades**: Valor, estágio, responsável

---

## Configuração de Usuários

### 1. Criar Usuário Administrador

#### Via Interface
1. **Acesse**: https://sua-imobiliaria.com/admin
2. **Clique**: "Novo Usuário"
3. **Preencha**:
   - Nome completo
   - Email
   - Senha
   - Role: "admin"

#### Via SQL (Se necessário)
```sql
-- Inserir perfil diretamente
INSERT INTO profiles (
  id, email, full_name, role, created_at
) VALUES (
  gen_random_uuid(),
  'admin@imobiliaria.com',
  'Administrador',
  'admin',
  NOW()
);
```

### 2. Definir Roles e Permissões

#### Roles Disponíveis
- **Admin**: Acesso total
- **Gerente**: Gestão de equipe e relatórios
- **Marketing**: Campanhas e conteúdo
- **Corretor**: Leads e imóveis próprios

#### Permissões por Role
```javascript
// Exemplo de configuração
const permissions = {
  admin: ['*'],
  gerente: [
    'view_dashboard',
    'manage_leads',
    'manage_properties',
    'view_reports'
  ],
  marketing: [
    'create_campaigns',
    'manage_content',
    'view_analytics'
  ],
  corretor: [
    'view_leads',
    'update_leads',
    'view_properties'
  ]
};
```

### 3. Configurar Notificações

#### Por Usuário
1. **Profile → Notifications**
2. **Configure**:
   - Email: Ativado/Desativado
   - Push: Ativado/Desativado
   - WhatsApp: Ativado/Desativado
   - SLA: Tempo máximo de resposta

#### Por Tipo de Evento
- ✅ Novo lead
- ✅ Lead atualizado
- ✅ Visita agendada
- ✅ Campanha iniciada
- ✅ Meta atingida
- ✅ Sistema atualizado

---

## Testes de Funcionalidade

### 1. Teste de Autenticação

#### Teste de Login
```javascript
// Via curl
curl -X POST https://sua-imobiliaria.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@imobiliaria.com",
    "password": "sua_senha"
  }'
```

#### Teste de Registro
```javascript
curl -X POST https://sua-imobiliaria.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "novo@imobiliaria.com",
    "password": "senha123",
    "full_name": "Novo Usuário"
  }'
```

### 2. Teste de Imóveis

#### Criar Imóvel
```javascript
curl -X POST https://sua-imobiliaria.com/api/properties \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Apartamento Teste",
    "property_type": "apartamento",
    "transaction_type": "venda",
    "price": 500000,
    "address": "Rua Teste, 123",
    "city": "São Paulo",
    "state": "SP"
  }'
```

### 3. Teste de Leads

#### Captura via Webhook
```javascript
curl -X POST https://seu-projeto.supabase.co/functions/v1/webhook-lead-capture \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@teste.com",
    "phone": "11999999999",
    "source": "whatsapp",
    "message": "Interessado em apartamento"
  }'
```

### 4. Teste de Integrações

#### ManyChat
```javascript
curl -X POST https://sua-imobiliaria.com/api/integrations/manychat/test
```

#### Listmonk
```javascript
curl -X POST https://sua-imobiliaria.com/api/integrations/listmonk/test
```

---

## Configurações de Produção

### 1. SSL/HTTPS

#### Via Let's Encrypt
```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx

# Gerar certificado
sudo certbot --nginx -d sua-imobiliaria.com

# Renovar automaticamente
sudo crontab -e
# Adicionar: 0 12 * * * /usr/bin/certbot renew --quiet
```

#### Via CloudFlare
1. **Configure DNS** na CloudFlare
2. **Enable SSL**: Full (strict)
3. **Always Use HTTPS**: ON
4. **HSTS**: ON

### 2. Otimizações de Performance

#### Nginx Config
```nginx
server {
    listen 443 ssl http2;
    server_name sua-imobiliaria.com;
    
    # SSL config
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # Gzip
    gzip on;
    gzip_types text/plain application/json application/javascript text/css;
    
    # Cache estático
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Proxy para aplicação
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### PostgreSQL Tuning
```sql
-- Configurações recomendadas
-- no postgresql.conf
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 4MB
maintenance_work_mem = 64MB
```

### 3. Monitoramento

#### Health Check
```bash
# Adicionar ao crontab
*/5 * * * * curl -f https://sua-imobiliaria.com/health || echo "Site down" | mail -s "Site Down" admin@imobiliaria.com
```

#### Logs
```bash
# Monitorar logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

#### Uptime Monitoring
- **UptimeRobot**: Monitoramento gratuito
- **Pingdom**: Monitoramento profissional
- **StatusCake**: Alternativa gratuita

---

## Backup e Segurança

### 1. Backup Automático

#### Database Backup
```bash
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backup/postgres"

# Criar diretório
mkdir -p $BACKUP_DIR

# Fazer backup
pg_dump $DATABASE_URL > $BACKUP_DIR/backup_$DATE.sql

# Manter apenas últimos 7 backups
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete

# Upload para cloud (opcional)
aws s3 cp $BACKUP_DIR/backup_$DATE.sql s3://seu-bucket/backups/
```

#### Adicionar ao Cron
```bash
# Backup diário às 2h
0 2 * * * /path/to/backup.sh
```

### 2. Segurança

#### Firewall
```bash
# UFW (Ubuntu)
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable

# Ver status
sudo ufw status
```

#### Fail2Ban
```bash
# Instalar
sudo apt install fail2ban

# Configurar proteção SSH
sudo nano /etc/fail2ban/jail.local
```

#### Atualizações Automáticas
```bash
# Instalar
sudo apt install unattended-upgrades

# Configurar
sudo dpkg-reconfigure -plow unattended-upgrades
```

### 3. Recuperação de Desastres

#### Plano de Recuperação
1. **Backup verificado** semanalmente
2. **Documentação** de reinstalação
3. **Scripts** de restore automatizados
4. **Teste de recuperação** mensal

#### Restore do Database
```bash
# Parar aplicação
sudo systemctl stop imobiliaria-platform

# Fazer restore
psql $DATABASE_URL < backup_latest.sql

# Verificar integridade
psql $DATABASE_URL -c "SELECT COUNT(*) FROM properties;"

# Iniciar aplicação
sudo systemctl start imobiliaria-platform
```

---

## Suporte

### Documentação Adicional
- 📚 **Wiki**: Documentação completa
- 🎥 **Tutoriais**: Vídeos explicativos
- 💬 **Chat Suporte**: Horário comercial

### Contato Técnico
- 📧 **Email**: tech@plataforma-imobiliaria.com
- 📱 **WhatsApp**: (11) 99999-9999
- 🌐 **Status Page**: https://status.plataforma-imobiliaria.com

### Comunidade
- 👥 **Telegram**: @plataforma_imobiliaria
- 💬 **Discord**: Servidor da comunidade
- 🐙 **GitHub**: Issues e feature requests

---

*Última atualização: Janeiro 2025 | Versão 2.0*