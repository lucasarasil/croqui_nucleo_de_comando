// Dados Mockados para Dashboards Operacionais

// #region agent log
fetch('http://127.0.0.1:7242/ingest/3ac7d610-ed9d-4838-8c88-e39c5d1bbd98',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'data.js:3',message:'data.js iniciando execução',data:{timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion

var mockData = {
  // Serviços
  servicos: [
    {
      id: 'SRV-001',
      tipo: 'Pátio',
      status: 'critico',
      slaRestante: 15, // minutos
      diasEmPatio: 5,
      prestador: null,
      prestadorNome: null,
      prestadorOffline: false,
      filial: 'SP-001',
      filialNome: 'São Paulo Centro',
      endereco: 'Rua das Flores, 123',
      enderecoTag: 'rua',
      criticidade: 95,
      tempoAteAceite: 45,
      tempoAteInicio: 0,
      tempoDeslocamento: 0,
      tempoAtendimento: 0,
      rotaContraria: true,
      distanciaBase: 8.5,
      distanciaCliente: 12.3,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-002',
      tipo: 'Inadimplência',
      status: 'em-andamento',
      slaRestante: 45,
      diasEmInadimplencia: 7,
      prestador: 'PREST-015',
      prestadorNome: 'João Silva',
      prestadorOffline: false,
      filial: 'SP-002',
      filialNome: 'São Paulo Zona Norte',
      endereco: 'Av. Paulista, 1000',
      enderecoTag: 'casa',
      criticidade: 75,
      tempoAteAceite: 5,
      tempoAteInicio: 15,
      tempoDeslocamento: 20,
      tempoAtendimento: 25,
      rotaContraria: false,
      distanciaBase: 5.2,
      distanciaCliente: 3.1,
      prestadorEmCasa: false,
      tempoDeslocamento: 0,
      tempoAtendimento: 0
    },
    {
      id: 'SRV-004',
      tipo: 'Suporte de Rua',
      status: 'parado',
      slaRestante: 30,
      prestador: 'PREST-023',
      prestadorNome: 'Maria Santos',
      prestadorOffline: true,
      filial: 'SP-001',
      filialNome: 'São Paulo Centro',
      endereco: 'Rua Augusta, 200',
      enderecoTag: 'rua',
      criticidade: 85,
      tempoAteAceite: 10,
      tempoAteInicio: 20,
      tempoDeslocamento: 15,
      tempoAtendimento: 0,
      rotaContraria: false,
      distanciaBase: 2.1,
      distanciaCliente: 4.5,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-005',
      tipo: 'Pátio',
      status: 'nao-aceito',
      slaRestante: 60,
      diasEmPatio: 3,
      prestador: 'PREST-008',
      prestadorNome: 'Carlos Oliveira',
      prestadorOffline: false,
      filial: 'SP-003',
      filialNome: 'São Paulo Zona Sul',
      endereco: 'Rua dos Três Irmãos, 350',
      enderecoTag: 'pernoite',
      criticidade: 70,
      tempoAteAceite: 35,
      tempoAteInicio: 0,
      tempoDeslocamento: 0,
      tempoAtendimento: 0,
      rotaContraria: true,
      distanciaBase: 10.2,
      distanciaCliente: 18.7,
      prestadorEmCasa: true
    },
    {
      id: 'SRV-006',
      tipo: 'Inadimplência',
      status: 'em-andamento',
      slaRestante: 90,
      diasEmInadimplencia: 10,
      prestador: 'PREST-012',
      prestadorNome: 'Ana Costa',
      prestadorOffline: false,
      filial: 'SP-002',
      filialNome: 'São Paulo Zona Norte',
      endereco: 'Av. Faria Lima, 2000',
      enderecoTag: 'casa',
      criticidade: 50,
      tempoAteAceite: 8,
      tempoAteInicio: 12,
      tempoDeslocamento: 18,
      tempoAtendimento: 30,
      rotaContraria: false,
      distanciaBase: 6.5,
      distanciaCliente: 2.8,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-008',
      tipo: 'Suporte de Rua',
      status: 'nao-encaminhado',
      slaRestante: 150,
      prestador: null,
      prestadorNome: null,
      prestadorOffline: false,
      filial: 'SP-001',
      filialNome: 'São Paulo Centro',
      endereco: 'Rua Consolação, 1500',
      enderecoTag: 'casa',
      criticidade: 40,
      tempoAteAceite: 0,
      tempoAteInicio: 0,
      tempoDeslocamento: 0,
      tempoAtendimento: 0,
      rotaContraria: false,
      distanciaBase: 7.8,
      distanciaCliente: 0,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-009',
      tipo: 'Pátio',
      status: 'parado',
      slaRestante: 25,
      diasEmPatio: 8,
      prestador: 'PREST-005',
      prestadorNome: 'Fernanda Lima',
      prestadorOffline: false,
      filial: 'SP-003',
      filialNome: 'São Paulo Zona Sul',
      endereco: 'Av. Ibirapuera, 3000',
      enderecoTag: 'satelite',
      criticidade: 80,
      tempoAteAceite: 12,
      tempoAteInicio: 25,
      tempoDeslocamento: 30,
      tempoAtendimento: 0,
      rotaContraria: true,
      distanciaBase: 12.5,
      distanciaCliente: 9.2,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-010',
      tipo: 'Inadimplência',
      status: 'em-andamento',
      slaRestante: 75,
      diasEmInadimplencia: 12,
      prestador: 'PREST-031',
      prestadorNome: 'Roberto Souza',
      prestadorOffline: false,
      filial: 'SP-002',
      filialNome: 'São Paulo Zona Norte',
      endereco: 'Rua Haddock Lobo, 600',
      enderecoTag: 'rua',
      criticidade: 55,
      tempoAteAceite: 6,
      tempoAteInicio: 10,
      tempoDeslocamento: 12,
      tempoAtendimento: 45,
      rotaContraria: false,
      distanciaBase: 3.9,
      distanciaCliente: 2.1,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-012',
      tipo: 'Pátio',
      status: 'critico',
      slaRestante: 8,
      diasEmPatio: 15,
      prestador: 'PREST-007',
      prestadorNome: 'Marcos Rocha',
      prestadorOffline: true,
      filial: 'SP-001',
      filialNome: 'São Paulo Centro',
      endereco: 'Rua Bela Cintra, 900',
      enderecoTag: 'pernoite',
      criticidade: 99,
      tempoAteAceite: 2,
      tempoAteInicio: 5,
      tempoDeslocamento: 0,
      tempoAtendimento: 0,
      rotaContraria: true,
      distanciaBase: 1.8,
      distanciaCliente: 6.7,
      prestadorEmCasa: true
    },
    {
      id: 'SRV-013',
      tipo: 'Suporte de Rua',
      status: 'em-andamento',
      slaRestante: 55,
      prestador: 'PREST-014',
      prestadorNome: 'Patricia Mendes',
      prestadorOffline: false,
      filial: 'SP-003',
      filialNome: 'São Paulo Zona Sul',
      endereco: 'Rua dos Pinheiros, 500',
      enderecoTag: 'rua',
      criticidade: 45,
      tempoAteAceite: 4,
      tempoAteInicio: 9,
      tempoDeslocamento: 15,
      tempoAtendimento: 20,
      rotaContraria: false,
      distanciaBase: 5.5,
      distanciaCliente: 3.2,
      prestadorEmCasa: false
    },
    {
      id: 'SRV-014',
      tipo: 'Inadimplência',
      status: 'nao-encaminhado',
      slaRestante: 130,
      diasEmInadimplencia: 4,
      prestador: null,
      prestadorNome: null,
      prestadorOffline: false,
      filial: 'SP-002',
      filialNome: 'São Paulo Zona Norte',
      endereco: 'Av. Rebouças, 1500',
      enderecoTag: 'casa',
      criticidade: 35,
      tempoAteAceite: 0,
      tempoAteInicio: 0,
      tempoDeslocamento: 0,
      tempoAtendimento: 0,
      rotaContraria: false,
      distanciaBase: 9.2,
      distanciaCliente: 0,
      prestadorEmCasa: false
    }
  ],

  // Filiais
  filiais: [
    {
      id: 'SP-001',
      nome: 'São Paulo Centro',
      cluster: 'SP-Metropolitana',
      servicosCriticos: 3,
      slaCumprido: 78.5,
      prestadoresOffline: 2,
      prestadoresEmCasa: 1,
      prestadoresSemLogin: 0,
      prestadoresAtivos: 13,
      prestadoresIdeal: 15,
      prestadoresNaBase: 8,
      prestadoresAtrasados: 2,
      servicosSemAlocacao: 2,
      servicosConcluidosHoje: 45,
      servicosConcluidosHojePercent: 75,
      servicosRiscoAtraso: 5,
      servicosInadimplenciaFinalizados: 12,
      servicosApropriacaoFinalizados: 28,
      taxaSucessoInadimplencia: 68.5,
      motosPatioRetiradas: 15,
      recolhimentoAcumulando: true,
      patioCrescendo: true,
      inadimplenciaAlta: false,
      fluxoRuaLento: true,
      scoreSaude: 65
    },
    {
      id: 'SP-002',
      nome: 'São Paulo Zona Norte',
      cluster: 'SP-Metropolitana',
      servicosCriticos: 1,
      slaCumprido: 92.3,
      prestadoresOffline: 0,
      prestadoresEmCasa: 0,
      prestadoresSemLogin: 0,
      prestadoresAtivos: 10,
      prestadoresIdeal: 10,
      prestadoresNaBase: 6,
      prestadoresAtrasados: 0,
      servicosSemAlocacao: 1,
      servicosConcluidosHoje: 38,
      servicosConcluidosHojePercent: 95,
      servicosRiscoAtraso: 2,
      servicosInadimplenciaFinalizados: 8,
      servicosApropriacaoFinalizados: 22,
      taxaSucessoInadimplencia: 85.2,
      motosPatioRetiradas: 12,
      recolhimentoAcumulando: false,
      patioCrescendo: false,
      inadimplenciaAlta: false,
      fluxoRuaLento: false,
      scoreSaude: 88
    },
    {
      id: 'SP-003',
      nome: 'São Paulo Zona Sul',
      cluster: 'SP-Metropolitana',
      servicosCriticos: 2,
      slaCumprido: 85.2,
      prestadoresOffline: 1,
      prestadoresEmCasa: 0,
      prestadoresSemLogin: 1,
      prestadoresAtivos: 7,
      prestadoresIdeal: 12,
      prestadoresNaBase: 4,
      prestadoresAtrasados: 1,
      servicosSemAlocacao: 1,
      servicosConcluidosHoje: 32,
      servicosConcluidosHojePercent: 80,
      servicosRiscoAtraso: 3,
      servicosInadimplenciaFinalizados: 10,
      servicosApropriacaoFinalizados: 18,
      taxaSucessoInadimplencia: 72.3,
      motosPatioRetiradas: 8,
      recolhimentoAcumulando: false,
      patioCrescendo: true,
      inadimplenciaAlta: false,
      fluxoRuaLento: false,
      scoreSaude: 75
    },
    {
      id: 'RJ-001',
      nome: 'Rio de Janeiro Copacabana',
      cluster: 'RJ-Metropolitana',
      servicosCriticos: 1,
      slaCumprido: 88.7,
      prestadoresOffline: 0,
      prestadoresEmCasa: 0,
      prestadoresSemLogin: 0,
      prestadoresAtivos: 9,
      prestadoresIdeal: 9,
      prestadoresNaBase: 5,
      prestadoresAtrasados: 0,
      servicosSemAlocacao: 1,
      servicosConcluidosHoje: 28,
      servicosConcluidosHojePercent: 93,
      servicosRiscoAtraso: 1,
      servicosInadimplenciaFinalizados: 6,
      servicosApropriacaoFinalizados: 15,
      taxaSucessoInadimplencia: 78.9,
      motosPatioRetiradas: 10,
      recolhimentoAcumulando: false,
      patioCrescendo: false,
      inadimplenciaAlta: false,
      fluxoRuaLento: false,
      scoreSaude: 85
    },
    {
      id: 'RJ-002',
      nome: 'Rio de Janeiro Tijuca',
      cluster: 'RJ-Metropolitana',
      servicosCriticos: 0,
      slaCumprido: 95.1,
      prestadoresOffline: 0,
      prestadoresEmCasa: 0,
      prestadoresSemLogin: 0,
      prestadoresAtivos: 7,
      prestadoresIdeal: 7,
      prestadoresNaBase: 4,
      prestadoresAtrasados: 0,
      servicosSemAlocacao: 0,
      servicosConcluidosHoje: 22,
      servicosConcluidosHojePercent: 100,
      servicosRiscoAtraso: 0,
      servicosInadimplenciaFinalizados: 5,
      servicosApropriacaoFinalizados: 12,
      taxaSucessoInadimplencia: 91.5,
      motosPatioRetiradas: 8,
      recolhimentoAcumulando: false,
      patioCrescendo: false,
      inadimplenciaAlta: false,
      fluxoRuaLento: false,
      scoreSaude: 95
    },
    {
      id: 'BH-001',
      nome: 'Belo Horizonte Centro',
      cluster: 'MG-Interior',
      servicosCriticos: 2,
      slaCumprido: 82.4,
      prestadoresOffline: 1,
      prestadoresEmCasa: 0,
      prestadoresSemLogin: 0,
      prestadoresAtivos: 5,
      prestadoresIdeal: 8,
      prestadoresNaBase: 3,
      prestadoresAtrasados: 1,
      servicosSemAlocacao: 1,
      servicosConcluidosHoje: 18,
      servicosConcluidosHojePercent: 72,
      servicosRiscoAtraso: 3,
      servicosInadimplenciaFinalizados: 7,
      servicosApropriacaoFinalizados: 9,
      taxaSucessoInadimplencia: 65.2,
      motosPatioRetiradas: 5,
      recolhimentoAcumulando: true,
      patioCrescendo: false,
      inadimplenciaAlta: true,
      fluxoRuaLento: true,
      scoreSaude: 70
    },
    {
      id: 'BH-002',
      nome: 'Belo Horizonte Savassi',
      cluster: 'MG-Interior',
      servicosCriticos: 1,
      slaCumprido: 89.6,
      prestadoresOffline: 0,
      prestadoresEmCasa: 0,
      prestadoresSemLogin: 0,
      prestadoresAtivos: 5,
      prestadoresIdeal: 6,
      prestadoresNaBase: 3,
      prestadoresAtrasados: 0,
      servicosSemAlocacao: 0,
      servicosConcluidosHoje: 15,
      servicosConcluidosHojePercent: 88,
      servicosRiscoAtraso: 1,
      servicosInadimplenciaFinalizados: 4,
      servicosApropriacaoFinalizados: 8,
      taxaSucessoInadimplencia: 80.5,
      motosPatioRetiradas: 6,
      recolhimentoAcumulando: false,
      patioCrescendo: false,
      inadimplenciaAlta: false,
      fluxoRuaLento: false,
      scoreSaude: 82
    }
  ],

  // Prestadores - Gerados dinamicamente com todos os campos necessários
  prestadores: (function() {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/3ac7d610-ed9d-4838-8c88-e39c5d1bbd98',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'data.js:458',message:'IIFE prestadores iniciando',data:{timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    // #endregion
    try {
      const nomes = ['João', 'Maria', 'Carlos', 'Ana', 'Pedro', 'Fernanda', 'Roberto', 'Juliana', 'Marcos', 'Patricia', 'Lucas', 'Beatriz', 'Rafael', 'Camila', 'Felipe', 'Gabriela', 'Thiago', 'Mariana', 'Bruno', 'Isabela', 'Diego', 'Larissa', 'Rodrigo', 'Amanda', 'Gustavo', 'Juliana', 'André', 'Carolina', 'Renato', 'Vanessa', 'Eduardo', 'Priscila', 'Leandro', 'Tatiana', 'Vinicius', 'Renata', 'Fábio', 'Daniela', 'Paulo', 'Adriana', 'Ricardo', 'Cristina', 'Marcelo', 'Sandra', 'Alexandre', 'Monica', 'Henrique', 'Fernanda', 'Leonardo', 'Patricia'];
      const sobrenomes = ['Silva', 'Santos', 'Oliveira', 'Costa', 'Alves', 'Lima', 'Souza', 'Ferreira', 'Rocha', 'Mendes', 'Araujo', 'Pereira', 'Carvalho', 'Gomes', 'Martins', 'Rodrigues', 'Almeida', 'Nascimento', 'Lopes', 'Fernandes', 'Barbosa', 'Ribeiro', 'Moreira', 'Cardoso', 'Reis', 'Dias', 'Cunha', 'Monteiro', 'Moraes', 'Ramos', 'Teixeira', 'Freitas', 'Nunes', 'Machado', 'Correia', 'Azevedo', 'Cavalcanti', 'Pinto', 'Melo', 'Castro', 'Campos', 'Vieira', 'Moura', 'Brito', 'Nogueira', 'Coelho', 'Duarte', 'Tavares', 'Medeiros', 'Barros'];
      const statuses = ['em-rota', 'em-atendimento', 'parado', 'em-casa', 'na-base', 'offline'];
      const modais = ['moto', 'carro'];
      const turnos = [
        { inicio: '06:00', fim: '14:00', nome: 'Manhã' },
        { inicio: '14:00', fim: '22:00', nome: 'Tarde' },
        { inicio: '22:00', fim: '06:00', nome: 'Noite' }
      ];
      const tiposServico = ['Pátio', 'Inadimplência', 'Suporte de Rua', 'Recolhimento'];
      const statusServico = ['em-deslocamento', 'no-local', 'aguardando', 'finalizando'];
      
      const filiais = [
        { id: 'SP-001', nome: 'São Paulo Centro', cidade: 'São Paulo' },
        { id: 'SP-002', nome: 'São Paulo Zona Norte', cidade: 'São Paulo' },
        { id: 'SP-003', nome: 'São Paulo Zona Sul', cidade: 'São Paulo' },
        { id: 'RJ-001', nome: 'Rio de Janeiro Copacabana', cidade: 'Rio de Janeiro' },
        { id: 'RJ-002', nome: 'Rio de Janeiro Tijuca', cidade: 'Rio de Janeiro' },
        { id: 'BH-001', nome: 'Belo Horizonte Centro', cidade: 'Belo Horizonte' },
        { id: 'BH-002', nome: 'Belo Horizonte Savassi', cidade: 'Belo Horizonte' }
      ];

      function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
      function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
      function randomFloat(min, max) { return Math.random() * (max - min) + min; }

      const prestadores = [];
      const totalPrestadores = 150; // Entre 100-200

      for (let i = 1; i <= totalPrestadores; i++) {
      const filial = randomItem(filiais);
      const turno = randomItem(turnos);
      const modal = randomItem(modais);
      const status = randomItem(statuses);
      const online = status !== 'offline' && Math.random() > 0.1; // 90% online
      
      // Presença & Pontualidade
      const horarioEsperadoLogin = turno.inicio;
      let horarioRealLogin = null;
      let minutosAtraso = 0;
      let naoLogado = false;
      
      if (online) {
        // 70% pontuais, 20% atrasados, 10% não logados ainda
        const rand = Math.random();
        if (rand < 0.7) {
          // Pontual
          horarioRealLogin = horarioEsperadoLogin;
        } else if (rand < 0.9) {
          // Atrasado
          minutosAtraso = randomInt(5, 120);
          const [h, m] = horarioEsperadoLogin.split(':').map(Number);
          const totalMinutos = h * 60 + m + minutosAtraso;
          const novaH = Math.floor(totalMinutos / 60) % 24;
          const novaM = totalMinutos % 60;
          horarioRealLogin = `${String(novaH).padStart(2, '0')}:${String(novaM).padStart(2, '0')}`;
        } else {
          // Não logado ainda
          naoLogado = true;
        }
      } else {
        naoLogado = true;
      }

      // Jornada
      const horarioInicioPrevisto = turno.inicio;
      const horarioFimPrevisto = turno.fim;
      const horasTrabalhadas = online ? randomFloat(2, 8) : 0;
      const horasRestantes = Math.max(0, 10 - horasTrabalhadas);
      const riscoExtrapolacao = horasRestantes < 2 && randomInt(0, 5) > 0 ? false : randomInt(0, 10) === 0;

      // Produtividade
      const servicosConcluidos = online ? randomInt(0, 15) : 0;
      const servicosInsucessos = online ? randomInt(0, Math.floor(servicosConcluidos * 0.3)) : 0;
      const servicosEmAndamento = online && status !== 'parado' ? randomInt(0, 2) : 0;
      const totalServicos = servicosConcluidos + servicosInsucessos;
      const taxaSucesso = totalServicos > 0 ? (servicosConcluidos / totalServicos) * 100 : 100;
      const servicosPorHora = horasTrabalhadas > 0 ? (servicosConcluidos / horasTrabalhadas) : 0;
      const mediaTurno = randomFloat(2.5, 4.5);
      const metaEsperada = randomFloat(3.0, 5.0);

      // Serviço Atual
      let servicoAtualId = null;
      let servicoAtualTipo = null;
      let servicoAtualStatus = null;
      let tempoNoStatusAtual = 0;
      let slaEsperado = null;
      let slaDecorrido = null;
      
      if (online && status !== 'parado' && status !== 'na-base' && servicosEmAndamento > 0) {
        servicoAtualId = `SRV-${String(i).padStart(3, '0')}`;
        servicoAtualTipo = randomItem(tiposServico);
        servicoAtualStatus = randomItem(statusServico);
        tempoNoStatusAtual = randomInt(5, 90);
        slaEsperado = randomInt(60, 180);
        slaDecorrido = tempoNoStatusAtual;
      }

      // Ociosidade - tempo sem serviço em deslocamento
      const temServicoEmDeslocamento = servicoAtualId && servicoAtualStatus === 'em-deslocamento';
      const tempoOcioso = !temServicoEmDeslocamento && online ? randomInt(0, 120) : 0;
      const tempoOciosoEsperado = randomInt(5, 15);
      
      // Status adicional: almoço e falta
      const emAlmoco = online && Math.random() < 0.15 && horasTrabalhadas > 3; // 15% em almoço após 3h
      const falta = !online && Math.random() < 0.3; // 30% dos offline estão em falta
      
      // Supervisor/Líder e Cluster
      const supervisores = ['Carlos Mendes', 'Ana Paula', 'Roberto Silva', 'Juliana Costa', 'Marcos Oliveira'];
      const supervisor = randomItem(supervisores);
      const clusterMap = {
        'São Paulo': 'SP-Metropolitana',
        'Rio de Janeiro': 'RJ-Metropolitana',
        'Belo Horizonte': 'MG-Interior'
      };
      const cluster = clusterMap[filial.cidade] || 'SP-Metropolitana';

      // Campos existentes (mantidos para compatibilidade)
      const servicosPendentes = servicosEmAndamento;
      const tempoParado = tempoOcioso;
      const tempoMedioDeslocamento = randomInt(15, 40);
      const aceitesDemora = randomInt(3, 25);
      const inicioDemorando = randomInt(5, 30);
      const rotaContraria = randomInt(0, 10) < 2;
      const ocorrenciasDesconexao = randomInt(0, 5);
      const servicosRejeitados = servicosInsucessos;
      const distanciaProximoServico = servicoAtualId ? randomFloat(0.5, 15) : 0;

      // Placa do veículo (formato brasileiro: ABC-1234 ou ABC1D23)
      const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const numeros = '0123456789';
      const placaLetras = Array.from({length: 3}, () => letras[Math.floor(Math.random() * letras.length)]).join('');
      const placaNumeros = Array.from({length: 4}, () => numeros[Math.floor(Math.random() * numeros.length)]).join('');
      const placa = `${placaLetras}-${placaNumeros}`;

      // Horários (compatibilidade)
      const horaEntrada = horarioRealLogin || horarioEsperadoLogin;
      const horaSaidaPrevista = horarioFimPrevisto;
      const jornadaRestante = horasRestantes;

      prestadores.push({
        id: `PREST-${String(i).padStart(3, '0')}`,
        nome: `${randomItem(nomes)} ${randomItem(sobrenomes)}`,
        filial: filial.id,
        filialNome: filial.nome,
        cidade: filial.cidade,
        base: filial.nome,
        modal: modal,
        turno: turno.nome,
        status: status,
        online: online,
        
        // Presença & Pontualidade
        horarioEsperadoLogin: horarioEsperadoLogin,
        horarioRealLogin: horarioRealLogin,
        minutosAtraso: minutosAtraso,
        naoLogado: naoLogado,
        
        // Jornada
        horarioInicioPrevisto: horarioInicioPrevisto,
        horarioFimPrevisto: horarioFimPrevisto,
        horasTrabalhadas: horasTrabalhadas,
        horasRestantes: horasRestantes,
        riscoExtrapolacao: riscoExtrapolacao,
        
        // Produtividade
        servicosConcluidos: servicosConcluidos,
        servicosInsucessos: servicosInsucessos,
        servicosEmAndamento: servicosEmAndamento,
        taxaSucesso: taxaSucesso,
        servicosPorHora: servicosPorHora,
        mediaTurno: mediaTurno,
        metaEsperada: metaEsperada,
        
        // Serviço Atual
        servicoAtualId: servicoAtualId,
        servicoAtualTipo: servicoAtualTipo,
        servicoAtualStatus: servicoAtualStatus,
        tempoNoStatusAtual: tempoNoStatusAtual,
        slaEsperado: slaEsperado,
        slaDecorrido: slaDecorrido,
        
        // Ociosidade
        tempoOcioso: tempoOcioso,
        tempoOciosoEsperado: tempoOciosoEsperado,
        
        // Status adicional
        emAlmoco: emAlmoco,
        falta: falta,
        
        // Organizacional
        supervisor: supervisor,
        cluster: cluster,
        
        // Veículo
        placa: placa,
        
        // Campos existentes (compatibilidade)
        horaEntrada: horaEntrada,
        horaSaidaPrevista: horaSaidaPrevista,
        jornadaRestante: jornadaRestante,
        servicosPendentes: servicosPendentes,
        tempoParado: tempoParado,
        tempoMedioDeslocamento: tempoMedioDeslocamento,
        aceitesDemora: aceitesDemora,
        inicioDemorando: inicioDemorando,
        rotaContraria: rotaContraria,
        ocorrenciasDesconexao: ocorrenciasDesconexao,
        servicosRejeitados: servicosRejeitados,
        distanciaProximoServico: distanciaProximoServico
      });
      }

      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/3ac7d610-ed9d-4838-8c88-e39c5d1bbd98',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'data.js:659',message:'IIFE prestadores retornando',data:{prestadoresLength:prestadores.length,firstPrestador:prestadores[0]?prestadores[0].id:null},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
      // #endregion
      return prestadores;
    } catch (error) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/3ac7d610-ed9d-4838-8c88-e39c5d1bbd98',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'data.js:662',message:'ERRO na IIFE prestadores',data:{errorMessage:error.message,errorStack:error.stack},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      console.error('Erro ao gerar prestadores:', error);
      return [];
    }
  })(),

  // Clusters
  clusters: [
    {
      id: 'SP-Metropolitana',
      nome: 'São Paulo Metropolitana',
      filiais: ['SP-001', 'SP-002', 'SP-003'],
      slaCumprido: 85.3,
      servicosCriticos: 6,
      prestadoresAtivos: 30,
      prestadoresIdeal: 37,
      capacidadePercent: 81,
      horasDisponiveis: 240,
      horasNecessarias: 296,
      recolhimentosPendentes: 45,
      patioDiasMedio: 3.2,
      scoreSaude: 76,
      topFiliaisCriticas: [
        { id: 'SP-001', nome: 'São Paulo Centro', servicosCriticos: 3 },
        { id: 'SP-003', nome: 'São Paulo Zona Sul', servicosCriticos: 2 }
      ]
    },
    {
      id: 'RJ-Metropolitana',
      nome: 'Rio de Janeiro Metropolitana',
      filiais: ['RJ-001', 'RJ-002'],
      slaCumprido: 91.9,
      servicosCriticos: 1,
      prestadoresAtivos: 16,
      prestadoresIdeal: 16,
      capacidadePercent: 100,
      horasDisponiveis: 128,
      horasNecessarias: 128,
      recolhimentosPendentes: 12,
      patioDiasMedio: 1.5,
      scoreSaude: 90,
      topFiliaisCriticas: [
        { id: 'RJ-001', nome: 'Rio de Janeiro Copacabana', servicosCriticos: 1 }
      ]
    },
    {
      id: 'MG-Interior',
      nome: 'Minas Gerais Interior',
      filiais: ['BH-001', 'BH-002'],
      slaCumprido: 86.0,
      servicosCriticos: 3,
      prestadoresAtivos: 11,
      prestadoresIdeal: 14,
      capacidadePercent: 79,
      horasDisponiveis: 88,
      horasNecessarias: 112,
      recolhimentosPendentes: 28,
      patioDiasMedio: 2.8,
      scoreSaude: 76,
      topFiliaisCriticas: [
        { id: 'BH-001', nome: 'Belo Horizonte Centro', servicosCriticos: 2 }
      ]
    }
  ]
};

// Funções auxiliares
function formatarTempo(minutos) {
  if (minutos < 60) {
    return `${minutos}min`;
  }
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  return `${horas}h ${mins}min`;
}

function formatarDistancia(km) {
  return `${km.toFixed(1)}km`;
}

function obterStatusBadgeClass(status) {
  const map = {
    'nao-encaminhado': 'badge-status-nao-encaminhado',
    'nao-aceito': 'badge-status-nao-aceito',
    'em-andamento': 'badge-status-em-andamento',
    'parado': 'badge-status-parado',
    'critico': 'badge-status-critico'
  };
  return map[status] || 'badge-neutral';
}

function obterStatusTexto(status) {
  const map = {
    'nao-encaminhado': 'Não Encaminhado',
    'nao-aceito': 'Não Aceito',
    'em-andamento': 'Em Andamento',
    'parado': 'Parado',
    'critico': 'Crítico'
  };
  return map[status] || status;
}

// #region agent log
fetch('http://127.0.0.1:7242/ingest/3ac7d610-ed9d-4838-8c88-e39c5d1bbd98',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'data.js:766',message:'mockData definido, verificando estrutura',data:{hasPrestadores:!!mockData.prestadores,prestadoresLength:mockData.prestadores?mockData.prestadores.length:0,hasServicos:!!mockData.servicos,servicosLength:mockData.servicos?mockData.servicos.length:0,typeOfMockData:typeof mockData},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
// #endregion

// Tornar mockData disponível globalmente
window.mockData = mockData;// #region agent log
fetch('http://127.0.0.1:7242/ingest/3ac7d610-ed9d-4838-8c88-e39c5d1bbd98',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'data.js:770',message:'window.mockData atribuído',data:{hasWindowMockData:!!window.mockData,windowMockDataType:typeof window.mockData,prestadoresLength:window.mockData&&window.mockData.prestadores?window.mockData.prestadores.length:0},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
// #endregion// Debug: verificar se os dados foram carregados
console.log('✅ mockData carregado:', {
  totalPrestadores: mockData.prestadores ? mockData.prestadores.length : 0,
  totalServicos: mockData.servicos ? mockData.servicos.length : 0,
  totalFiliais: mockData.filiais ? mockData.filiais.length : 0,
  totalClusters: mockData.clusters ? mockData.clusters.length : 0
});
