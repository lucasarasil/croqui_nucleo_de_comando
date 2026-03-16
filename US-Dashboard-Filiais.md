# User Story: Dashboard de Filiais

## Descrição
Como **supervisor operacional**, eu preciso visualizar a saúde operacional de cada filial com todas as métricas críticas, para entender onde estão os buracos da operação, comparar filiais rapidamente e tomar decisões estratégicas.

## Critérios de Aceitação

### Funcionalidades Principais
- [ ] Exibir grid de cards, um para cada filial
- [ ] Cada card deve mostrar todos os 14 KPIs principais
- [ ] Sinais vitais visíveis em cada card
- [ ] Modal de drill-down ao clicar em uma filial
- [ ] Cards com cores indicativas (crítico/atenção/ok)
- [ ] Score de saúde geral da filial

### KPIs e Métricas
- [ ] Todos os 14 KPIs devem ser calculados corretamente
- [ ] Sinais vitais devem ser atualizados em tempo real
- [ ] Modal deve mostrar lista de serviços e prestadores da filial

---

## KPIs por Filial (14 Métricas)

### 1. Serviços Críticos
**Descrição**: Quantidade de serviços críticos na filial.

**Cálculo**: Contagem de serviços da filial com:
- `status === 'critico'` OU
- `slaRestante < 30` minutos (apenas para tipos com SLA)

**Formato**: Número inteiro

**Cor**: Vermelho (`--ref-color-erro-700`)

**Backend**:
```sql
SELECT COUNT(*) as servicos_criticos
FROM servicos
WHERE filial_id = :filial_id
  AND (status = 'critico' 
       OR (sla_restante < 30 AND tipo NOT IN ('Pátio', 'Inadimplência')))
```

---

### 2. % SLA Cumprido
**Descrição**: Percentual médio de SLA cumprido na filial.

**Cálculo**:
- **EXCLUIR** serviços tipo `'Inadimplência'` e `'Pátio'`
- Para cada serviço:
  - Se `enderecoTag === 'casa'`: SLA máximo = 180 minutos
  - Se `enderecoTag !== 'casa'`: SLA máximo = 90 minutos
  - Percentual = `(slaRestante / slaMaximo) * 100`
- Média dos percentuais

**Formato**: Percentual com 1 decimal (ex: "85.3%")

**Cores**:
- `>= 90%`: Verde (`--ref-color-primary-700`)
- `>= 80%`: Amarelo (`--ref-color-attention-700`)
- `< 80%`: Vermelho (`--ref-color-erro-700`)

**Backend**:
```sql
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
  ) as sla_cumprido
FROM servicos
WHERE filial_id = :filial_id
  AND tipo NOT IN ('Inadimplência', 'Pátio')
  AND sla_restante IS NOT NULL
```

---

### 3. Prestadores Offline
**Descrição**: Quantidade de prestadores offline na filial.

**Cálculo**: Contagem de prestadores da filial com `online === false`

**Formato**: Número inteiro

**Cor**: Vermelho se `> 0`, cinza caso contrário

**Backend**:
```sql
SELECT COUNT(*) as prestadores_offline
FROM prestadores
WHERE filial_id = :filial_id
  AND online = false
```

---

### 4. Prestadores em Casa
**Descrição**: Quantidade de prestadores que estão em casa (deveriam estar na rua).

**Cálculo**: Contagem de prestadores da filial com `status === 'em-casa'`

**Formato**: Número inteiro

**Cor**: Amarelo se `> 0`, cinza caso contrário

**Backend**:
```sql
SELECT COUNT(*) as prestadores_em_casa
FROM prestadores
WHERE filial_id = :filial_id
  AND status = 'em-casa'
```

---

### 5. Prestadores Sem Login
**Descrição**: Quantidade de prestadores que não fizeram login hoje.

**Cálculo**: Prestadores da filial sem login no dia atual

**Formato**: Número inteiro

**Cor**: Vermelho se `> 0`, cinza caso contrário

**Backend**:
```sql
SELECT COUNT(*) as prestadores_sem_login
FROM prestadores
WHERE filial_id = :filial_id
  AND (ultimo_login IS NULL 
       OR DATE(ultimo_login) < CURRENT_DATE)
```

---

### 6. Serviços Sem Alocação
**Descrição**: Quantidade de serviços sem prestador alocado.

**Cálculo**: Contagem de serviços da filial com `prestador === null`

**Formato**: Número inteiro

