/**
 * Rotas da API EspoCRM
 * Endpoints para operações com contatos, leads e oportunidades
 */

const express = require('express');
const router = express.Router();

// ===== CONTATOS =====

/**
 * Criar novo contato
 * POST /api/espocrm/contacts
 */
router.post('/contacts', async (req, res, next) => {
  try {
    const contactData = req.body;
    const contact = await req.connector.createContact(contactData);
    
    res.status(201).json({
      success: true,
      data: contact,
      message: 'Contato criado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Buscar contato por email
 * GET /api/espocrm/contacts/:email
 */
router.get('/contacts/email/:email', async (req, res, next) => {
  try {
    const { email } = req.params;
    const contact = await req.connector.findContactByEmail(email);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contato não encontrado'
      });
    }

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Atualizar contato
 * PUT /api/espocrm/contacts/:id
 */
router.put('/contacts/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const contact = await req.connector.updateContact(id, updateData);
    
    res.json({
      success: true,
      data: contact,
      message: 'Contato atualizado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

// ===== LEADS =====

/**
 * Criar novo lead
 * POST /api/espocrm/leads
 */
router.post('/leads', async (req, res, next) => {
  try {
    const leadData = req.body;
    const lead = await req.connector.createLead(leadData);
    
    res.status(201).json({
      success: true,
      data: lead,
      message: 'Lead criado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Converter lead em oportunidade
 * POST /api/espocrm/leads/:id/convert
 */
router.post('/leads/:id/convert', async (req, res, next) => {
  try {
    const { id } = req.params;
    const opportunityData = req.body;
    const opportunity = await req.connector.convertLeadToOpportunity(id, opportunityData);
    
    res.json({
      success: true,
      data: opportunity,
      message: 'Lead convertido em oportunidade com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

// ===== OPORTUNIDADES =====

/**
 * Criar nova oportunidade
 * POST /api/espocrm/opportunities
 */
router.post('/opportunities', async (req, res, next) => {
  try {
    const opportunityData = req.body;
    const opportunity = await req.connector.createOpportunity(opportunityData);
    
    res.status(201).json({
      success: true,
      data: opportunity,
      message: 'Oportunidade criada com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Atualizar estágio da oportunidade
 * PUT /api/espocrm/opportunities/:id/stage
 */
router.put('/opportunities/:id/stage', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { stage, amount } = req.body;
    
    const opportunity = await req.connector.updateOpportunityStage(id, stage, amount);
    
    res.json({
      success: true,
      data: opportunity,
      message: 'Estágio da oportunidade atualizado com sucesso'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Obter pipeline de oportunidades
 * GET /api/espocrm/pipeline
 */
router.get('/pipeline', async (req, res, next) => {
  try {
    const { stage, dateFrom, dateTo } = req.query;
    const filters = {};
    
    if (stage) filters.stage = stage;
    if (dateFrom) filters.dateFrom = dateFrom;
    if (dateTo) filters.dateTo = dateTo;
    
    const pipeline = await req.connector.getOpportunityPipeline(filters);
    
    res.json({
      success: true,
      data: pipeline,
      count: pipeline.length
    });
  } catch (error) {
    next(error);
  }
});

// ===== RELATÓRIOS =====

/**
 * Obter estatísticas de vendas
 * GET /api/espocrm/statistics
 */
router.get('/statistics', async (req, res, next) => {
  try {
    const { period = 'month' } = req.query;
    const statistics = await req.connector.getSalesStatistics(period);
    
    res.json({
      success: true,
      data: statistics
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Obter dados do dashboard
 * GET /api/espocrm/dashboard
 */
router.get('/dashboard', async (req, res, next) => {
  try {
    const [pipeline, statistics] = await Promise.all([
      req.connector.getOpportunityPipeline(),
      req.connector.getSalesStatistics('month')
    ]);
    
    // Calcular métricas do dashboard
    const dashboard = {
      pipeline,
      statistics,
      metrics: {
        totalOpportunities: pipeline.length,
        totalValue: pipeline.reduce((sum, opp) => sum + (opp.amount || 0), 0),
        averageValue: pipeline.length > 0 
          ? pipeline.reduce((sum, opp) => sum + (opp.amount || 0), 0) / pipeline.length 
          : 0,
        stages: this.calculateStageMetrics(pipeline)
      }
    };
    
    res.json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Calcular métricas por estágio
 * @param {Array} pipeline - Lista de oportunidades
 * @returns {Object} Métricas por estágio
 */
function calculateStageMetrics(pipeline) {
  const stages = {};
  
  pipeline.forEach(opportunity => {
    const stage = opportunity.stage || 'Unknown';
    if (!stages[stage]) {
      stages[stage] = {
        count: 0,
        totalValue: 0,
        opportunities: []
      };
    }
    
    stages[stage].count++;
    stages[stage].totalValue += opportunity.amount || 0;
    stages[stage].opportunities.push(opportunity);
  });
  
  return stages;
}

// ===== SINCRONIZAÇÃO =====

/**
 * Sincronizar dados do website com EspoCRM
 * POST /api/espocrm/sync
 */
router.post('/sync', async (req, res, next) => {
  try {
    const { data } = req.body;
    
    if (!Array.isArray(data)) {
      return res.status(400).json({
        success: false,
        message: 'Dados devem ser um array'
      });
    }
    
    const results = await req.connector.syncFromWebsite(data);
    
    res.json({
      success: true,
      data: results,
      message: 'Sincronização concluída'
    });
  } catch (error) {
    next(error);
  }
});

// ===== TESTES =====

/**
 * Testar conexão com EspoCRM
 * GET /api/espocrm/test
 */
router.get('/test', async (req, res, next) => {
  try {
    const testResult = await req.connector.testConnection();
    
    res.json({
      success: testResult.success,
      message: testResult.message,
      timestamp: testResult.timestamp
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Verificar status do conector
 * GET /api/espocrm/status
 */
router.get('/status', (req, res) => {
  res.json({
    success: true,
    data: req.connector.getStatus()
  });
});

module.exports = (connector) => {
  // Adicionar conector às requisições
  router.use((req, res, next) => {
    req.connector = connector;
    next();
  });
  
  return router;
};