/* ==========================================================================
   CONVITE DE FORMATURA — CONTEÚDO (edite só este arquivo)
   • Fotos: salve em assets/fotos/ com os nomes abaixo (ou troque o caminho).
   • Datas: "AAAA-MM-DDTHH:MM:SS-03:00"  (-03:00 = horário de Brasília)
   ========================================================================== */
window.CONVITE = {

  nome: "Giovana",
  sobrenome: "Tolentino Teixeira",
  iniciais: "GT",
  fusoHorario: "America/Sao_Paulo",

  /* ------------------------------------------------ ABERTURA (envelope + carta) */
  abertura: {
    dica: "Clique para abrir",                 // texto em arco sobre o selo
    convite: "Você está convidado",
    linha: "para prestigiar a",
    evento: "Formatura",
    de: "de",
    frase: "Sua presença tornará este dia ainda mais especial.",
    // Programação mostrada na carta. inicio: "AAAA-MM-DDTHH:MM:SS-03:00" ("" = "Data a definir").
    // Deixe local "" para mostrar "Local a definir". Para tirar um evento, apague a linha dele.
    // hora: false = ainda sem horário (mostra "horário a definir"); quando souber, troque o 12:00 pela hora e apague o hora: false.
    eventos: [
      { nome: "Missa", inicio: "2026-12-16T18:00:00-03:00", local: "Catedral Sagrado Coração de Jesus" },
      { nome: "Culto", inicio: "2026-12-17T18:00:00-03:00", local: "Igreja Presbiteriana" },
      { nome: "Colação de grau", inicio: "2026-12-21T18:00:00-03:00", local: "Centro Cultural Marly Sarney" }
    ],
    botao: "Clique para continuar"
  },

  /* ------------------------------------------------ CAPA (estilo revista) */
  capa: {
    foto: "assets/fotos/capa.webp",           // foto vertical, de beca de preferência
    /* Parte da foto (o capelo) que fica NA FRENTE do título "A FORMANDA".
       Medidas em pixels da foto original. O recorte separa as áreas escuras
       (capelo preto) do fundo claro. Para desligar: recorte: null */
    recorte: { x: 240, y: 110, largura: 320, altura: 165, limiar: 55 },
    revista: "A Formanda",                     // título grande no topo
    edicao: "Turma",
    turmaRotulo: "Ano",
    turma: "2026",
    chamadas: ["Back-end"],
    convite: "Venha celebrar esta conquista comigo"
  },

  /* ------------------------------------------------ CERIMÔNIA */
  cerimonia: {
    titulo: "Cerimônia de Formatura",
    inicio: "2026-12-21T18:00:00-03:00",       // também usada na contagem regressiva
    local: "Centro Cultural Marly Sarney",
    endereco: "",
    mapa: ""                                   // link do Google Maps (vazio = busca o endereço)
  },

  /* ------------------------------------------------ FOTO DA TURMA (presa com clipe, abaixo da cerimônia) */
  turma: {
    foto: "assets/fotos/turma.jpg",
    legenda: "Minha turma · 2026"
  },

  /* ------------------------------------------------ EM RESUMO (não está sendo usado no momento) */
  resumo: {
    titulo: "Em resumo",
    campos: [
      { rotulo: "Escola", valor: "Nome da Escola" },
      { rotulo: "Turma", valor: "2026" }
    ],
    numeros: [
      { valor: 4,  rotulo: "Anos" },
      { valor: 32, rotulo: "Matérias" },
      { valor: 15, rotulo: "Conquistas" },
      { valor: 1,  rotulo: "Futuro" }
    ],
    rodape: "Memórias incontáveis"
  },

  /* ------------------------------------------------ CONTAGEM */
  contagem: {
    titulo: "A contagem começou",
    subtitulo: "a nossa colação é em",
    chegou: "O grande dia chegou!",
    passou: "Obrigada por celebrar comigo!"
  },

  /* ------------------------------------------------ GALERIA (5 fotos, nessa ordem) */
  galeria: {
    rotulo: "",
    titulo: "Galeria",
    fotos: [
      { src: "assets/fotos/galeria-1.jpg", legenda: "A turma" },
      { src: "assets/fotos/galeria-2.jpg", legenda: "Amigas" },
      { src: "assets/fotos/galeria-3.jpg", legenda: "Amigas" },
      { src: "assets/fotos/galeria-4.jpg", legenda: "Com os amigos" }
    ],
    frase: ""
  },

  /* ------------------------------------------------ ROLETA DE FOTOS (gira ao arrastar) */
  roleta: {
    dica: "Arraste para girar",
    titulo: "Amigos que deixaram a caminhada mais leve",
    subtitulo: "Do primeiro dia de aula ao diploma",
    pretoEBranco: false,                       // true = fotos em preto e branco
    giroAutomatico: true,                      // gira devagar sozinha quando ninguém mexe
    fotos: [                                   // quantas quiser (mínimo de 8 espaços na roda)
      // foco: [horizontal, vertical] de 0 a 1 — ponto dos ROSTOS, que fica no centro da fatia
      { src: "assets/fotos/roleta/1.jpg", foco: [.46, .32] },   // selfie de uniforme
      { src: "assets/fotos/roleta/2.jpg", foco: [.52, .46] },   // Trolls
      { src: "assets/fotos/roleta/3.jpg", foco: [.5, .22] },    // Monster High
      { src: "assets/fotos/roleta/4.jpg", foco: [.55, .25] },   // dança
      { src: "assets/fotos/roleta/6.jpg", foco: [.5, .5] },     // festa junina
      { src: "assets/fotos/roleta/7.jpg", foco: [.45, .38] },   // academia
      { src: "assets/fotos/roleta/8.jpg", foco: [.45, .3] },    // boné rosa
      { src: "assets/fotos/roleta/9.jpg", foco: [.56, .44] }    // Monster High no espelho
    ]
  },

  /* ------------------------------------------------ RECADO */
  recado: {
    foto: "assets/fotos/recado.jpg",           // fica em preto e branco automaticamente
    rotulo: "Um recado de",
    texto: "Para minha família, meus amigos e todos que acreditaram em mim — obrigada por me guiarem, torcerem por mim e fazerem parte desta jornada.",
    frase: "O melhor ainda está por vir.",
    despedida: "Com amor e gratidão,",
    assinatura: "Giovana"
  },

  /* ------------------------------------------------ LINHA DO TEMPO (carrossel de cards na faixa azul)
     Cada card: etapa (1º, 2º ou 3º ano), ano, foto e uma legenda curta.
     Coloque quantos cards quiser em cada etapa, na ordem em que devem aparecer. */
  linhaDoTempo: {
    rotulo: "Nossa trajetória",
    titulo: "Linha do tempo",
    dica: "Arraste para o lado",
    // Só aparecem os cards com foto. Para acrescentar, copie uma linha e troque a foto.
    cards: [
      // inteira: true = o card segue o formato da foto (aparece a foto toda, sem cortar)
      { etapa: "1º ano", ano: "2024", foto: "assets/fotos/linha/1ano-turma.jpg", legenda: "A turma", inteira: true },
      { etapa: "1º ano", ano: "2024", foto: "assets/fotos/linha/1ano-2.jpg", legenda: "Turma no pátio", inteira: true },
      { etapa: "1º ano", ano: "2024", foto: "assets/fotos/linha/1ano-3.jpg", legenda: "Maquete dos Pampas", inteira: true },
      { etapa: "1º ano", ano: "2024", foto: "assets/fotos/linha/1ano-4.jpg", legenda: "Todas as turmas de preto", inteira: true },
      { etapa: "1º ano", ano: "2024", foto: "assets/fotos/linha/1ano-5.jpg", legenda: "Com a professora e as flores", inteira: true },

      { etapa: "2º ano", ano: "2025", foto: "assets/fotos/linha/2ano-1.jpg", legenda: "Apontando para o padrinho", inteira: true },
      { etapa: "2º ano", ano: "2025", foto: "assets/fotos/linha/2ano-2.jpg", legenda: "Você aceita ser nosso padrinho?", inteira: true },
      { etapa: "2º ano", ano: "2025", foto: "assets/fotos/linha/2ano-3.jpg", legenda: "Carlão aceita ser nosso padrinho?", inteira: true },
      { etapa: "2º ano", ano: "2025", foto: "assets/fotos/linha/2ano-4.jpg", legenda: "Farley, você aceita ser nosso padrinho?", inteira: true },

      { etapa: "3º ano", ano: "2026", foto: "assets/fotos/linha/3ano-1.jpg", legenda: "Turma Backend", inteira: true },
      { etapa: "3º ano", ano: "2026", foto: "assets/fotos/linha/3ano-2.jpg", legenda: "Apresentação de dança", inteira: true },
    ]
  },

  /* ------------------------------------------------ CELEBRAÇÃO (não está sendo usada no momento) */
  celebracao: {
    rotulo: "Você é meu convidado",
    titulo: "Vamos celebrar",
    local: "Nome do Espaço de Eventos",
    endereco: "Estrada Exemplo, 789 — Bairro, Cidade/UF",
    mapa: "",
    inicio: "2026-12-19T23:00:00-03:00",
    fim: "2026-12-20T04:00:00-03:00",
    destaque: "Comida, bebida & boa companhia",
    frase: "Venha celebrar esta conquista especial!"
  },

  /* ------------------------------------------------ MURAL DE FOTOS (arraste para explorar)
     O mural tem 25 espaços; as fotos da lista se repetem até preencher todos.
     Coloque quantas quiser (ex.: "assets/fotos/mural/1.jpg", ...). */
  mural: {
    rotulo: "Nossas memórias",
    titulo: "Nós sem filtro",
    dica: "Arraste para explorar",
    // Cada foto aparece UMA vez e vai sozinha para o espaço com o formato mais parecido
    // (deitada, quadrada ou em pé). Espaços que sobram ficam como "Sua foto aqui".
    // foco: [horizontal, vertical] de 0 a 1 — onde estão os rostos.
    fotos: [
      { src: "assets/fotos/mural/1.jpg",  foco: [.5, .62] },   // escola toda
      { src: "assets/fotos/mural/2.jpg",  foco: [.5, .45] },   // camiseta assinada
      { src: "assets/fotos/mural/3.jpg",  foco: [.5, .5] },    // padrinho
      { src: "assets/fotos/mural/4.jpg",  foco: [.5, .35] },   // quatro amigas
      { src: "assets/fotos/mural/5.jpg",  foco: [.4, .5] },    // grupo com a professora
      { src: "assets/fotos/mural/6.jpg",  foco: [.5, .45] },   // cones
      { src: "assets/fotos/mural/7.jpg",  foco: [.5, .3] },    // pelúcia
      { src: "assets/fotos/mural/8.jpg",  foco: [.5, .35] },   // beijo na pelúcia
      { src: "assets/fotos/mural/9.jpg",  foco: [.5, .35] },   // professora com flores
      { src: "assets/fotos/mural/10.jpg", foco: [.5, .45] },   // mostra de ginástica
      { src: "assets/fotos/mural/11.jpg", foco: [.5, .45] },   // festa junina
      { src: "assets/fotos/mural/12.jpg", foco: [.5, .35] },   // corredor de palmas
      { src: "assets/fotos/mural/13.jpg", foco: [.5, .2] },    // casamento de mãos dadas
      { src: "assets/fotos/mural/14.jpg", foco: [.5, .53] },   // turma com a "noiva"
      { src: "assets/fotos/mural/15.jpg", foco: [.5, .4] },    // lançadores de brinquedo
      { src: "assets/fotos/mural/16.jpg", foco: [.5, .3] },    // noiva e noivo abraçados
      { src: "assets/fotos/mural/17.jpg", foco: [.5, .4] },    // cartaz do padrinho
      { src: "assets/fotos/mural/18.jpg", foco: [.5, .45] },   // escondida no capuz
      { src: "assets/fotos/mural/19.jpg", foco: [.55, .35] },  // sofá
      { src: "assets/fotos/mural/20.jpg", foco: [.5, .3] },    // cachorrinho
      { src: "assets/fotos/mural/21.jpg", foco: [.5, .5] },    // apontando nos armários
      { src: "assets/fotos/mural/22.jpg", foco: [.5, .45] },   // figurinos de época
      { src: "assets/fotos/mural/23.jpg", foco: [.5, .3] },    // professora comemorando
      { src: "assets/fotos/mural/24.jpg", foco: [.5, .45] },   // amigas no corredor
      { src: "assets/fotos/mural/25.jpg", foco: [.5, .45] },   // adesivos
      { src: "assets/fotos/mural/26.jpg", foco: [.5, .25] },   // espuma no rosto
      { src: "assets/fotos/mural/27.jpg", foco: [.5, .4] },    // teatro 1
      { src: "assets/fotos/mural/28.jpg", foco: [.5, .45] },   // teatro 2
      { src: "assets/fotos/mural/29.jpg", foco: [.5, .35] },   // mãos dadas na sala
      { src: "assets/fotos/mural/30.jpg", foco: [.5, .45] },   // Trolls
      { src: "assets/fotos/mural/31.jpg", foco: [.5, .45] },   // Trolls, a dupla
      { src: "assets/fotos/mural/32.jpg", foco: [.5, .3] },    // na sala de aula
      { src: "assets/fotos/mural/33.jpg", foco: [.55, .5] },   // professor de peruca
      { src: "assets/fotos/mural/34.jpg", foco: [.45, .5] },   // assistindo aula
      { src: "assets/fotos/mural/35.jpg", foco: [.5, .4] },    // roda na quadra
      { src: "assets/fotos/mural/36.jpg", foco: [.5, .35] },   // descanso na quadra
      { src: "assets/fotos/mural/37.jpg", foco: [.5, .35] },   // selfie maquiadas 1
      { src: "assets/fotos/mural/38.jpg", foco: [.5, .4] },    // selfie maquiadas 2
      { src: "assets/fotos/mural/39.jpg", foco: [.5, .4] },    // quatro amigas no gramado
      { src: "assets/fotos/mural/40.jpg", foco: [.5, .35] },   // selfie ao sol
      { src: "assets/fotos/mural/41.jpg", foco: [.5, .35] },   // Monster High no espelho
      { src: "assets/fotos/mural/42.jpg", foco: [.5, .3] },    // Monster High de corpo inteiro
      { src: "assets/fotos/mural/43.jpg", foco: [.5, .45] },   // cartaz do Carlão
      { src: "assets/fotos/mural/44.jpg", foco: [.4, .25] },   // padrinho com o presente
      { src: "assets/fotos/mural/45.jpg", foco: [.4, .4] },    // dentro da pia
      { src: "assets/fotos/mural/46.jpg", foco: [.45, .35] },  // espuma na sala
      { src: "assets/fotos/mural/47.jpg", foco: [.5, .45] },   // turma de branco
      { src: "assets/fotos/mural/48.jpg", foco: [.45, .45] },  // selfie nos cartazes
      { src: "assets/fotos/mural/49.jpg", foco: [.5, .35] },   // adesivo na testa
      { src: "assets/fotos/mural/50.jpg", foco: [.5, .3] },    // beijo do professor
      { src: "assets/fotos/mural/51.jpg", foco: [.5, .4] },    // maquete dos Pampas
      { src: "assets/fotos/mural/52.jpg", foco: [.45, .45] },  // selfie com o professor
      { src: "assets/fotos/mural/53.jpg", foco: [.5, .4] },    // dupla sorrindo
      { src: "assets/fotos/mural/54.jpg", foco: [.5, .35] },   // dentro do armário
      { src: "assets/fotos/mural/55.jpg", foco: [.5, .4] },    // dupla ao sol
      { src: "assets/fotos/mural/56.jpg", foco: [.45, .4] },   // fantasias de caixa
      { src: "assets/fotos/mural/57.jpg", foco: [.5, .4] },    // amigas na bancada
      { src: "assets/fotos/mural/58.jpg", foco: [.5, .35] },   // arco e flecha
      { src: "assets/fotos/mural/59.jpg", foco: [.5, .45] },   // último primeiro dia de aula
      { src: "assets/fotos/mural/60.jpg", foco: [.5, .55] },   // turma Backend
      { src: "assets/fotos/mural/61.jpg", foco: [.4, .55] },   // bandeira Backend
      { src: "assets/fotos/mural/62.jpg", foco: [.45, .45] },  // no chão com o celular
      { src: "assets/fotos/mural/63.jpg", foco: [.55, .4] },   // pose no corredor
      { src: "assets/fotos/mural/64.jpg", foco: [.5, .4] },    // rostos em roda
      { src: "assets/fotos/mural/65.jpg", foco: [.5, .4] },    // selfie com o céu
      { src: "assets/fotos/mural/66.jpg", foco: [.5, .5] },    // acrobacia no tatame
      { src: "assets/fotos/mural/67.jpg", foco: [.5, .3] },    // beijo no rosto
      { src: "assets/fotos/mural/68.jpg", foco: [.5, .6] },    // cochilo na bancada
      { src: "assets/fotos/mural/69.jpg", foco: [.5, .45] },   // foto de cima
      { src: "assets/fotos/mural/70.jpg", foco: [.5, .3] },    // de capuz
      { src: "assets/fotos/mural/71.jpg", foco: [.55, .65] },  // deitados no chão
      { src: "assets/fotos/mural/72.jpg", foco: [.5, .35] },   // bananas
      { src: "assets/fotos/mural/73.jpg", foco: [.5, .45] },   // abraço de costas
      { src: "assets/fotos/mural/74.jpg", foco: [.5, .35] },   // joinha
      { src: "assets/fotos/mural/75.jpg", foco: [.55, .45] },  // dormindo
      { src: "assets/fotos/mural/76.jpg", foco: [.5, .5] },    // turma no banco
      { src: "assets/fotos/mural/77.jpg", foco: [.55, .3] },   // cócegas
      { src: "assets/fotos/mural/78.jpg", foco: [.5, .45] },   // selfie das quatro
      { src: "assets/fotos/mural/79.jpg", foco: [.5, .3] },    // três amigas na geladeira
      { src: "assets/fotos/mural/80.jpg", foco: [.5, .35] },   // espuma no rosto 2
      { src: "assets/fotos/mural/81.jpg", foco: [.5, .4] },    // cochilo na carteira
      { src: "assets/fotos/mural/82.jpg", foco: [.6, .45] },   // selfie na sala
      { src: "assets/fotos/mural/83.jpg", foco: [.4, .4] },    // selfie tremida
      { src: "assets/fotos/mural/84.jpg", foco: [.5, .55] },   // selfie na bancada
      { src: "assets/fotos/mural/85.jpg", foco: [.45, .4] },   // bolo de aniversário
      { src: "assets/fotos/mural/86.jpg", foco: [.5, .4] },    // professor de peruca 2
      { src: "assets/fotos/mural/87.jpg", foco: [.5, .35] },   // aluno de peruca
      { src: "assets/fotos/mural/88.jpg", foco: [.3, .3] },    // descanso no pátio
      { src: "assets/fotos/mural/89.jpg", foco: [.45, .4] },   // Trolls sentados
      { src: "assets/fotos/mural/90.jpg", foco: [.5, .4] },    // Troll azul
      { src: "assets/fotos/mural/91.jpg", foco: [.6, .45] },   // roda no jardim
      { src: "assets/fotos/mural/92.jpg", foco: [.5, .5] },    // acrobacia 1
      { src: "assets/fotos/mural/93.jpg", foco: [.5, .5] },    // acrobacia 2
      { src: "assets/fotos/mural/94.jpg", foco: [.5, .45] },   // pirâmide
      { src: "assets/fotos/mural/95.jpg", foco: [.5, .4] },    // selfie no espelho
      { src: "assets/fotos/mural/96.jpg", foco: [.5, .4] },    // açaí
      { src: "assets/fotos/mural/97.jpg", foco: [.5, .4] },    // na janela
      { src: "assets/fotos/mural/98.jpg", foco: [.5, .45] },   // ônibus 1
      { src: "assets/fotos/mural/99.jpg", foco: [.5, .4] },    // ônibus 2
      { src: "assets/fotos/mural/100.jpg", foco: [.5, .45] },  // de fone no chão
      { src: "assets/fotos/mural/101.jpg", foco: [.5, .45] },  // rindo no chão
      { src: "assets/fotos/mural/102.jpg", foco: [.4, .35] },  // mostrando o celular
      { src: "assets/fotos/mural/103.jpg", foco: [.5, .35] },  // mexendo a mistura
      { src: "assets/fotos/mural/104.jpg", foco: [.5, .55] },  // novas regras do celular
      { src: "assets/fotos/mural/105.jpg", foco: [.4, .4] },   // aula prática com o professor
      { src: "assets/fotos/mural/106.jpg", foco: [.65, .45] }, // deitada no freezer
      { src: "assets/fotos/mural/107.jpg", foco: [.45, .75] }, // deitada na grama
      { src: "assets/fotos/mural/108.jpg", foco: [.5, .4] },   // quatro amigas no quadro
      { src: "assets/fotos/mural/109.jpg", foco: [.5, .35] },  // capuz de coelho
      { src: "assets/fotos/mural/110.jpg", foco: [.5, .4] },   // pulando no pôr do sol
      { src: "assets/fotos/mural/111.jpg", foco: [.55, .4] },  // abraço com coração
      { src: "assets/fotos/mural/112.jpg", foco: [.5, .35] },  // professores conversando
      { src: "assets/fotos/mural/113.jpg", foco: [.45, .3] },  // nas bicicletas
      { src: "assets/fotos/mural/114.jpg", foco: [.45, .6] },  // no colo, no pátio
      { src: "assets/fotos/mural/115.jpg", foco: [.45, .4] },  // gargalhada
      { src: "assets/fotos/mural/116.jpg", foco: [.5, .4] },   // todos no banco
      { src: "assets/fotos/mural/117.jpg", foco: [.45, .35] }, // foto no celular
      { src: "assets/fotos/mural/118.jpg", foco: [.5, .4] },   // pintinho na mesa
      { src: "assets/fotos/mural/119.jpg", foco: [.5, .35] },  // óculos escuros
      { src: "assets/fotos/mural/120.jpg", foco: [.45, .35] }, // selfie de biquinho
      { src: "assets/fotos/mural/121.jpg", foco: [.3, .4] },   // unicórnios no computador
      { src: "assets/fotos/mural/122.jpg", foco: [.5, .55] },  // turma com o professor de preto
      { src: "assets/fotos/mural/123.jpg", foco: [.5, .45] },  // turma no quadro "com amor"
      { src: "assets/fotos/mural/124.jpg", foco: [.5, .55] },  // pé na câmera
      { src: "assets/fotos/mural/125.jpg", foco: [.55, .35] }, // pasta rosa
      { src: "assets/fotos/mural/126.jpg", foco: [.5, .55] },  // sentado com o livro
      { src: "assets/fotos/mural/127.jpg", foco: [.6, .5] },   // desfile de saia
      { src: "assets/fotos/mural/128.jpg", foco: [.5, .35] },  // no laboratório de informática
      { src: "assets/fotos/mural/129.jpg", foco: [.55, .45] }, // barba de cabelo
      { src: "assets/fotos/mural/130.jpg", foco: [.5, .45] },  // cachorro na sala
      { src: "assets/fotos/mural/131.jpg", foco: [.5, .5] },   // copos rosa
      { src: "assets/fotos/mural/132.jpg", foco: [.5, .45] },  // encolhida na cadeira
      { src: "assets/fotos/mural/133.jpg", foco: [.4, .45] },  // lendo com os pés na mesa
      { src: "assets/fotos/mural/134.jpg", foco: [.5, .35] },  // capuzes e bocejo
      { src: "assets/fotos/mural/135.jpg", foco: [.4, .3] },   // sinal de paz
      { src: "assets/fotos/mural/136.jpg", foco: [.65, .35] }, // grito na selfie
      { src: "assets/fotos/mural/137.jpg", foco: [.65, .45] }, // selfie de fone
      { src: "assets/fotos/mural/138.jpg", foco: [.6, .4] },   // pensativo na carteira
      { src: "assets/fotos/mural/139.jpg", foco: [.6, .35] },  // dormindo no ônibus
      { src: "assets/fotos/mural/140.jpg", foco: [.5, .4] },   // chapéu de fitas
      { src: "assets/fotos/mural/141.jpg", foco: [.5, .65] },  // deitados na bancada
      { src: "assets/fotos/mural/142.jpg", foco: [.5, .45] },  // roda com os frades
      { src: "assets/fotos/mural/143.jpg", foco: [.5, .45] },  // três no chão
      { src: "assets/fotos/mural/144.jpg", foco: [.55, .35] }, // selfie com o chapéu
      { src: "assets/fotos/mural/145.jpg", foco: [.5, .45] },  // professor no telão
      { src: "assets/fotos/mural/146.jpg", foco: [.5, .45] },  // amigas no corredor
      { src: "assets/fotos/mural/147.jpg", foco: [.5, .5] },   // com os cachorros no sofá
      { src: "assets/fotos/mural/148.jpg", foco: [.5, .35] },  // cochilo no casaco
      { src: "assets/fotos/mural/149.jpg", foco: [.6, .55] },  // sono na aula
      { src: "assets/fotos/mural/150.jpg", foco: [.5, .35] },  // bigode de cabelo
      { src: "assets/fotos/mural/151.jpg", foco: [.5, .4] },   // selfie no espelho de festa
      { src: "assets/fotos/mural/152.jpg", foco: [.3, .35] },  // joinha na cadeira
      { src: "assets/fotos/mural/153.jpg", foco: [.55, .45] }, // conversa na sala
      { src: "assets/fotos/mural/154.jpg", foco: [.5, .45] },  // dormindo sentado
      { src: "assets/fotos/mural/155.jpg", foco: [.45, .4] }   // melancia
    ]
  },

  /* ------------------------------------------------ RSVP (não está sendo usado no momento) */
  rsvp: {
    pre: "Por gentileza",
    titulo: "RSVP",
    prazo: "Até 10 de dezembro de 2026",
    botao: "Confirmar presença",
    whatsapp: "5500000000000",                 // DDI + DDD + número, só dígitos
    mensagem: "Oi, Giovana! Confirmo minha presença na sua formatura."
  },

  /* ------------------------------------------------ FINAL */
  final: {
    legenda: "Vou sentir saudades",            // aparece em cima da foto final ("" = sem legenda)
    foto: "assets/fotos/final.jpg",            // ex.: de costas, segurando o capelo
    acompanhe: "Acompanhe",
    instagram: "@giovana"                      // deixe "" para esconder
  },

  musica: "assets/musica/trilha.mp3"            // começa ao clicar no envelope; "" = sem música
};