**Cor**: Vermelho se `> 0`, cinza caso contrário

**Backend**:
```sql
SELECT COUNT(*) as servicos_sem_alocacao
FROM servicos
WHERE filial_id = :filial_id
  AND prestador_id IS NULL
  AND status NOT IN ('concluido', 'cancelado')
```

---

### 7. % Serviços Concluídos Hoje
**Descrição**: Percentual de serviços concluídos no dia atual.

**Cálculo**:
- Total de serviços concluídos hoje
- Total de serviços do dia (criados hoje)
- Percentual = `(concluidos / total) * 100`

**Formato**: Percentual inteiro (ex: "75%")

**Backend**:
```sql
SELECT 
  CASE 
    WHEN COUNT(*) FILTER (WHERE DATE(data_criacao) = CURRENT_DATE) > 0 THEN
      (COUNT(*) FILTER (WHERE status = 'concluido' AND DATE(data_conclusao) = CURRENT_DATE)::DECIMAL / 
       COUNT(*) FILTER (WHERE DATE(data_criacao) = CURRENT_DATE)) * 100
    ELSE 0
  END as servicos_concluidos_hoje_percent
FROM servicos
WHERE filial_id = :filial_id
  AND DATE(data_criacao) = CURRENT_DATE
```

---

### 8. Serviços com Risco de Atraso
**Descrição**: Quantidade de serviços com risco de atrasar (SLA < 60min ou criticidade alta).

**Cálculo**: Contagem de serviços da filial com:
- `slaRestante < 60` minutos (tipos com SLA) OU
- `criticidade >= 80`

**Formato**: Número inteiro

**Cor**: Amarelo se `> 0`, cinza caso contrário

**Backend**:
```sql
SELECT COUNT(*) as servicos_risco_atraso
FROM servicos
WHERE filial_id = :filial_id
  AND (
    (sla_restante < 60 AND tipo NOT IN ('Pátio', 'Inadimplência'))
    OR criticidade >= 80
  )
  AND status NOT IN ('concluido', 'cancelado')
```

---

### 9. Prestadores na Base
**Descrição**: Quantidade de prestadores que estão na base da filial.

**Cálculo**: Contagem de prestadores da filial com `distanciaBase < 1` km

**Formato**: Número inteiro

**Backend**:
```sql
SELECT COUNT(*) as prestadores_na_base
FROM prestadores
WHERE filial_id = :filial_id
  AND distancia_base < 1.0
  AND online = true
```

---

### 10. Prestadores Atrasados
**Descrição**: Quantidade de prestadores que estão atrasados (ex: tempo parado > 60min, aceites demora > 15min).

**Cálculo**: Contagem de prestadores da filial com:
- `tempoParado > 60` minutos OU
- `aceitesDemora > 15` minutos OU
- `inicioDemorando > 15` minutos

**Formato**: Número inteiro

**Cor**: Amarelo se `> 0`, cinza caso contrário

**Backend**:
```sql
SELECT COUNT(*) as prestadores_atrasados
FROM prestadores
WHERE filial_id = :filial_id
  AND (
    tempo_parado > 60
    OR aceites_demora > 15
    OR inicio_demorando > 15
  )
```

---

### 11. Serviços de Inadimplência Finalizados
**Descrição**: Quantidade de serviços de inadimplência finalizados no dia.

**Cálculo**: Contagem de serviços tipo `'Inadimplência'` concluídos hoje

**Formato**: Número inteiro

**Backend**:
```sql
SELECT COUNT(*) as servicos_inadimplencia_finalizados
FROM servicos
WHERE filial_id = :filial_id
  AND tipo = 'Inadimplência'
  AND status = 'concluido'
  AND DATE(data_conclusao) = CURRENT_DATE
```

---

### 12. Serviços de Apropriação Finalizados
**Descrição**: Quantidade de serviços de apropriação finalizados no dia.

**Cálculo**: Contagem de serviços tipo `'Apropriação'` concluídos hoje

**Formato**: Número inteiro

**Backend**:
```sql
SELECT COUNT(*) as servicos_apropriacao_finalizados
FROM servicos
WHERE filial_id = :filial_id
  AND tipo = 'Apropriação'
  AND status = 'concluido'
  AND DATE(data_conclusao) = CURRENT_DATE
```

---

### 13. Taxa de Sucesso (de Inadimplência na Filial)
**Descrição**: Percentual de sucesso em serviços de inadimplência.

