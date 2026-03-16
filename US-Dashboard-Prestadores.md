# User Story: Dashboard de Prestadores

## Descrição
Como **operador de rua**, eu preciso visualizar todos os prestadores ativos com suas métricas de presença, jornada e produtividade em tempo real, para identificar quem está atrasado, ocioso ou com baixo desempenho, quem precisa de ação imediata e onde há gargalos na capacidade da operação.

## Critérios de Aceitação

### Funcionalidades Principais
- [ ] Exibir KPIs de resumo no topo da tela
- [ ] Tabela sortable com métricas de prestadores (Visão Geral)
- [ ] Filtros por Cluster, Supervisor, Cidade/Base, Modal e busca por nome
- [ ] Painel/modal de detalhes ao clicar em um prestador
- [ ] Tabs: Visão Geral, Presença & Pontualidade, Métricas & Rankings
- [ ] Sistema de alertas automatizados
- [ ] Ordenação por qualquer coluna da tabela (exceto Ações)
- [ ] Tempos e métricas atualizados em tempo real

### KPIs e Métricas
- [ ] Todos os KPIs devem ser calculados corretamente
- [ ] Score de risco deve ser calculado e exibido corretamente
- [ ] Jornada com visualização Gantt (serviços, almoço, ocioso)
- [ ] Dados devem ser atualizados periodicamente (polling/WebSocket)

---

## KPIs de Resumo

### 1. Ativos Agora
**Descrição**: Quantidade total de prestadores online no momento.

**Cálculo**:
- Contar prestadores com `online === true`

**Formato**: Número inteiro (ex: "127")

**Cor**: Neutro (padrão do design system)

**Backend**:
```sql
SELECT COUNT(*) 
FROM prestadores 
WHERE online = true
```

---

### 2. Atrasados
**Descrição**: Quantidade de prestadores logados que passaram do horário esperado de entrada.

**Cálculo**:
- Prestadores com `online === true` E `minutosAtraso > 0`
- Exibir também o atraso médio em minutos entre os atrasados (ex: "12 Atrasados (25min médio)")

**Formato**: Número inteiro + opcional "(Xmin médio)"

**Cor**: Amarelo (`--ref-color-attention-700`) quando > 0

**Backend**:
```sql
SELECT 
  COUNT(*) as total_atrasados,
  ROUND(AVG(minutos_atraso)) as media_minutos
FROM prestadores
WHERE online = true AND minutos_atraso > 0
```

---

### 3. Não Logados
**Descrição**: Prestadores que deveriam estar no turno mas ainda não fizeram login.

**Cálculo**:
- Prestadores com `naoLogado === true` OU `online === false` e `horario_esperado_login` já passou

**Formato**: Número inteiro

**Cor**: Vermelho (`--ref-color-erro-700`) quando > 0

**Backend**:
```sql
SELECT COUNT(*) 
FROM prestadores 
WHERE nao_logado = true 
   OR (online = false AND horario_esperado_login < NOW() AND falta = false)
```

---

### 4. Ociosos
**Descrição**: Prestadores online com tempo ocioso acima do esperado.

**Cálculo**:
- Prestadores com `online === true` E `tempoOcioso > tempoOciosoEsperado * 1.5`
- Ocioso = tempo sem serviço em deslocamento

**Formato**: Número inteiro

**Cor**: Amarelo (`--ref-color-attention-700`) quando > 0

**Backend**:
```sql
SELECT COUNT(*) 
FROM prestadores 
WHERE online = true 
  AND tempo_ocioso > (tempo_ocioso_esperado * 1.5)
```

---

### 5. Em Deslocamento
**Descrição**: Prestadores com serviço em deslocamento ativo.

**Cálculo**:
- Prestadores com `online === true` E (`status === 'em-rota'` OU (`servicoAtualId` existe E `servicoAtualStatus === 'em-deslocamento'`))

**Formato**: Número inteiro

**Backend**:
```sql
SELECT COUNT(*) 
FROM prestadores p
LEFT JOIN servicos s ON p.servico_atual_id = s.id
WHERE p.online = true 
  AND (p.status = 'em-rota' OR (s.id IS NOT NULL AND s.status_atual = 'em-deslocamento'))
```

---

### 6. Em Atendimento
**Descrição**: Prestadores realizando atendimento no local.

**Cálculo**:
- Prestadores com `online === true` E (`status === 'em-atendimento'` OU `servicoAtualStatus` IN ('no-local', 'aguardando', 'finalizando'))

**Formato**: Número inteiro

**Backend**:
```sql
SELECT COUNT(*) 
FROM prestadores p
LEFT JOIN servicos s ON p.servico_atual_id = s.id
WHERE p.online = true 
  AND (p.status = 'em-atendimento' OR s.status_atual IN ('no-local', 'aguardando', 'finalizando'))
```

