# Troubleshooting e FAQ 🔧

## Índice
1. [Problemas de Acesso e Login](#problemas-de-acesso-e-login)
2. [Dashboard e Interface](#dashboard-e-interface)
3. [Gestão de Imóveis](#gestão-de-imóveis)
4. [Gestão de Leads](#gestão-de-leads)
5. [Sistema de Upload](#sistema-de-upload)
6. [Integrações Externas](#integrações-externas)
7. [Performance e Velocidade](#performance-e-velocidade)
8. [Notificações](#notificações)
9. [Relatórios e Analytics](#relatórios-e-analytics)
10. [Backup e Sincronização](#backup-e-sincronização)
11. [Perguntas Frequentes (FAQ)](#perguntas-frequentes-faq)
12. [Como Obter Suporte](#como-obter-suporte)

---

## Problemas de Acesso e Login

### ❌ **Erro: "Email não confirmado"**

#### Causa
- Conta criada mas email não foi confirmado
- Link de confirmação expirado
- Email foi para spam/lixeira

#### Soluções
```
1. VERIFICAR EMAIL:
   • Procure email de boas-vindas
   • Subject: "Confirme seu email"
   • Verificar spam/lixeira

2. REENVIAR CONFIRMAÇÃO:
   • Login → "Reenviar confirmação"
   • Aguardar 2-5 minutos
   • Confirmar link recebido

3. VERIFICAR CONFIGURAÇÕES:
   • Desabilitar bloqueador pop-up
   • Verificar firewall empresarial
   • Testar conexão estável

4. SOLUÇÃO ALTERNATIVA:
   • Fale com administrador
   • Confirmação manual possível
   • Suporte técnico pode ajudar
```

### ❌ **Erro: "Credenciais inválidas"**

#### Causa
- Senha incorreta digitada
- Email digitado errado
- Conta bloqueada temporariamente
- Caps Lock ativo

#### Soluções
```
1. VERIFICAR DADOS:
   • Email: exatamente como cadastrado
   • Senha: atenção a maiúsculas/minúsculas
   • Caps Lock: desativado
   • Num Lock: ativado

2. USAR "ESQUECI MINHA SENHA":
   • Clique no link "Esqueci minha senha"
   • Digite email cadastrado
   • Siga instruções do email
   • Senha deve ter 8+ caracteres

3. LIMPAR CACHE:
   • Ctrl + Shift + Delete
   • Limpar cookies do site
   • Tentar modo anônimo
   • Testar em outro navegador

4. VERIFICAR CONTA:
   • Conta pode estar inativa
   • Many tentativas inválidas
   • Contatar administrador
```

### ❌ **Erro: "Conta bloqueada temporariamente"**

#### Causa
- Muitas tentativas de login inválidas
- Medida de segurança ativada
- Atividade suspeita detectada

#### Soluções
```
1. AGUARDAR:
   • Tempo padrão: 30 minutos
   • Não tentar login neste período
   • Tempo resetará automaticamente

2. VERIFICAR SEGURANÇA:
   • Mudanças recentes de IP
   • Dispositivo desconhecido
   • Verificar se é seu acesso

3. CONTATAR SUPORTE:
   • Se bloqueio persistir
   • Suporte pode desbloquear
   • Verificar atividade可疑

PREVENÇÃO:
• Use senha forte
• Não compartilhe credenciais
• Saia sempre do sistema
```

### ❌ **Problema: Página de login não carrega**

#### Diagnóstico
```
1. VERIFICAR CONEXÃO:
   • Teste outros sites
   • Verifique Wi-Fi/dados móveis
   • Teste em modo anônimo

2. LIMPAR DADOS:
   • Cache do navegador
   • Cookies do site
   • Histórico de navegação

3. TESTAR NAVEGADORES:
   • Chrome (recomendado)
   • Firefox
   • Safari
   • Edge

4. DESABILITAR EXTENSÕES:
   • Ad blockers
   • Extensões de segurança
   • VPN se ativa
```

#### Soluções
```
SOLUÇÃO RÁPIDA:
1. Ctrl + F5 (reload forçado)
2. Limpar cache e cookies
3. Testar navegador diferente
4. Verificar conexão internet

PERSISTINDO:
• Desabilitar extensões
• Verificar firewall/antivírus
• Testar dispositivo diferente
• Contatar suporte técnico
```

---

## Dashboard e Interface

### ❌ **Dashboard não carrega dados**

#### Diagnóstico
```
VERIFICAÇÕES INICIAIS:
• Status do servidor (canto superior)
• Conexão com internet
• Login válido e ativo
• Permissões do usuário
```

#### Soluções por Categoria

##### Dados não atualizados
```
1. FORÇAR ATUALIZAÇÃO:
   • Ctrl + F5 (reload completo)
   • Botão "Atualizar" no topo
   • Aguardar 30 segundos
   • Verificar última atualização

2. LIMPAR CACHE:
   • Chrome: F12 → Right-click reload → "Empty Cache"
   • Firefox: Ctrl + Shift + Delete
   • Safari: Preferences → Privacy → Manage Website Data

3. VERIFICAR FILTROS:
   • Resetar filtros aplicados
   • Verificar período selecionado
   • Confirmar permissões
```

##### Erro de carregamento
```
1. VERIFICAR CONEXÃO:
   • Estabilidade da internet
   • Latência (testar speedtest)
   • Firewall corporativo

2. NAVEGADOR:
   • Versão atualizada
   • JavaScript habilitado
   • Cookies aceitos

3. DADOS:
   • Verificar se há dados para exibir
   • Período sem transações
   • Permissões limitadas
```

### ❌ **Cards do dashboard aparecem em branco**

#### Causas Comuns
- Dados ainda carregando
- Erro na API
- Permissões insuficientes
- Navegador incompatível

#### Solução Passo a Passo
```
PASSO 1 - Aguardar:
   • Dados carregam em 5-10 segundos
   • Mostrar loading indicator
   • Aguarde conclusão

PASSO 2 - Recarregar:
   • F5 para refresh
   • Atualizar página
   • Verificar se persiste

PASSO 3 - Verificar dados:
   • Há leads/imóveis cadastrados?
   • Período correto selecionado?
   • Filtros limpos?

PASSO 4 - Testar conta:
   • Usar outra conta usuário
   • Testar funcionalidades básicas
   • Verificar permissões

PASSO 5 - Contatar suporte:
   • Descrever erro específico
   • Screenshot da tela
   • Horário do problema
```

### ❌ **Gráficos não aparecem**

#### Problema
Dashboard mostra cards mas gráficos aparecem vazios ou com erro.

#### Solução
```
1. VERIFICAR DADOS:
   • Mínimo 2 pontos de dados
   • Período com informações
   • Dados numéricos válidos

2. REFRESH DOS GRÁFICOS:
   • Click no gráfico
   • F5 para recarregar
   • Limpar cache do navegador

3. NAVEGADOR:
   • Usar Chrome atualizado
   • JavaScript habilitado
   • Pop-ups não bloqueados

4. DADOS SUFICIENTES:
   • Leads nos últimos 30 dias
   • Vendas para gráfico receita
   • Período adequado selecionado
```

---

## Gestão de Imóveis

### ❌ **Erro ao salvar imóvel: "Campos obrigatórios não preenchidos"**

#### Campos Obrigatórios
```
Obrigatórios (⭐):
• Título do imóvel
• Descrição (min. 50 caracteres)
• Tipo de imóvel
• Tipo de transação (venda/aluguel)
• Preço
• Endereço completo
• Cidade
• Estado
• Status
• Responsável

Verificar todos antes de salvar
```

#### Solução
```
1. PREENCHER TODOS CAMPOS:
   • Revisar lista de obrigatórios
   • Não deixar campos em branco
   • Descrição com 50+ caracteres

2. VALIDAÇÃO DE DADOS:
   • Preço: apenas números
   • CEP: formato 00000-000
   • Telefone: (11) 99999-9999
   • Email: formato válido

3. SALVAR GRADUAL:
   • Preencher por etapas
   • Salvar rascunho
   • Finalizar preenchimento
```

### ❌ **Problema: Imagens não carregam**

#### Causas Comuns
- Formato não suportado
- Arquivo muito grande
- Conexão lenta
- Limite excedido

#### Especificações Técnicas
```
FORMATOS ACEITOS:
✅ JPG, JPEG
✅ PNG
✅ WEBP

FORMATOS BLOQUEADOS:
❌ GIF (animado)
❌ BMP
❌ TIFF
❌ SVG

TAMANHO MÁXIMO:
• Por arquivo: 10MB
• Total por imóvel: 100MB (10 imagens)
• Recomendado: 2-5MB por imagem

RESOLUÇÃO RECOMENDADA:
• Mínima: 800x600px
• Ideal: 1920x1080px
• Máximo: 4000x3000px
```

#### Solução
```
1. VERIFICAR FORMATO:
   • Conversor online se necessário
   • Renomear para .jpg ou .png
   • Verificar extensão real

2. REDUZIR TAMANHO:
   • Comprimir imagem online
   • Ferramentas: TinyPNG, JPEGoptim
   • Photoshop: "Save for Web"

3. UPLOAD PROGRESSIVO:
   • Uma imagem por vez
   • Aguardar conclusão
   • Verificar barra progresso

4. CONEXÃO:
   • Testar velocidade internet
   • Usar conexão estável
   • Evitar Wi-Fi instável
```

### ❌ **Erro: "Endereço não encontrado"**

#### Causa
- CEP digitado incorretamente
- Endereço inexistente
- Sistema não reconheceu

#### Solução
```
1. VERIFICAR CEP:
   • Site: www.buscacep.com.br
   • Formato: 00000-000
   • Sem espaços extras

2. DIGITAR MANUAL:
   • Endereço completo
   • Número da rua
   • Bairro e cidade
   • Estado correto

3. BUSCAR ALTERNATIVAS:
   • CEPs próximos
   • Outras ruas
   • Verificar mapa

4. USAR FERRAMENTAS:
   • Google Maps
   • Busca CEP online
   • Confirmar existência
```

### ❌ **Status do imóvel não atualiza**

#### Problema
Imóvel muda de status mas visual não atualiza na listagem.

#### Solução
```
1. RECARREGAR LISTA:
   • F5 para refresh
   • Botão "Atualizar lista"
   • Mudar filtro e voltar

2. VERIFICAR PERMISSÃO:
   • Usuário pode alterar status?
   • Status disponível para o tipo?
   • Regras de negócio permitem?

3. LIMPAR CACHE:
   • Cache navegador
   • Cache aplicação
   • Testar logout/login

4. REPETIR OPERAÇÃO:
   • Alterar para outro status
   • Voltar para original
   • Verificar se atualiza
```

---

## Gestão de Leads

### ❌ **Erro: "Score muito baixo - lead rejeitado"**

#### Causa
Sistema rejectionou lead automaticamente por score baixo (score < 10).

#### Critérios de Rejeição Automática
```
SCORE < 10:
• Nome inválido (teste, exemplo)
• Email fake (test@test.com)
• Telefone inválido (11111111111)
• Dados incompletos

SCORE < 20:
• Sem orçamento definido
• Sem urgência especificada
• Interesse genérico
• Fonte suspeita
```

#### Solução
```
1. VERIFICAR QUALIDADE:
   • Revisar dados fornecidos
   • Validar email/telefone
   • Identificar dados falsos

2. RECADASTRO MANUAL:
   • Dados mais completos
   • Score mínimo 20
   • Informação real
   • Origem válida

3. CONTATAR DIRETO:
   • Se lead é real
   • Suporte pode ajustar
   • Manual review necessária

PREVENÇÃO:
• CAPTCHA em formulários
• Validação rigorosa
• Fonte confiável
```

### ❌ **Webhook não captura leads**

#### Diagnóstico
Leads de formulário não chegam automaticamente na plataforma.

#### Verificações
```
1. CONFIGURAÇÃO WEBHOOK:
   • URL configurada corretamente
   • Método POST ativo
   • Autenticação válida

2. TESTE CONECTIVIDADE:
   • Ferramenta online (webhook.site)
   • Teste manual via curl
   • Verificar logs servidor

3. FORMATO DADOS:
   • JSON válido
   • Campos obrigatórios
   • Encoding correto
```

#### Solução
```
1. VERIFICAR URL:
   • Endpoint correto
   • Sem espaços extras
   • Protocolo HTTPS

2. TESTAR ENVIO:
   • Ferramenta Postman
   • Exemplo dados
   • Verificar resposta

3. LOGS:
   • Acessar logs webhook
   • Verificar erros
   • Identificar problema

4. SUPORTE:
   • Enviar logs para suporte
   • Screenshot configuração
   • Exemplo payload
```

### ❌ **Follow-up automático não funciona**

#### Problema
Leads não recebem mensagens automáticas agendadas.

#### Verificações
```
1. CONFIGURAÇÃO AUTOMAÇÃO:
   • Templates ativos?
   • Triggers configurados?
   • Horários definidos?

2. STATUS LEAD:
   • Lead ativo no sistema?
   • Não foi arquivado?
   • Dados completos?

3. CONTA/SERVIÇO:
   • Serviços externos ativos?
   • Quotas disponíveis?
   • Pagamentos em dia?
```

#### Solução
```
1. VERIFICAR AUTOMAÇÕES:
   • Listar automações ativas
   • Testar trigger manual
   • Verificar condições

2. CHECK CONFIGURAÇÕES:
   • Templates editados?
   • Horários respeitados?
   • Exceções configuradas?

3. REATIVAR SERVIÇO:
   • Reativar automação
   • Testar com lead teste
   • Monitorar resultados

4. CONTATAR SUPORTE:
   • Logs de automação
   • Configuração completa
   • Últimas mudanças
```

---

## Sistema de Upload

### ❌ **Upload de arquivos falha**

#### Problema Comum
Erro durante upload de imagens ou documentos.

#### Diagnóstico
```
1. VERIFICAR ARQUIVO:
   • Formato aceito
   • Tamanho limite
   • Nome sem caracteres especiais

2. VERIFICAR CONEXÃO:
   • Internet estável
   • Velocidade suficiente
   • Sem interrupções

3. VERIFICAR NAVEGADOR:
   • JavaScript habilitado
   • Cookies aceitos
   • Pop-ups permitidos
```

#### Soluções
```
1. ARQUIVO:
   • Reduzir tamanho < 10MB
   • Converter para JPG/PNG
   • Renomear (sem acentos/ espaços)

2. UPLOAD:
   • Uma imagem por vez
   • Aguardar conclusão total
   • Barra progresso 100%

3. NAVEGADOR:
   • Usar Chrome atualizado
   • Desabilitar extensões
   • Limpar cache

4. ALTERNATIVA:
   • Usar outro navegador
   • Testar outro computador
   • Contatar suporte
```

### ❌ **Marca d'água não aparece**

#### Problema
Imagens carregam mas não recebem marca d'água automática.

#### Causas
- Função ainda processando
- Formato não suportado
- Erro no serviço

#### Solução
```
1. AGUARDAR PROCESSAMENTO:
   • Até 2 minutos
   • Barra progresso
   • Status "processando"

2. VERIFICAR IMAGEM:
   • Formato: JPG, PNG
   • Tamanho: < 10MB
   • Qualidade adequada

3. REUPLOAD:
   • Tentar novamente
   • Imagem diferente
   • Verificar resultado

4. SUPORTE:
   • Logs processamento
   • Screenshot erro
   • Dados imagem
```

---

## Integrações Externas

### ❌ **ManyChat não sincroniza**

#### Problema
Leads do WhatsApp não chegam na plataforma.

#### Verificações
```
1. CONFIGURAÇÃO MANYCHAT:
   • API Key válida
   • Webhook URL configurado
   • Flow ativo

2. TESTE CONECTIVIDADE:
   • Bot send message no ManyChat
   • Verificar logs ManyChat
   • Testar webhook endpoint
```

#### Solução
```
1. VERIFICAR CREDENCIAIS:
   • API Key atualizada
   • Permissões corretas
   • Quota disponível

2. CONFIGURAR WEBHOOK:
   • URL: https://sua-imobiliaria.com/webhooks/manychat
   • Métodos: POST
   • Events: all

3. TESTE:
   • Enviar mensagem teste
   • Verificar logs
   • Chegar na plataforma

4. SUPORTE MANYCHAT:
   • Verificar status serviço
   • Documentação API
   • Community support
```

### ❌ **RD Station não conecta**

#### Problema
Integração com RD Station falhou.

#### Solução
```
1. CREDENCIAIS:
   • API Token válido
   • Subdomain correto
   • Permissões API

2. CONFIGURAÇÃO:
   • URL subdomain.rdstation.com.br
   • Token de API correto
   • Webhook configurado

3. TESTE:
   • Login RD Station manual
   • Teste API via Postman
   • Verificar permissões

4. CONTATAR RD:
   • Status plataforma
   • Limitações conta
   • Suporte técnico
```

### ❌ **Google Ads não funciona**

#### Problema
Campanhas Google Ads não geram leads.

#### Diagnóstico
```
1. CONFIGURAÇÃO GOOGLE:
   • Account ativa
   • Billing configurado
   • Campanhas ativas

2. CÓDIGOS RASTREAMENTO:
   • Google Analytics instalado
   • Tag conversion ativo
   • Goals configurados
```

#### Solução
```
1. VERIFICAR SETUP:
   • Google Analytics 4 ativo
   • Conversion tracking configurado
   • Goals e eventos funcionando

2. TESTE CONVERSÃO:
   • Formulário teste
   • Verificar registro GA
   • Validar receiving

3. OTIMIZAR CAMPANHAS:
   • Palavras-chave relevantes
   • Landing pages otimizadas
   • Budget adequado

4. SUPORTE GOOGLE:
   • Google Ads Support
   • Community forums
   • Documentation
```

---

## Performance e Velocidade

### ❌ **Sistema lento**

#### Problema
Páginas demoram para carregar ou responder.

#### Diagnóstico
```
1. VERIFICAR CONEXÃO:
   • Speed test (speedtest.net)
   • Latência baixa?
   • Estabilidade conexão

2. VERIFICAR NAVEGADOR:
   • Versão atualizada?
   • Cache cheio?
   • Extensões pesadas?
```

#### Solução
```
1. OTIMIZAR CONEXÃO:
   • Usar Wi-Fi estável
   • Cabo ethernet se possível
   • Fechar outros programas

2. OTIMIZAR NAVEGADOR:
   • Limpar cache
   • Atualizar versão
   • Desabilitar extensões

3. REDUZIR DADOS:
   • Filtros menos amplos
   • Períodos menores
   • Buscas específicas

4. HORÁRIOS:
   • Evitar 9-11h e 14-16h
   • Pico de uso sistema
   • Mais lento nestes horários
```

### ❌ **Erro de timeout**

#### Problema
Operação expira antes de completar.

#### Causas Comuns
- Arquivo muito grande
- Conexão lenta
- Servidor sobrecarregado
- Dados complexos

#### Solução
```
1. REDUZIR DADOS:
   • Upload menor
   • Período menor
   • Filtros mais específicos

2. OPERAÇÃO:
   • Dividir em partes
   • Aguardar menos horários
   • Retry manual

3. CONEXÃO:
   • Estabilizar internet
   • Fechar outros apps
   • Usar cabo ethernet

4. SUPORTE:
   • Log erro completo
   • Screenshot erro
   • Dados operação
```

---

## Notificações

### ❌ **Não recebe notificações**

#### Tipos de Notificação
- Email
- Push navegador
- Push mobile
- WhatsApp

#### Verificações
```
1. CONFIGURAÇÃO USUÁRIO:
   • Notificações ativadas?
   • Email válido?
   • Permissões push?

2. FILTROS:
   • Tipos selecionados?
   • Horários configurados?
   • Eventos ativos?
```

#### Solução
```
1. VERIFICAR CONFIGURAÇÕES:
   • Profile → Notificações
   • Todos tipos ativados?
   • Email correto?

2. TESTAR NOTIFICAÇÃO:
   • Criar lead teste
   • Verificar recebimento
   • Logs sistema

3. PROVEDOR:
   • Email não spam?
   • Push permitido navegador?
   • WhatsApp configurado?

4. CONTATAR SUPORTE:
   • Logs envio
   • Configuração completa
   • Teste envio manual
```

### ❌ **Muitas notificações**

#### Problema
Recebe muitas notificações desnecessárias.

#### Solução
```
1. REVISAR CONFIGURAÇÃO:
   • Configurações → Notificações
   • Desativar tipos menos importantes
   • Configurar horários

2. FILTROS:
   • Apenas leads próprios
   • Status importantes
   • Priorizar score alto

3. BATCH NOTIFICATIONS:
   • Resumo diário
   • Notificações importantes apenas
   • Agrupar por tipo

4. UNSUBSCRIBE:
   • Tipos específicos
   • Temporariamente
   • Configurar preferências
```

---

## Relatórios e Analytics

### ❌ **Relatório vazio**

#### Problema
Relatório não mostra dados mesmo havendo informações.

#### Causas Comuns
- Filtros muito restritivos
- Período sem dados
- Permissões limitadas
- Dados ainda processando

#### Solução
```
1. VERIFICAR FILTROS:
   • Resetar todos filtros
   • Período mais amplo
   • Dados disponíveis?

2. VERIFICAR PERMISSÃO:
   • Usuário pode ver dados?
   • Dados próprios ou equipe?
   • Configurações adequadas?

3. ATUALIZAR DADOS:
   • Último update
   • Processo background
   • Aguardar conclusão

4. TESTE BÁSICO:
   • Dashboard principal
   • Dados visíveis?
   • Funcionando normal?
```

### ❌ **Dados incorretos nos relatórios**

#### Problema
Métricas ou números divergem da expectativa.

#### Verificações
```
1. PERÍODO:
   • Datas corretas?
   • Fuso horário adequado?
   • Período completo?

2. FILTROS:
   • Filtros aplicados corretos?
   • Impacto nos dados?
   • Resultados esperados?
```

#### Solução
```
1. REVISAR CONFIGURAÇÃO:
   • Filtros aplicados
   • Período correto
   • Dados incluídos

2. COMPARAR ORIGEM:
   • Dashboard vs Relatório
   • Dados fonte confiáveis?
   • Inconsistências?

3. RECALCULAR:
   • Refresh dados
   • Reprocessar período
   • Verificar integridade

4. SUPORTE:
   • Divergência documentada
   • Dados originais
   • Expectativa vs Real
```

---

## Backup e Sincronização

### ❌ **Dados não sincronizam**

#### Problema
Alterações não aparecem em outros dispositivos.

#### Verificações
```
1. CONEXÃO:
   • Internet estável
   • Login ativo
   • Sessão válida

2. SINCRONIZAÇÃO:
   • Último sync realizado
   • Status sucesso
   • Logs disponíveis
```

#### Solução
```
1. FORÇAR SINCRONIZAÇÃO:
   • Logout/login
   • Refresh forçado
   • Aguardar processamento

2. VERIFICAR DADOS:
   • Outros dispositivos mesmo login?
   • Dados confirmados fontes?
   • Acesso correto?

3. CONTATAR SUPORTE:
   • Logs sincronização
   • Dispositivos afetados
   • Último sucesso
```

### ❌ **Perda de dados**

#### Problema
Dados desapareceram ou foram perdidos.

#### **⚠️ ATENÇÃO: AÇÃO IMEDIATA NECESSÁRIA**

#### Solução Emergencial
```
1. NÃO FAZER MAIS ALTERAÇÕES:
   • Parar uso sistema
   • Preservar estado atual
   • Documentar problema

2. VERIFICAR BACKUP:
   • Último backup realizado?
   • Dados disponíveis?
   • Restauração possível?

3. CONTATAR SUPORTE IMEDIATAMENTE:
   • Emergencia: (11) 99999-9999
   • Email: emergencia@suporte.com
   • WhatsApp disponível

4. INFORMAÇÕES PARA SUPORTE:
   • Último uso conhecido
   • Dados que sumiram
   • Screenshots se disponível
   • Timeline do problema
```

#### Prevenção
```
BACKUP REGULAR:
• Automático diário
• Manual semanal importante
• Export dados mensal

BOAS PRÁTICAS:
• Não apagar dados importantes
• Duplicar informações críticas
• Documentar alterações significativas
• Monitorar integridade dados
```

---

## Perguntas Frequentes (FAQ)

### 🚀 **Geral**

#### **P: Qual o navegador recomendado?**
R: **Chrome** (versão mais recente) é o mais testado e otimizado. Firefox e Safari também funcionam bem. Evite Internet Explorer.

#### **P: Posso acessar pelo celular?**
R: **Sim!** A plataforma é responsiva e funciona em smartphones e tablets. Para melhor experiência, use na versão desktop quando possível.

#### **P: Quantos usuários podem usar simultaneamente?**
R: Até **50 usuários** simultâneos na versão padrão. Para mais usuários, consultar planos enterprise.

#### **P: Os dados ficam seguros?**
R: **Sim!** Utilizamos Supabase com criptografia end-to-end, backup automático diário e conformidade LGPD. Seus dados ficam em servidores brasileiros seguros.

---

### 👥 **Leads**

#### **P: Como aumentar minha taxa de conversão?**
R: 
1. Responda leads em **< 5 minutos**
2. Use **score** para priorizar
3. Faça **follow-up estruturado**
4. **Qualifique** bem antes da visita
5. Use **automação** para consistency

#### **P: Posso importar leads de planilha?**
R: **Sim!** Formato Excel/CSV aceito. Template disponível em Configurações → Importar Dados.

#### **P: Como funciona o scoring automático?**
R: Sistema pontua 0-100 baseado em:
- Dados completos (+35)
- Orçamento definido (+25)
- Urgência (+15)
- Interesse específico (+20)
- Origem (+5)

#### **P: Posso configurar automações?**
R: **Sim!** Configure follow-ups, alertas, e workflows em Configurações → Automatizações.

---

### 🏠 **Imóveis**

#### **P: Quantas fotos posso上传 por imóvel?**
R: Até **20 fotos** por imóvel, máximo 10MB cada. Recomendamos 5-8 fotos de qualidade.

#### **P: As fotos recebem marca d'água automaticamente?**
R: **Sim!** Todas as imagens reciben marca d'água da sua imobiliária automaticamente.

#### **P: Posso criar diferentes tipos de anúncios?**
R: **Sim!** A plataforma gera automaticamente diferentes layouts para portais, redes sociais e materiais impressos.

#### **P: Como otimizar fotos para web?**
R: 
- Use fotos horizontais (16:9)
- Mínima resolução: 800x600px
- Formatos: JPG, PNG
- Iluminação natural
- Ambientes limpos e arrumados

---

### 📊 **Relatórios**

#### **P: Posso exportar relatórios?**
R: **Sim!** Formatos disponíveis: PDF, Excel, CSV. Escolha formato no botão exportar.

#### **P: Como criar relatórios personalizados?**
R: Use **Filters** para customizar dados, depois exporte. Para relatórios mais avançados, consulte administrador.

#### **P: Dados atualizam em tempo real?**
R: **Quase em tempo real.** Atualizações principais em 30s, análises complexas podem levar 1-2 minutos.

#### **P: Posso agendar relatórios automáticos?**
R: **Sim!** Configure envios automáticos por email em Configurações → Relatórios.

---

### 🔗 **Integrações**

#### **P: Quais integrações estão disponíveis?**
R: Principais integrações:
- **WhatsApp Business**
- **ManyChat**
- **RD Station**
- **Google Ads**
- **Facebook Business**
- **ZAP Imóveis**
- **Viva Real**

#### **P: Como configurar WhatsApp Business?**
R: 
1. Tenha conta WhatsApp Business
2. Configure API no WhatsApp Business
3. Adicione credenciais em Configurações → Integrações
4. Teste conectividade

#### **P: Posso criar integrações customizadas?**
R: **Sim!** API disponível para desenvolvedores. Documentação técnica em: api.plataforma-imobiliaria.com

#### **P: Como saber se integração está funcionando?**
R: Status visível em **Configurações → Integrações**. Verde = funcionando, Vermelho = erro.

---

### 💳 **Pagamentos e Planos**

#### **P: Quais formas de pagamento?**
R: 
- **Cartão de crédito** (Visa, Master, Elo)
- **PIX** (à vista)
- **Boleto bancário** (única parcela)
- **Transferência** (para empresas)

#### **P: Posso cancelar a qualquer momento?**
R: **Sim!** Cancelamento sem multa. Dados ficam disponíveis por 30 dias após cancelamento.

#### **P: Como funciona o trial gratuito?**
R: **7 dias gratuitos** sem compromisso. Todos recursos disponíveis. Sem dados pessoais necessários.

#### **P: Tem desconto para pagamento anual?**
R: **Sim!** 2 meses grátis no pagamento anual (equivale a ~17% desconto).

---

### 🔒 **Segurança**

#### **P: Os dados ficam no Brasil?**
R: **Sim!** Servidores located no Brasil, compliance LGPD total.

#### **P: Posso fazer backup dos meus dados?**
R: **Sim!** Backup automático diário. Você pode exportar dados quando quiser.

#### **P: Como aumentar segurança da conta?**
R: 
- Senha forte (8+ caracteres, maiúsculas, números, símbolos)
- Ativar autenticação 2 fatores
- Não compartilhar credenciais
- Logout sempre após uso
- Usar dispositivos confiáveis

#### **P: O que fazer se esquecer minha senha?**
R: Use link "Esqueci minha senha" na tela de login. Email com instruções enviado em 2-5 minutos.

---

### 📞 **Suporte**

#### **P: Como entro em contato com suporte?**
R: 
- **Email**: suporte@plataforma-imobiliaria.com
- **Chat**: Canto inferior direito (9h-18h)
- **WhatsApp**: (11) 99999-9999
- **Telefone**: (11) 3333-4444

#### **P: Qual o horário de atendimento?**
R: 
- **Email**: 24/7 (resposta em 4h úteis)
- **Chat/WhatsApp**: 9h às 18h (segunda a sexta)
- **Telefone**: 9h às 17h (segunda a sexta)

#### **P: Tem培训 ou tutorial?**
R: **Sim!** 
- Webinars semanais
- Documentação completa
- Vídeos tutoriais
- Training in-company (sob demanda)

#### **P: Como reportar bug ou sugerir melhoria?**
R: 
- **Chat**: Para bugs urgentes
- **Email**: Para sugestões detalhadas
- **Formulário**: Dentro da plataforma (F12 → Feedback)

---

### 🎓 **Treinamento**

#### **P: Como treinar novos usuários?**
R: 
1. Guia de Primeiros Passos (20 min)
2. Manual Completo do Usuário
3. Webinars semanais (30 min)
4. Suporte 1-a-1 disponível

#### **P: Tem certificado de conclusão?**
R: **Sim!** Emissão automática após completion de onboarding + quiz de 10 perguntas.

#### **P: Posso treinar minha equipe em batch?**
R: **Sim!** Treinamento in-company personalizado para grupos. Contate para cotação.

#### **P: Como acompanhar progress do treinamento?**
R: Dashboard mostra progresso individual. Manager pode ver team progress.

---

### 📱 **Mobile**

#### **P: Tem app mobile nativo?**
R: **Em desenvolvimento!** Versão beta em 2025. Por enquanto, use browser mobile otimizado.

#### **P: Funcionalidades mobile são completas?**
R: **95% das funcionalidades** disponíveis no mobile. Exceções: algumas configurações avançadas.

#### **P: Como otimizar experiência mobile?**
R: 
- Use Chrome/Safari mobile
- Ative "Desktop site" para melhor experiência
- Conexão Wi-Fi para uploads grandes
- Portrait orientation recomendada

---

## Como Obter Suporte

### 📧 **Suporte por Email** (Recomendado)

#### Para Questões Gerais
```
Assunto: "Suporte - [Sua Imobiliária] - [Assunto]"

Corpo:
Olá suporte!

Dados da conta:
- Imobiliária: [Nome da sua imobiliária]
- Usuário: [Seu email]
- Último login: [Data/hora]

Problema:
[Descreva detalhadamente o problema]

Passos tentados:
1. [O que você já tentou]
2. [Resultados obtidos]

Anexos:
- Screenshot do erro (se houver)
- Registro de erro (se aplicável)

Obrigado!
[Seu nome]
```

#### Para Problemas Técnicos
```
Assunto: "URGENTE - Bug - [Módulo] - [Breve descrição]"

Dados:
- Browser: [Chrome/Firefox/Safari] versão [XX]
- Sistema: [Windows/Mac/Linux/iOS/Android]
- Data/hora do problema: [XX/XX/XX XX:XX]
- Usuário afetado: [Seu email]

Erro:
[Texto completo da mensagem de erro]

Passos para reproduzir:
1. [Passo 1]
2. [Passo 2]
3. [Problema ocorre]

Logs:
[Cole aqui qualquer log de erro do console do navegador]

Screenshot:
[Se aplicável, anexe imagem]
```

### 💬 **Chat Suporte** (Resposta Rápida)

#### Quando Usar
- Problemas urgentes
- Dúvidas rápidas
- Orientação durante uso
- Status de sistema

#### Como Usar
1. **Clique** no ícone chat (canto inferior direito)
2. **Selecione** tipo de questão:
   - Dúvida técnica
   - Problema urgente
   - Sugestão melhoria
   - Training/treinamento
3. **Descreva** sua questão
4. **Anexe** screenshots se necessário

#### Horário de Atendimento
- **Segunda a Sexta**: 9h às 18h
- **Sábado**: 9h às 14h
- **Domingo**: Emergências only

### 📱 **WhatsApp Business** (Emergências)

#### Para Problemas Urgentes
```
Olá! Preciso de ajuda urgente.

Dados:
- Nome: [Seu nome]
- Imobiliária: [Nome da imobiliária]
- Problema: [Resumo do problema]
- Urgência: [Alta/Média/Baixa]

Podem me ajudar?
```

#### Use para:
- Sistema fora do ar
- Perda de dados
- Problemas críticos
- Impossibilidade de trabalho

### 📞 **Telefone** (Questões Complexas)

#### Quando Ligar
- Problemas complexos
- Treinamento personalizado
- Consultoria estratégica
- Questões comerciais

#### Número
📞 **(11) 3333-4444**

#### Horário
- **Segunda a Sexta**: 9h às 17h
- **Atendimento**: Agendamento preferencial
- **Emergências**: WhatsApp fora horário

---

### 🆘 **Emergências** (24/7)

#### Definição de Emergência
- **Sistema completamente indisponível**
- **Perda de dados críticos**
- **Falha de segurança grave**
- **Bloqueio de acesso total**

#### Contato Emergencia
```
🚨 EMERGENCIA 24H:

WhatsApp: (11) 99999-9999
Email: emergencia@suporte.com
Telefone: (11) 3333-4444 (ext. 911)

DADOS NECESSÁRIOS:
- Nome e imobiliária
- Problema específico
- Quando começou
- Impacto no negócio
- Contato para retorno
```

#### Tempo de Resposta
- **WhatsApp**: Imediato (máx 15 min)
- **Email**: 30 minutos
- **Telefone**: 5 minutos

---

### 🎓 **Recursos de Autoajuda**

#### Antes de Contatar Suporte
```
✅ TENTOU ESTAS SOLUÇÕES:

1. Verificou documentação FAQ
2. Limpou cache do navegador
3. Testou em modo anônimo
4. Verificou conexão internet
5. Tentou outro navegador
6. Aguardou alguns minutos
7. Relogou na conta

AINDA PRECISANDO DE AJUDA?
→ Contate suporte com detalhes das tentativas
```

#### Documentação Disponível
- 📚 **Manual Completo do Usuário** (este documento)
- 🎥 **Vídeos Tutoriais** (YouTube)
- 📖 **FAQ Expandida** (site)
- 🌐 **Base de Conhecimento** (kb.plataforma.com)

---

### 📋 **Antes de Contatar - Checklist**

Para agilizar seu atendimento, verifique:

```
ANTES DO CONTATO:

□ Informações da conta:
  - Email cadastrado
  - Nome da imobiliária
  - Plano contratado

□ Detalhes do problema:
  - O que aconteceu?
  - Quando começou?
  - Passos para reproduzir

□ Screenshots:
  - Erro mostrado
  - Tela onde ocorre
  - Dados relevantes

□ Tentativas de solução:
  - O que já tentou
  - Resultados obtidos
  - Sucesso/fracasso

□ Navegador e sistema:
  - Browser usado
  - Versão do browser
  - Sistema operacional

□ Data e horário:
  - Quando ocorreu
  - Frequência do problema
  - Último sucesso
```

---

**💡 Dica:** Quanto mais detalhes você fornecer, **mais rápida** será a resolução do seu problema!

**🤝 Obrigado** por usar nossa plataforma. Estamos aqui para ajudar você a ter sucesso! 🌟

---

*Última atualização: Janeiro 2025 | Versão 2.0*