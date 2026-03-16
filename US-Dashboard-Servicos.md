# User Story: Dashboard de Serviços

## Descrição
Como **operador de rua**, eu preciso visualizar todos os serviços em andamento com suas métricas operacionais críticas, para identificar quais serviços vão estourar primeiro, quem precisa de ação imediata e onde há gargalos na operação.

## Critérios de Aceitação

### Funcionalidades Principais
- [ ] Exibir KPIs de resumo no topo da tela
- [ ] Tabela sortable com todas as métricas de serviços
- [ ] Filtros rápidos para diferentes cenários operacionais
- [ ] Painel lateral de detalhes ao clicar em um serviço
- [ ] Cards expandidos com informações adicionais
- [ ] Ordenação por qualquer coluna da tabela

### KPIs e Métricas
- [ ] Todos os KPIs devem ser calculados corretamente
- [ ] SLA Restante deve exibir dias para Pátio/Inadimplência e minutos para outros
- [ ] Criticidade deve ser calculada e exibida corretamente
- [ ] Tempos devem ser atualizados em tempo real

---

## KPIs de Resumo

### 1. Serviços Críticos
**Descrição**: Quantidade total de serviços críticos no momento.

**Cálculo**:
- Serviços com `status === 'critico'` OU
- Serviços com `slaRestante < 30` minutos (apenas para tipos que têm SLA)

**Formato**: Número inteiro

**Cor**: Vermelho (`--ref-color-erro-700`)

**Backend**:
```sql
SELECT COUNT(*) 
FROM servicos 
WHERE status = 'critico' 
   OR (sla_restante < 30 AND tipo NOT IN ('Pátio', 'Inadimplência'))
```

---

### 2. SLA Médio
**Descrição**: Percentual médio de SLA restante em relação ao SLA máximo.

**Cálculo**:
- **EXCLUIR** serviços do tipo `'Inadimplência'` e `'Pátio'` do cálculo
- Para cada serviço:
  - Se `enderecoTag === 'casa'`: SLA máximo = 180 minutos
  - Se `enderecoTag !== 'casa'`: SLA máximo = 90 minutos
  - Percentual = `(slaRestante / slaMaximo) * 100`
  - Limitar entre 0 e 100%
- Média = `soma(percentuais) / quantidade_servicos`

**Formato**: Percentual (ex: "85%")

**Backend**:
```sql
SELECT 
  AVG(
    CASE 
      WHEN endereco_tag = 'casa' THEN 
        LEAST(100, GREATEST(0, (sla_restante / 180.0) * 100))
      ELSE 
        LEAST(100, GREATEST(0, (sla_restante / 90.0) * 100))
    END
  ) as sla_medio
FROM servicos
WHERE tipo NOT IN ('Inadimplência', 'Pátio')
```

---

### 3. Apropriações
**Descrição**: Quantidade total de apropriações realizadas.

**Formato**: Número inteiro (ex: "632")

**Backend**: 
- Campo direto ou contagem de apropriações do dia
- Pode ser um contador agregado ou campo calculado

---

### 4. Motos em Pátio
**Descrição**: Quantidade total de motos atualmente no pátio.

**Formato**: Número inteiro (ex: "367")

**Backend**:
- Contagem de serviços tipo "Pátio" ativos OU
- Contagem de veículos na tabela de pátio

---

## Métricas da Tabela

A tabela deve exibir as seguintes colunas (todas sortables, exceto "Ações"):

### 1. Criticidade
**Descrição**: Score de criticidade do serviço (0-100).

**Cálculo**: Campo calculado baseado em múltiplos fatores:
- SLA restante
- Tempo no status
- Distância até o serviço
- Status do prestador
- Tipo de serviço

**Formato**: Número inteiro (0-100)

**Cores**:
- `>= 90`: Vermelho (`--ref-color-erro-700`)
- `>= 70`: Amarelo (`--ref-color-attention-700`)
- `< 70`: Cinza (`--sys-color-content-primary`)

**Backend**: Campo calculado ou função que retorna o score

---

### 2. Tipo de Serviço
**Descrição**: Tipo do serviço.