**Cálculo**:
- Total de inadimplências concluídas com sucesso
- Total de inadimplências concluídas
- Percentual = `(sucesso / total) * 100`

**Formato**: Percentual com 1 decimal (ex: "68.5%")

**Cores**:
- `>= 80%`: Verde (`--ref-color-primary-700`)
- `>= 70%`: Amarelo (`--ref-color-attention-700`)
- `< 70%`: Vermelho (`--ref-color-erro-700`)

**Backend**:
```sql
SELECT 
  CASE 
    WHEN COUNT(*) FILTER (WHERE status = 'concluido') > 0 THEN
      (COUNT(*) FILTER (WHERE status = 'concluido' AND sucesso = true)::DECIMAL / 
       COUNT(*) FILTER (WHERE status = 'concluido')) * 100
    ELSE 0
  END as taxa_sucesso_inadimplencia
FROM servicos
WHERE filial_id = :filial_id
  AND tipo = 'Inadimplência'
  AND DATE(data_criacao) >= CURRENT_DATE - INTERVAL '30 days' -- ou período desejado
```

---

### 14. Motos Pátio Retiradas
**Descrição**: Quantidade de motos retiradas do pátio no dia.

**Cálculo**: Contagem de serviços tipo `'Pátio'` concluídos hoje

**Formato**: Número inteiro

**Backend**:
```sql
SELECT COUNT(*) as motos_patio_retiradas
FROM servicos
WHERE filial_id = :filial_id
  AND tipo = 'Pátio'
  AND status = 'concluido'
  AND DATE(data_conclusao) = CURRENT_DATE
```

---

## Sinais Vitais

Os sinais vitais são alertas visuais que aparecem no card da filial quando há problemas operacionais:

### 1. Sem Prestador Ativo Suficiente
**Condição**: `prestadoresAtivos < prestadoresIdeal * 0.8`

**Descrição**: Quando há menos de 80% dos prestadores ideais ativos.

**Backend**:
```sql
-- Verificar se prestadores_ativos < prestadores_ideal * 0.8
SELECT 
  CASE 
    WHEN prestadores_ativos < (prestadores_ideal * 0.8) THEN true
    ELSE false
  END as sem_prestador_suficiente
FROM filiais
WHERE id = :filial_id
```

---

### 2. Recolhimento Acumulando
**Condição**: `recolhimentoAcumulando === true`

**Descrição**: Quando há acúmulo de serviços de recolhimento (inadimplência).

**Backend**: Campo booleano ou cálculo baseado em:
- Quantidade de inadimplências pendentes > threshold
- Tempo médio de inadimplências pendentes > X dias

```sql
SELECT 
  CASE 
    WHEN COUNT(*) FILTER (WHERE tipo = 'Inadimplência' AND status != 'concluido') > 10 
         OR AVG(dias_em_inadimplencia) FILTER (WHERE tipo = 'Inadimplência' AND status != 'concluido') > 7
    THEN true
    ELSE false
  END as recolhimento_accumulando
FROM servicos
WHERE filial_id = :filial_id
```

---

### 3. Pátio Crescendo
**Condição**: `patioCrescendo === true`

**Descrição**: Quando o número de motos no pátio está aumentando.

**Backend**: Comparar quantidade atual vs. quantidade de X dias atrás:

```sql
SELECT 
  CASE 
    WHEN COUNT(*) FILTER (WHERE tipo = 'Pátio' AND status != 'concluido') > 
         (SELECT COUNT(*) FROM servicos 
          WHERE filial_id = :filial_id 
            AND tipo = 'Pátio' 
            AND status != 'concluido'
            AND DATE(data_criacao) = CURRENT_DATE - INTERVAL '7 days')
    THEN true
    ELSE false
  END as patio_crescendo
FROM servicos
WHERE filial_id = :filial_id
  AND tipo = 'Pátio'
```

---

### 4. Alta Inadimplência Não Atendida
**Condição**: `inadimplenciaAlta === true`

**Descrição**: Quando há muitos serviços de inadimplência sem atendimento.

**Backend**:
```sql
SELECT 
  CASE 
    WHEN COUNT(*) FILTER (WHERE tipo = 'Inadimplência' 
                            AND status NOT IN ('concluido', 'em-andamento')
                            AND dias_em_inadimplencia > 5) > 5
    THEN true
    ELSE false
  END as inadimplencia_alta
FROM servicos
WHERE filial_id = :filial_id
```

---

### 5. Fluxo de Rua Lento
**Condição**: `fluxoRuaLento === true`

