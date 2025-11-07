/**
 * Servidor Principal das Integrações
 * Gerencia todas as APIs, webhooks e rotas administrativas
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

// Importar configurações e conectores
const { config } = require('./shared/config');
const { logger, createExpressLogger } = require('./shared/logger');
const EspoCRMConnector = require('./espo-crm/connector');
const ManyChatConnector = require('./manychat/connector');
const ListmonkConnector = require('./listmonk/connector');

class IntegrationsServer {
  constructor() {
    this.app = express();
    this.port = config.general.port;
    
    // Instanciar conectores
    this.connectors = {
      espocrm: new EspoCRMConnector(config.espocrm),
      manychat: new ManyChatConnector(config.manychat),
      listmonk: new ListmonkConnector(config.listmonk)
    };

    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  /**
   * Configurar middleware
   */
  setupMiddleware() {
    // Segurança
    this.app.use(helmet({
      contentSecurityPolicy: false // Desabilitar para APIs
    }));

    // CORS
    this.app.use(cors({
      origin: config.general.corsOrigin,
      credentials: true
    }));

    // Rate limiting
    const limiter = rateLimit({
      windowMs: config.general.rateLimitWindowMs,
      max: config.general.rateLimitMaxRequests,
      message: {
        error: 'Muitas requisições, tente novamente mais tarde.'
      },
      standardHeaders: true,
      legacyHeaders: false
    });
    this.app.use('/api/', limiter);

    // Parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));

    // Logs para todas as rotas
    this.app.use(createExpressLogger('API-Gateway'));
  }

  /**
   * Configurar rotas
   */
  setupRoutes() {
    // Rota de saúde
    this.app.get('/health', (req, res) => {
      res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        services: {
          espocrm: this.connectors.espocrm?.getStatus() || { initialized: false },
          manychat: this.connectors.manychat?.getStatus() || { initialized: false },
          listmonk: this.connectors.listmonk?.getStatus() || { initialized: false }
        }
      });
    });

    // ===== ROTAS ADMINISTRATIVAS =====
    this.app.use('/api/admin', require('./admin/routes'));

    // ===== ROTAS ESPOCRM =====
    this.app.use('/api/espocrm', require('./espo-crm/routes')(this.connectors.espocrm));

    // ===== ROTAS MANYCHAT =====
    this.app.use('/api/manychat', require('./manychat/routes')(this.connectors.manychat));

    // ===== ROTAS LISTMONK =====
    this.app.use('/api/listmonk', require('./listmonk/routes')(this.connectors.listmonk));

    // ===== WEBHOOKS =====
    this.app.use('/webhooks', require('./webhooks/routes')(this.connectors));

    // ===== ROTAS DE SINCRONIZAÇÃO =====
    this.app.use('/api/sync', require('./routes/sync')(this.connectors));
  }

  /**
   * Configurar tratamento de erros
   */
  setupErrorHandling() {
    // Rota para arquivos não encontrados
    this.app.use('*', (req, res) => {
      res.status(404).json({
        error: 'Endpoint não encontrado',
        method: req.method,
        url: req.originalUrl,
        timestamp: new Date().toISOString()
      });
    });

    // Handler global de erros
    this.app.use((error, req, res, next) => {
      logger.error('Erro não tratado', {
        integration: 'API-Gateway',
        error: error.message,
        stack: error.stack,
        url: req.originalUrl,
        method: req.method
      });

      const isDevelopment = process.env.NODE_ENV === 'development';
      
      res.status(error.status || 500).json({
        error: 'Erro interno do servidor',
        message: isDevelopment ? error.message : 'Algo deu errado',
        timestamp: new Date().toISOString(),
        requestId: req.id
      });
    });
  }

  /**
   * Inicializar servidor e conectores
   */
  async start() {
    try {
      logger.info('Iniciando servidor de integrações', {
        port: this.port,
        environment: process.env.NODE_ENV || 'development'
      });

      // Inicializar conectores habilitados
      await this.initializeConnectors();

      // Iniciar servidor
      this.server = this.app.listen(this.port, () => {
        logger.info(`Servidor de integrações iniciado na porta ${this.port}`, {
          port: this.port,
          services: Object.keys(this.connectors).filter(service => 
            this.connectors[service].config.enabled
          )
        });
      });

      // Graceful shutdown
      this.setupGracefulShutdown();

    } catch (error) {
      logger.error('Erro ao iniciar servidor', {
        integration: 'API-Gateway',
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Inicializar conectores habilitados
   */
  async initializeConnectors() {
    const initializations = [];

    for (const [serviceName, connector] of Object.entries(this.connectors)) {
      if (connector.config.enabled) {
        initializations.push(
          connector.initialize()
            .then(() => {
              logger.info(`Conector ${serviceName} inicializado`, {
                integration: serviceName
              });
            })
            .catch((error) => {
              logger.error(`Erro ao inicializar conector ${serviceName}`, {
                integration: serviceName,
                error: error.message
              });
              // Não falhar se um conector específico falhar
            })
        );
      } else {
        logger.info(`Conector ${serviceName} desabilitado`, {
          integration: serviceName
        });
      }
    }

    await Promise.all(initializations);
  }

  /**
   * Configurar graceful shutdown
   */
  setupGracefulShutdown() {
    const gracefulShutdown = (signal) => {
      logger.info(`Recebido ${signal}, iniciando graceful shutdown...`);
      
      if (this.server) {
        this.server.close(() => {
          logger.info('Servidor HTTP fechado');
          
          // Fechar conexões dos conectores se necessário
          process.exit(0);
        });

        // Forçar shutdown após 30 segundos
        setTimeout(() => {
          logger.error('Forçando shutdown...');
          process.exit(1);
        }, 30000);
      }
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection', {
        integration: 'API-Gateway',
        reason: reason.toString(),
        promise: promise.toString()
      });
    });

    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception', {
        integration: 'API-Gateway',
        error: error.message,
        stack: error.stack
      });
      gracefulShutdown('UNCAUGHT_EXCEPTION');
    });
  }

  /**
   * Obter instância do app Express
   */
  getApp() {
    return this.app;
  }
}

// Iniciar servidor se executado diretamente
if (require.main === module) {
  const server = new IntegrationsServer();
  server.start().catch((error) => {
    logger.error('Falha ao iniciar servidor', {
      integration: 'API-Gateway',
      error: error.message
    });
    process.exit(1);
  });
}

module.exports = IntegrationsServer;