**Valores possíveis**:
- `'Pátio'`
- `'Inadimplência'`
- `'Suporte de Rua'`
- Outros tipos conforme necessário

**Formato**: String

**Backend**: Campo direto da tabela de serviços

---

### 3. Filial
**Descrição**: Nome da filial responsável pelo serviço.

**Formato**: String (ex: "São Paulo Centro")

**Largura mínima**: 200px (coluna mais larga)

**Backend**: JOIN com tabela de filiais

---

### 4. Status
**Descrição**: Status atual do serviço.

**Valores possíveis**:
- `'nao-encaminhado'` → Badge amarelo
- `'nao-aceito'` → Badge amarelo
- `'em-andamento'` → Badge azul
- `'parado'` → Badge amarelo
- `'critico'` → Badge vermelho

**Formato**: Badge colorido conforme status

**Backend**: Campo direto da tabela de serviços

---

### 5. Tempo no Status
**Descrição**: Tempo que o serviço está no status atual (em minutos).

**Cálculo**:
- Baseado no status atual:
  - `'nao-encaminhado'` ou `'nao-aceito'` ou `'parado'` ou `'critico'`: usar `tempoAteAceite`
  - `'em-andamento'`: usar `tempoAtendimento` ou `tempoDeslocamento`

**Formato**: Número inteiro + "min" (ex: "45min")

**Backend**: Campo calculado ou timestamp da última mudança de status

---

### 6. Tempo até Aceite
**Descrição**: Tempo decorrido até o prestador aceitar o serviço (em minutos).

**Formato**: Número inteiro + "min" (ex: "12min")

**Backend**: Diferença entre `data_aceite` e `data_criacao` (em minutos)

---

### 7. Tempo de Deslocamento
**Descrição**: Tempo de deslocamento do prestador até o serviço (em minutos).

**Formato**: Número inteiro + "min" (ex: "30min")

**Backend**: Campo direto ou calculado baseado em distância/velocidade

---

### 8. Tempo de Atendimento
**Descrição**: Tempo de atendimento do serviço (em minutos).

**Formato**: Número inteiro + "min" (ex: "60min")

**Backend**: Campo direto ou diferença entre `data_fim` e `data_inicio_atendimento`

---

### 9. Distância até Base
**Descrição**: Distância do prestador até a base da filial (em km).

**Formato**: Decimal com 1 casa (ex: "8.5km") ou metros se < 1km (ex: "850m")

**Backend**: Cálculo de distância geográfica entre coordenadas

---

### 10. Distância até Serviço
**Descrição**: Distância do prestador até o local do serviço (em km).

**Formato**: Decimal com 1 casa (ex: "12.3km") ou metros se < 1km

**Backend**: Cálculo de distância geográfica entre coordenadas

---

### 11. SLA Restante ⚠️ PARTICULARIDADE
**Descrição**: Tempo restante de SLA ou dias em pátio/inadimplência.

**Regras Especiais**:
- **Para tipo `'Pátio'`**: Exibir `"X dias em pátio"` (usar campo `diasEmPatio`)
- **Para tipo `'Inadimplência'`**: Exibir `"X dias em inadimplência"` (usar campo `diasEmInadimplencia`)
- **Para outros tipos**: Exibir `"Xmin"` (usar campo `slaRestante` em minutos)

**Cores** (apenas para tipos com SLA em minutos):
- `< 15min`: Vermelho (`--ref-color-erro-700`)
- `< 60min`: Amarelo (`--ref-color-attention-700`)
- `>= 60min`: Verde (`--ref-color-primary-700`)

**Backend**:
```sql
SELECT 
  CASE 
    WHEN tipo = 'Pátio' THEN CONCAT(dias_em_patio, ' dias em pátio')
    WHEN tipo = 'Inadimplência' THEN CONCAT(dias_em_inadimplencia, ' dias em inadimplência')
    ELSE CONCAT(sla_restante, 'min')
  END as sla_display,
  sla_restante,
  tipo
FROM servicos
```