---

## Métricas da Tabela (Visão Geral)

A tabela deve exibir as seguintes colunas (todas sortables, exceto "Ações"):

### 1. Nome / Filial
**Descrição**: Nome do prestador e informações da filial/base.

**Conteúdo**:
- Nome do prestador (destaque)
- Nome da filial (texto secundário)
- Modal e placa do veículo (texto menor)

**Largura**: Coluna mais larga, responsiva

**Backend**: Campos diretos ou JOIN com filiais

---

### 2. Presença
**Descrição**: Status de pontualidade e horário de login.

**Cálculo**:
- Se `minutosAtraso > 0`: Exibir badge "Atrasado", horários real e esperado, e "+Xmin"
- Senão: Exibir badge "Pontual", horários de login

**Formato**:
- Badge: "Atrasado" (amarelo) ou "Pontual" (verde)
- Horário Real / Esperado
- Minutos de atraso quando aplicável

**Cores**:
- Atrasado: `--ref-color-attention-700`
- Pontual: `--ref-color-primary-700`

**Backend**: `horario_real_login`, `horario_esperado_login`, `minutos_atraso`

---

### 3. Jornada
**Descrição**: Visualização Gantt da distribuição do tempo no turno.

**Conteúdo**:
- Barra Gantt com proporções: Serviços (verde), Almoço (amarelo), Ocioso (vermelho)
- Legenda com quantidade de serviços e percentuais
- Serviços concluídos
- % Almoço (se em almoço)
- % Ocioso

**Formato**: Barra colorida + legendas

**Backend**: Calcular proporções a partir de `horas_trabalhadas`, `servicos_concluidos`, `em_almoco`, `tempo_ocioso`, `tempo_atendimento`

---

### 4. Produtividade
**Descrição**: Métricas de desempenho do prestador no turno.

**Conteúdo**:
- **Viagens**: `servicosConcluidos + servicosInsucessos` (destaque)
- **Serviços**: quantidade concluída
- **Taxa de sucesso**: `(servicosConcluidos / viagens) * 100` em %

**Cores**:
- `>= 70%` sucesso: Verde (`--ref-color-primary-700`)
- `< 70%` e `>= 30%`: Amarelo (`--ref-color-attention-700`)
- `< 30%`: Vermelho (`--ref-color-erro-700`) + fundo `--ref-color-erro-50`

**Backend**: Campos calculados a partir de serviços concluídos e insucessos

---

### 5. Ações
**Descrição**: Botões de ação rápida.

**Conteúdo**:
- Botão "Chamar no chat" (💬)
- Botão "Ver detalhes" (👁️)

**Formato**: Botões não sortable

---

## Filtros Rápidos

### 1. Cluster
**Descrição**: Filtrar por cluster geográfico.

**Valores**: Dinâmicos a partir dos clusters existentes (ex: SP-Metropolitana, RJ-Metropolitana, MG-Interior)

**Backend**:
```sql
WHERE cluster = ?
```

---

### 2. Supervisor
**Descrição**: Filtrar por supervisor responsável.

**Valores**: Dinâmicos a partir dos supervisores cadastrados

**Backend**:
```sql
WHERE supervisor_id = ? OR supervisor_nome = ?
```

---

### 3. Cidade/Base
**Descrição**: Filtrar por cidade ou base/filial.

**Valores**: Dinâmicos a partir das filiais

**Backend**:
```sql
WHERE filial_id = ? OR cidade = ?
```

---

### 4. Modal
**Descrição**: Filtrar por tipo de veículo (Moto/Carro).

**Valores**: `''` (Todos), `'moto'`, `'carro'`

**Backend**:
```sql
WHERE modal = ?
```

---

### 5. Busca por Nome
**Descrição**: Busca textual pelo nome do prestador.

**Formato**: Campo de texto com busca parcial (LIKE)

**Backend**:
```sql
WHERE nome ILIKE '%' || ? || '%'
```

---

## Ordenação

A tabela deve permitir ordenação por qualquer coluna (exceto "Ações"):

**Colunas sortables**:
- Nome
- Presença (ordenar por `minutosAtraso`)
- Jornada (ordenar por `horasRestantes`)
- Produtividade (ordenar por `servicosPorHora` ou score)

**Backend**: 
- Parâmetros: `sort_by` e `sort_order` (ASC/DESC)
- Aplicar ORDER BY dinâmico na query

---

## Sistema de Alertas Automatizados

Alertas devem ser identificados automaticamente e exibidos em painel expansível (badge no sino):

### Tipos de Alerta

**1. Crítico - Prestador sem produtividade**
- Prestador logado há 2h+ sem finalizar nenhum serviço