**Descrição**: Quando há muito tempo parado acumulado entre prestadores.

**Backend**:
```sql
SELECT 
  CASE 
    WHEN AVG(tempo_parado) > 60 -- média de tempo parado > 60min
         OR COUNT(*) FILTER (WHERE tempo_parado > 90) > (COUNT(*) * 0.3) -- 30% com > 90min parado
    THEN true
    ELSE false
  END as fluxo_rua_lento
FROM prestadores
WHERE filial_id = :filial_id
  AND online = true
```

---

## Score de Saúde Geral

**Descrição**: Score geral da saúde operacional da filial (0-100).

**Cálculo**: Algoritmo ponderado considerando:
- % SLA cumprido (peso: 30%)
- Serviços críticos (peso: 25%)
- Prestadores offline/em casa (peso: 20%)
- Serviços sem alocação (peso: 15%)
- Sinais vitais (peso: 10%)

**Formato**: Número inteiro (0-100)

**Cores no Badge**:
- `>= 85`: Verde (`badge-success`)
- `>= 70`: Amarelo (`badge-warning`)
- `< 70`: Vermelho (`badge-critical`)

**Backend**: Função ou cálculo em aplicação:
```sql
-- Exemplo de cálculo (ajustar pesos conforme necessário)
SELECT 
  (
    (sla_cumprido * 0.30) +
    (GREATEST(0, 100 - (servicos_criticos * 5)) * 0.25) + -- penalizar críticos
    (GREATEST(0, 100 - ((prestadores_offline + prestadores_em_casa) * 3)) * 0.20) +
    (GREATEST(0, 100 - (servicos_sem_alocacao * 10)) * 0.15) +
    (CASE WHEN sinais_vitais_count = 0 THEN 100 ELSE 100 - (sinais_vitais_count * 20) END * 0.10)
  )::INTEGER as score_saude
FROM filiais_metrics
WHERE filial_id = :filial_id
```

---

## Modal de Drill-Down

Ao clicar em um card de filial, deve abrir um modal com:

### KPIs Resumidos
- % SLA Cumprido
- Serviços Críticos
- Prestadores (Ativos/Ideal)
- Prestadores na Base
- Prestadores Atrasados
- % Concluídos Hoje
- Inadimplência Finalizados
- Apropriação Finalizados
- Taxa Sucesso Inadimplência
- Motos Pátio Retiradas

### Lista de Serviços da Filial
Tabela com:
- ID
- Tipo
- Status
- SLA (ou dias em pátio/inadimplência)
- Prestador
- Criticidade

### Lista de Prestadores da Filial
Tabela com:
- Nome
- Status
- Online/Offline
- Serviços Pendentes
- Jornada Restante
- Localização (Em Casa/Em Rota/Atendimento)

### Ações
- Botão "Acionar Líder"
- Botão "Acionar Supervisor"

---

## Estrutura de Dados (Backend)

### Tabela: `filiais`