**Campos necessários**:
- `sla_restante` (INTEGER, minutos)
- `dias_em_patio` (INTEGER, dias) - apenas para tipo Pátio
- `dias_em_inadimplencia` (INTEGER, dias) - apenas para tipo Inadimplência

---

### 12. Prestador
**Descrição**: Nome do prestador alocado ao serviço.

**Formato**: String ou "Sem prestador" se `prestador === null`

**Backend**: JOIN com tabela de prestadores

---

### 13. Ações
**Descrição**: Botão "Detalhes" que abre o painel lateral.

**Formato**: Botão não sortable

---

## Filtros Rápidos

### 1. Todos
**Descrição**: Mostra todos os serviços sem filtro.

**Backend**: Sem filtro aplicado

---

### 2. Críticos
**Descrição**: Serviços críticos.

**Filtro**:
- `status === 'critico'` OU
- `criticidade >= 90`

**Backend**:
```sql
WHERE status = 'critico' OR criticidade >= 90
```

---

### 3. Em Atraso
**Descrição**: Serviços com SLA restante < 30 minutos.

**Filtro**: `slaRestante < 30` (apenas para tipos com SLA)

**Backend**:
```sql
WHERE sla_restante < 30 AND tipo NOT IN ('Pátio', 'Inadimplência')
```

---

### 4. Sem Prestador Alocado
**Descrição**: Serviços sem prestador atribuído.

**Filtro**: `prestador === null`

**Backend**:
```sql
WHERE prestador_id IS NULL
```

---

### 5. Prestador na Base
**Descrição**: Serviços com prestador na base (distância < 1km).

**Filtro**: `prestador !== null AND distanciaBase < 1`

**Backend**:
```sql
WHERE prestador_id IS NOT NULL AND distancia_base < 1.0
```

---

### 6. Prestador em Casa
**Descrição**: Serviços com prestador em casa.

**Filtro**: `prestadorEmCasa === true`

**Backend**:
```sql
WHERE prestador_em_casa = true
```

---

### 7. Serviços Encaminhados
**Descrição**: Serviços que foram encaminhados mas ainda não aceitos ou em andamento.

**Filtro**: `status === 'nao-aceito' OR status === 'em-andamento'`

**Backend**:
```sql
WHERE status IN ('nao-aceito', 'em-andamento')
```

---

### 8. Iniciado Atendimento
**Descrição**: Serviços que iniciaram atendimento.

**Filtro**: `status === 'em-andamento' AND tempoAteInicio > 0`

**Backend**:
```sql
WHERE status = 'em-andamento' AND tempo_ate_inicio > 0
```

---

### 9. Em Deslocamento
**Descrição**: Serviços com prestador em deslocamento.

**Filtro**: `status === 'em-andamento' AND tempoAteInicio > 0 AND distanciaCliente > 0`

**Backend**:
```sql
WHERE status = 'em-andamento' 
  AND tempo_ate_inicio > 0 
  AND distancia_servico > 0
```

---

## Ordenação

A tabela deve permitir ordenação por qualquer coluna (exceto "Ações"):

**Colunas sortables**:
- Criticidade
- Tipo
- Filial
- Status
- Tempo no Status
- Tempo até Aceite
- Tempo Deslocamento
- Tempo Atendimento
- Dist. até Base
- Dist. até Serviço
- SLA Restante (ordenar por valor numérico, não pelo texto exibido)

**Backend**: 
- Parâmetros: `sort_by` e `sort_order` (ASC/DESC)
- Aplicar ORDER BY dinâmico na query

---

## Painel Lateral de Detalhes

Ao clicar em "Detalhes", deve abrir um painel lateral com:

### Informações Básicas
- ID do Serviço
- Tipo
- Status
- Filial
- Endereço
- Tag do Endereço (rua/casa/satélite/pernoite/cadastro)

### SLA e Tempos
- **SLA Restante** (ou "Dias em Pátio"/"Dias em Inadimplência" conforme tipo)
- Tempo até Aceite
- Tempo de Deslocamento
- Tempo de Atendimento
- Tempo no Status

### Distâncias
- Distância até Base
- Distância até Serviço