**2. Crítico - Serviço parado além do SLA**
- Serviço atual parado há > 80% do SLA esperado

**3. Aviso - Não logado**
- Prestador não logou no horário esperado

**4. Aviso - Risco sistêmico na base**
- Base com > 30% de prestadores atrasados e >= 5 prestadores

**Backend**: Regras aplicadas em query ou job de alertas

---

## Tabs Secundárias

### Tab: Presença & Pontualidade
- Lista de **Não Logados** (nome, horário esperado)
- Lista de **Atrasados** (nome, minutos, horários)
- **Jornada**: Prestadores próximos do fim do turno (< 2h restantes)
- Lista de **Em Almoço**
- Lista de **Faltas** registradas

### Tab: Métricas & Rankings
- **Ranking de Produtividade** (serviços/hora) - top 10
- **Capacidade vs Demanda**: Prestadores ativos, serviços em fila, serviços em execução, projeção
- **Serviços Concluídos** (ranking por quantidade)
- **Sinais de Ociosidade**: Prestadores com > 20min sem serviço em deslocamento

---

## Painel/Modal de Detalhes

Ao clicar em "Ver detalhes" ou "👁️", deve abrir um modal com:

### Informações Básicas
- Nome
- Filial
- Modal

### Jornada
- Início Previsto
- Fim Previsto
- Horas Trabalhadas
- Horas Restantes
- Presença (Pontual/Atrasado X min/Não logado)

### Média dos Últimos 60 Dias
- Concluídos/dia
- Insucessos/dia
- Faltas/mês
- Atraso médio

### Histórico do Turno
- Barra Gantt: Serviços, Trabalhando, Almoço, Ocioso
- Timeline com eventos (hora, ação, tipo, sucesso/insucesso)
- Seletor de plantão (Hoje, dias anteriores)

### Ações
- Chamar no Chat
- Redistribuir Serviço
- Notificar Supervisor

---

## Estrutura de Dados (Backend)

### Tabela: `prestadores`

```sql
CREATE TABLE prestadores (
  id VARCHAR(50) PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  filial_id VARCHAR(50) NOT NULL,
  filial_nome VARCHAR(255) NOT NULL,
  cidade VARCHAR(100) NOT NULL,
  base VARCHAR(255),
  modal VARCHAR(20) NOT NULL, -- 'moto', 'carro'
  cluster VARCHAR(100),
  supervisor_id VARCHAR(50),
  supervisor_nome VARCHAR(255),
  placa VARCHAR(20),
  
  -- Status
  online BOOLEAN DEFAULT false,
  status VARCHAR(50), -- 'em-rota', 'em-atendimento', 'parado', 'em-casa', 'na-base', 'offline'
  
  -- Presença & Pontualidade
  horario_esperado_login TIME NOT NULL,
  horario_real_login TIME,
  minutos_atraso INTEGER DEFAULT 0,
  nao_logado BOOLEAN DEFAULT false,
  falta BOOLEAN DEFAULT false,
  
  -- Jornada
  horario_inicio_previsto TIME NOT NULL,
  horario_fim_previsto TIME NOT NULL,
  horas_trabalhadas DECIMAL(5,2) DEFAULT 0,
  horas_restantes DECIMAL(5,2),
  em_almoco BOOLEAN DEFAULT false,
  
  -- Produtividade
  servicos_concluidos INTEGER DEFAULT 0,
  servicos_insucessos INTEGER DEFAULT 0,
  servicos_em_andamento INTEGER DEFAULT 0,
  taxa_sucesso DECIMAL(5,2),
  servicos_por_hora DECIMAL(5,2),
  meta_esperada DECIMAL(5,2),
  
  -- Serviço Atual
  servico_atual_id VARCHAR(50) NULL,
  servico_atual_tipo VARCHAR(50),
  servico_atual_status VARCHAR(50),
  tempo_no_status_atual INTEGER DEFAULT 0,
  sla_esperado INTEGER,
  sla_decorrido INTEGER,
  
  -- Ociosidade
  tempo_ocioso INTEGER DEFAULT 0,
  tempo_ocioso_esperado INTEGER DEFAULT 10,
  
  -- Histórico / compatibilidade
  ocorrencias_desconexao INTEGER DEFAULT 0,
  distancia_proximo_servico DECIMAL(10,2),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para performance
CREATE INDEX idx_prestadores_online ON prestadores(online);
CREATE INDEX idx_prestadores_filial ON prestadores(filial_id);
CREATE INDEX idx_prestadores_cluster ON prestadores(cluster);
CREATE INDEX idx_prestadores_supervisor ON prestadores(supervisor_id);
CREATE INDEX idx_prestadores_status ON prestadores(status);
CREATE INDEX idx_prestadores_modal ON prestadores(modal);
```