```sql
CREATE TABLE filiais (
  id VARCHAR(50) PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  cluster VARCHAR(100),
  prestadores_ideal INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### View ou Tabela Agregada: `filiais_metrics`

Recomendação: Criar uma view materializada ou tabela de métricas atualizada periodicamente:

```sql
CREATE MATERIALIZED VIEW filiais_metrics AS
SELECT 
  f.id as filial_id,
  f.nome as filial_nome,
  f.prestadores_ideal,
  
  -- KPIs calculados
  (SELECT COUNT(*) FROM servicos s 
   WHERE s.filial_id = f.id 
     AND (s.status = 'critico' OR (s.sla_restante < 30 AND s.tipo NOT IN ('Pátio', 'Inadimplência')))) as servicos_criticos,
  
  (SELECT COALESCE(AVG(
    CASE 
      WHEN s.endereco_tag = 'casa' THEN LEAST(100, GREATEST(0, (s.sla_restante / 180.0) * 100))
      ELSE LEAST(100, GREATEST(0, (s.sla_restante / 90.0) * 100))
    END), 0)
   FROM servicos s
   WHERE s.filial_id = f.id 
     AND s.tipo NOT IN ('Inadimplência', 'Pátio')
     AND s.sla_restante IS NOT NULL) as sla_cumprido,
  
  (SELECT COUNT(*) FROM prestadores p 
   WHERE p.filial_id = f.id AND p.online = false) as prestadores_offline,
  
  (SELECT COUNT(*) FROM prestadores p 
   WHERE p.filial_id = f.id AND p.status = 'em-casa') as prestadores_em_casa,
  
  (SELECT COUNT(*) FROM prestadores p 
   WHERE p.filial_id = f.id 
     AND (p.ultimo_login IS NULL OR DATE(p.ultimo_login) < CURRENT_DATE)) as prestadores_sem_login,
  
  (SELECT COUNT(*) FROM servicos s 
   WHERE s.filial_id = f.id 
     AND s.prestador_id IS NULL 
     AND s.status NOT IN ('concluido', 'cancelado')) as servicos_sem_alocacao,
  
  (SELECT COUNT(*) FROM prestadores p 
   WHERE p.filial_id = f.id AND p.online = true) as prestadores_ativos,
  
  (SELECT COUNT(*) FROM prestadores p 
   WHERE p.filial_id = f.id 
     AND p.distancia_base < 1.0 
     AND p.online = true) as prestadores_na_base,
  
  (SELECT COUNT(*) FROM prestadores p 
   WHERE p.filial_id = f.id 
     AND (p.tempo_parado > 60 OR p.aceites_demora > 15 OR p.inicio_demorando > 15)) as prestadores_atrasados,
  
  (SELECT COUNT(*) FROM servicos s 
   WHERE s.filial_id = f.id 
     AND s.tipo = 'Inadimplência'
     AND s.status = 'concluido'
     AND DATE(s.data_conclusao) = CURRENT_DATE) as servicos_inadimplencia_finalizados,
  
  (SELECT COUNT(*) FROM servicos s 
   WHERE s.filial_id = f.id 
     AND s.tipo = 'Apropriação'
     AND s.status = 'concluido'
     AND DATE(s.data_conclusao) = CURRENT_DATE) as servicos_apropriacao_finalizados,
  
  (SELECT COUNT(*) FROM servicos s 
   WHERE s.filial_id = f.id 
     AND s.tipo = 'Pátio'
     AND s.status = 'concluido'
     AND DATE(s.data_conclusao) = CURRENT_DATE) as motos_patio_retiradas,
  
  -- Sinais vitais (calculados)
  (SELECT CASE 
     WHEN COUNT(*) FILTER (WHERE tipo = 'Inadimplência' AND status != 'concluido') > 10 
          OR AVG(dias_em_inadimplencia) FILTER (WHERE tipo = 'Inadimplência' AND status != 'concluido') > 7
     THEN true ELSE false END
   FROM servicos WHERE filial_id = f.id) as recolhimento_acumulando,
  
  (SELECT CASE 
     WHEN COUNT(*) FILTER (WHERE tipo = 'Pátio' AND status != 'concluido') > 
          (SELECT COUNT(*) FROM servicos 
           WHERE filial_id = f.id AND tipo = 'Pátio' AND status != 'concluido'
             AND DATE(data_criacao) = CURRENT_DATE - INTERVAL '7 days')
     THEN true ELSE false END
   FROM servicos WHERE filial_id = f.id) as patio_crescendo,
  
  (SELECT CASE 
     WHEN COUNT(*) FILTER (WHERE tipo = 'Inadimplência' 
                             AND status NOT IN ('concluido', 'em-andamento')
                             AND dias_em_inadimplencia > 5) > 5
     THEN true ELSE false END
   FROM servicos WHERE filial_id = f.id) as inadimplencia_alta,
  
  (SELECT CASE 
     WHEN AVG(tempo_parado) > 60 
          OR COUNT(*) FILTER (WHERE tempo_parado > 90) > (COUNT(*) * 0.3)
     THEN true ELSE false END
   FROM prestadores WHERE filial_id = f.id AND online = true) as fluxo_rua_lento,
  
  -- Score de saúde (calculado)
  -- (cálculo complexo, implementar em aplicação ou função)
  
  CURRENT_TIMESTAMP as ultima_atualizacao
FROM filiais f;