### Prestador
- Nome do Prestador (ou "Sem prestador")
- Status do Prestador (Online/Offline)
- Prestador em Casa (Sim/Não)

### Indicadores
- Rota Contrária (Sim/Não)
- Prestador Offline (se aplicável)

---

## Estrutura de Dados (Backend)

### Tabela: `servicos`

```sql
CREATE TABLE servicos (
  id VARCHAR(50) PRIMARY KEY,
  tipo VARCHAR(50) NOT NULL, -- 'Pátio', 'Inadimplência', 'Suporte de Rua', etc.
  status VARCHAR(50) NOT NULL, -- 'nao-encaminhado', 'nao-aceito', 'em-andamento', 'parado', 'critico'
  sla_restante INTEGER, -- minutos (NULL para Pátio/Inadimplência)
  dias_em_patio INTEGER, -- dias (apenas para tipo 'Pátio')
  dias_em_inadimplencia INTEGER, -- dias (apenas para tipo 'Inadimplência')
  prestador_id VARCHAR(50) NULL,
  prestador_nome VARCHAR(255) NULL,
  prestador_offline BOOLEAN DEFAULT false,
  prestador_em_casa BOOLEAN DEFAULT false,
  filial_id VARCHAR(50) NOT NULL,
  filial_nome VARCHAR(255) NOT NULL,
  endereco TEXT NOT NULL,
  endereco_tag VARCHAR(50), -- 'rua', 'casa', 'satelite', 'pernoite', 'cadastro'
  criticidade INTEGER NOT NULL, -- 0-100
  tempo_ate_aceite INTEGER DEFAULT 0, -- minutos
  tempo_deslocamento INTEGER DEFAULT 0, -- minutos
  tempo_atendimento INTEGER DEFAULT 0, -- minutos
  rota_contraria BOOLEAN DEFAULT false,
  distancia_base DECIMAL(10,2), -- km
  distancia_servico DECIMAL(10,2), -- km (anteriormente distancia_cliente)
  data_criacao TIMESTAMP NOT NULL,
  data_aceite TIMESTAMP NULL,
  data_inicio_deslocamento TIMESTAMP NULL,
  data_inicio_atendimento TIMESTAMP NULL,
  data_ultima_mudanca_status TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para performance
CREATE INDEX idx_servicos_status ON servicos(status);
CREATE INDEX idx_servicos_tipo ON servicos(tipo);
CREATE INDEX idx_servicos_filial ON servicos(filial_id);
CREATE INDEX idx_servicos_prestador ON servicos(prestador_id);
CREATE INDEX idx_servicos_criticidade ON servicos(criticidade);
CREATE INDEX idx_servicos_sla_restante ON servicos(sla_restante);
```

### Campos Calculados (Backend deve calcular)

#### Tempo no Status
```sql
-- Calcular baseado no status atual e timestamps
CASE 
  WHEN status IN ('nao-encaminhado', 'nao-aceito', 'parado', 'critico') 
    THEN EXTRACT(EPOCH FROM (NOW() - data_criacao)) / 60
  WHEN status = 'em-andamento' 
    THEN COALESCE(tempo_atendimento, tempo_deslocamento, 0)
  ELSE 0
END as tempo_no_status
```

#### Criticidade
- Função complexa que considera múltiplos fatores
- Pode ser calculada em tempo real ou atualizada periodicamente
- Recomendação: Campo calculado com trigger ou job periódico

---

## Considerações Técnicas para Backend

### 1. Performance
- **Paginação**: Implementar paginação na tabela (ex: 50 serviços por página)
- **Índices**: Criar índices nas colunas usadas para filtros e ordenação
- **Cache**: Considerar cache para KPIs de resumo (atualizar a cada 30s-1min)

### 2. Tempo Real
- **WebSockets ou Polling**: Atualizar dados em tempo real (recomendado: a cada 30 segundos)
- **Atualização Incremental**: Atualizar apenas serviços que mudaram

### 3. Cálculo de Distâncias
- **Geolocalização**: Usar coordenadas GPS para calcular distâncias
- **API de Mapas**: Considerar usar Google Maps API ou similar para distâncias reais
- **Cache**: Cachear distâncias calculadas (atualizar quando prestador se move)