### Campos Calculados (Backend deve calcular)

#### Score de Risco (0-100)
Algoritmo ponderado:
- **Atraso (25%)**: `minutosAtraso` - quanto maior, maior o score
- **Produtividade (25%)**: Abaixo de 70% da meta = 25pts, abaixo de 90% = 15pts
- **Taxa de sucesso (20%)**: < 70% = 20pts, < 85% = 10pts
- **Tempo médio por serviço (15%)**: > 2h = 15pts, > 1.5h = 8pts
- **Ociosidade (15%)**: > 2x esperado = 15pts, > 1.5x = 8pts
- **Penalidades**: Offline +20, Não logado +30, > 3 desconexões +10

#### Viagens
- `servicos_concluidos + servicos_insucessos`

#### Taxa de Sucesso
- `(servicos_concluidos / viagens) * 100` quando viagens > 0

---

## Considerações Técnicas para Backend

### 1. Performance
- **Paginação**: Implementar paginação na tabela (ex: 50 prestadores por página)
- **Índices**: Criar índices nas colunas usadas para filtros e ordenação
- **Cache**: Considerar cache para KPIs de resumo (atualizar a cada 30s-1min)

### 2. Tempo Real
- **WebSockets ou Polling**: Atualizar dados em tempo real (recomendado: a cada 30-60 segundos)
- **Atualização Incremental**: Atualizar apenas prestadores que mudaram

### 3. Filtros Combinados
- Todos os filtros devem poder ser aplicados em conjunto
- Busca por nome deve funcionar com os demais filtros

### 4. Escopo da Tabela Principal
- Por padrão, exibir apenas prestadores **online** na aba Visão Geral
- Prestadores offline podem ser incluídos em listas específicas (Não Logados, Faltas)

---

## Exemplos de Queries

### Query Principal (Lista de Prestadores - Visão Geral)
```sql
SELECT 
  p.id,
  p.nome,
  p.filial_id,
  p.filial_nome,
  p.cidade,
  p.modal,
  p.placa,
  p.status,
  p.online,
  p.horario_esperado_login,
  p.horario_real_login,
  p.minutos_atraso,
  p.nao_logado,
  p.horario_inicio_previsto,
  p.horario_fim_previsto,
  p.horas_trabalhadas,
  p.horas_restantes,
  p.servicos_concluidos,
  p.servicos_insucessos,
  p.taxa_sucesso,
  p.servicos_por_hora,
  p.servico_atual_id,
  p.servico_atual_status,
  p.tempo_ocioso,
  p.tempo_ocioso_esperado,
  p.em_almoco,
  p.cluster,
  p.supervisor_nome
FROM prestadores p
WHERE p.online = true
  AND (cluster = ? OR ? = '')
  AND (supervisor_nome = ? OR ? = '')
  AND (cidade = ? OR filial_id = ? OR ? = '')
  AND (modal = ? OR ? = '')
  AND (nome ILIKE '%' || ? || '%' OR ? = '')
ORDER BY 
  CASE WHEN ? = 'nome' THEN p.nome END ASC,
  CASE WHEN ? = 'presenca' THEN p.minutos_atraso END DESC,
  CASE WHEN ? = 'jornada' THEN p.horas_restantes END ASC,
  CASE WHEN ? = 'produtividade' THEN p.servicos_por_hora END DESC
LIMIT 50 OFFSET ?;
```

### Query KPIs
```sql
-- Ativos
SELECT COUNT(*) FROM prestadores WHERE online = true;

-- Atrasados
SELECT COUNT(*), ROUND(AVG(minutos_atraso)) 
FROM prestadores 
WHERE online = true AND minutos_atraso > 0;

-- Não Logados
SELECT COUNT(*) FROM prestadores WHERE nao_logado = true;

-- Ociosos
SELECT COUNT(*) FROM prestadores 
WHERE online = true AND tempo_ocioso > (tempo_ocioso_esperado * 1.5);
```

---

## Notas Importantes

1. **Visão Geral vs Demais Tabs**: A tabela principal mostra apenas prestadores online. As abas Presença e Métricas podem incluir offline (Não Logados, Faltas).

2. **Ociosidade**: Definida como tempo sem serviço em deslocamento. Prestador parado na base ou em casa não conta como "ocioso" no sentido operacional.

3. **Gantt da Jornada**: Proporções aproximadas baseadas em tempo trabalhado, serviços, almoço e ocioso. Pode ser estimado no frontend ou calculado no backend.

4. **Score de Risco**: Útil para ordenação e destaque visual. Pode ser calculado no backend (job periódico) ou em tempo real no frontend.

5. **Alertas**: Limitar exibição (ex: top 10) para não sobrecarregar a tela.