-- Índices
CREATE INDEX idx_filiais_metrics_filial ON filiais_metrics(filial_id);
```

**Atualização**: Refresh da view materializada a cada 30 segundos - 1 minuto via job/cron.

---

## Considerações Técnicas para Backend

### 1. Performance
- **View Materializada**: Usar para agregar métricas e evitar cálculos pesados a cada requisição
- **Cache**: Cachear métricas por filial (TTL: 30-60 segundos)
- **Índices**: Criar índices em todas as colunas usadas para filtros e joins

### 2. Tempo Real
- **WebSockets ou Polling**: Atualizar métricas em tempo real
- **Atualização Incremental**: Atualizar apenas filiais que tiveram mudanças

### 3. Agregações
- **Pre-calcular**: Calcular métricas agregadas periodicamente (ex: a cada 30s)
- **Batch Updates**: Atualizar múltiplas filiais em batch para melhor performance

### 4. Sinais Vitais
- **Thresholds Configuráveis**: Permitir configurar thresholds para cada sinal vital
- **Histórico**: Considerar manter histórico de sinais vitais para análise de tendências

### 5. Score de Saúde
- **Algoritmo Configurável**: Permitir ajustar pesos do algoritmo de score
- **Histórico**: Manter histórico de scores para análise de evolução

### 6. Drill-Down
- **Lazy Loading**: Carregar serviços e prestadores apenas quando modal for aberto
- **Paginação**: Implementar paginação nas listas do modal se houver muitos itens

### 7. Comparação entre Filiais
- **Ordenação**: Permitir ordenar filiais por qualquer KPI
- **Filtros**: Permitir filtrar filiais por cluster, região, etc.

---

## Exemplos de Queries

### Query Principal (Lista de Filiais com Métricas)
```sql
SELECT 
  f.id,
  f.nome,
  f.cluster,
  fm.*,
  -- Calcular score de saúde
  (
    (fm.sla_cumprido * 0.30) +
    (GREATEST(0, 100 - (fm.servicos_criticos * 5)) * 0.25) +
    (GREATEST(0, 100 - ((fm.prestadores_offline + fm.prestadores_em_casa) * 3)) * 0.20) +
    (GREATEST(0, 100 - (fm.servicos_sem_alocacao * 10)) * 0.15) +
    (CASE 
       WHEN (fm.recolhimento_acumulando::int + 
             fm.patio_crescendo::int + 
             fm.inadimplencia_alta::int + 
             fm.fluxo_rua_lento::int) = 0 
       THEN 100 
       ELSE 100 - ((fm.recolhimento_acumulando::int + 
                    fm.patio_crescendo::int + 
                    fm.inadimplencia_alta::int + 
                    fm.fluxo_rua_lento::int) * 20) 
     END * 0.10)
  )::INTEGER as score_saude
FROM filiais f
LEFT JOIN filiais_metrics fm ON f.id = fm.filial_id
ORDER BY fm.servicos_criticos DESC, fm.sla_cumprido ASC;
```

### Query Drill-Down (Serviços da Filial)
```sql
SELECT 
  s.id,
  s.tipo,
  s.status,
  s.criticidade,
  CASE 
    WHEN s.tipo = 'Pátio' THEN CONCAT(s.dias_em_patio, ' dias em pátio')
    WHEN s.tipo = 'Inadimplência' THEN CONCAT(s.dias_em_inadimplencia, ' dias em inadimplência')
    ELSE CONCAT(s.sla_restante, 'min')
  END as sla_display,
  p.nome as prestador_nome
FROM servicos s
LEFT JOIN prestadores p ON s.prestador_id = p.id
WHERE s.filial_id = :filial_id
  AND s.status NOT IN ('concluido', 'cancelado')
ORDER BY s.criticidade DESC;
```

### Query Drill-Down (Prestadores da Filial)
```sql
SELECT 
  p.id,
  p.nome,
  p.status,
  p.online,
  p.servicos_pendentes,
  p.jornada_restante,
  p.tempo_parado
FROM prestadores p
WHERE p.filial_id = :filial_id
ORDER BY p.tempo_parado DESC, p.servicos_pendentes DESC;
```

---

## Notas Importantes

1. **Agregações**: Todas as métricas são agregações de dados de serviços e prestadores. Recomenda-se usar views materializadas ou cache.

2. **Performance**: Cálculos agregados podem ser pesados. Considerar atualização assíncrona e cache.

3. **Sinais Vitais**: São cálculos booleanos baseados em thresholds. Podem ser configuráveis via parâmetros.

4. **Score de Saúde**: Algoritmo complexo que combina múltiplas métricas. Deve ser calculado e armazenado, não calculado em tempo real a cada requisição.

5. **Tempo Real**: Métricas devem ser atualizadas frequentemente (30s-1min) para manter dados atualizados.

6. **Particularidades**:
   - SLA não se aplica a Pátio e Inadimplência
   - Prestadores na base: distância < 1km
   - Prestadores atrasados: múltiplos critérios (tempo parado, aceites demora, início demorando)