### 4. SLA Restante
- **Cálculo Dinâmico**: Calcular em tempo real baseado em timestamps
- **Timezone**: Considerar timezone da filial
- **Particularidades**: 
  - Pátio e Inadimplência não têm SLA em minutos, apenas dias
  - Dias devem ser calculados desde a data de entrada no pátio/inadimplência

### 5. Criticidade
- **Algoritmo**: Definir algoritmo de cálculo (ex: weighted score)
- **Fatores a considerar**:
  - SLA restante (peso alto)
  - Tempo no status (peso médio)
  - Distância até serviço (peso baixo)
  - Status do prestador (peso médio)
  - Tipo de serviço (peso variável)

### 6. Filtros Combinados
- **Suporte a múltiplos filtros**: Permitir combinar filtros (ex: Críticos + Sem Prestador)
- **Performance**: Otimizar queries para filtros combinados

### 7. Ordenação
- **Múltiplas colunas**: Permitir ordenação por múltiplas colunas (ex: criticidade DESC, sla_restante ASC)
- **NULL handling**: Definir comportamento para valores NULL na ordenação

---

## Exemplos de Queries

### Query Principal (Lista de Serviços)
```sql
SELECT 
  s.id,
  s.tipo,
  s.status,
  s.criticidade,
  s.sla_restante,
  s.dias_em_patio,
  s.dias_em_inadimplencia,
  s.tempo_ate_aceite,
  s.tempo_deslocamento,
  s.tempo_atendimento,
  s.distancia_base,
  s.distancia_servico,
  s.endereco,
  s.endereco_tag,
  s.rota_contraria,
  s.prestador_offline,
  s.prestador_em_casa,
  p.nome as prestador_nome,
  f.nome as filial_nome,
  -- Tempo no status calculado
  CASE 
    WHEN s.status IN ('nao-encaminhado', 'nao-aceito', 'parado', 'critico') 
      THEN EXTRACT(EPOCH FROM (NOW() - s.data_criacao)) / 60
    WHEN s.status = 'em-andamento' 
      THEN COALESCE(s.tempo_atendimento, s.tempo_deslocamento, 0)
    ELSE 0
  END as tempo_no_status
FROM servicos s
LEFT JOIN prestadores p ON s.prestador_id = p.id
LEFT JOIN filiais f ON s.filial_id = f.id
WHERE s.status != 'concluido' -- ou filtro dinâmico
ORDER BY s.criticidade DESC, s.sla_restante ASC
LIMIT 50 OFFSET 0;
```

### Query KPIs
```sql
-- Serviços Críticos
SELECT COUNT(*) as total_criticos
FROM servicos
WHERE status = 'critico' 
   OR (sla_restante < 30 AND tipo NOT IN ('Pátio', 'Inadimplência'));

-- SLA Médio
SELECT 
  COALESCE(
    AVG(
      CASE 
        WHEN endereco_tag = 'casa' THEN 
          LEAST(100, GREATEST(0, (sla_restante / 180.0) * 100))
        ELSE 
          LEAST(100, GREATEST(0, (sla_restante / 90.0) * 100))
      END
    ),
    0
  ) as sla_medio
FROM servicos
WHERE tipo NOT IN ('Inadimplência', 'Pátio')
  AND sla_restante IS NOT NULL;
```

---

## Notas Importantes

1. **SLA Restante**: Para tipos "Pátio" e "Inadimplência", o campo `sla_restante` deve ser NULL e usar `dias_em_patio` ou `dias_em_inadimplencia` respectivamente.

2. **Criticidade**: Campo essencial para ordenação padrão. Deve ser calculado e mantido atualizado.

3. **Tempo no Status**: Campo calculado dinamicamente baseado no status atual e timestamps.

4. **Distâncias**: Devem ser calculadas em tempo real baseadas na localização atual do prestador.

5. **Filtros**: Todos os filtros devem funcionar em conjunto com a ordenação.

6. **Performance**: Considerar implementar materialized views ou cache para KPIs que são calculados sobre todo o dataset.






