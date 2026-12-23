/* ============================================================
   MARÉ ALTA — configuração do site (apoio opcional)
   Edite SÓ este arquivo para trocar Pix, links, meta de referência e recompensas.
   Tudo aqui é lido pelo js/app.js e pelo js/pix.js.
   ============================================================ */
window.MARE_CONFIG = {
  /* ---------- Apoio e planejamento ---------- */
  meta: 12000,            // meta de referência em reais (planejamento, não uma meta tudo-ou-nada)
  arrecadado: 0,          // total confirmado até agora (atualize manualmente ou por script)
  apoiadores: 0,          // quantidade de apoiadores confirmados
  atualizadoEm: "20/12/2026",
  atualizadoEmEn: "Dec 20, 2026",

  /* ---------- Quem está por trás (seção "Quem está por trás") ---------- */
  autor: {
    nome: "",             // seu nome ou apelido; vazio = "Projeto independente"
    local: "Imbituba, SC",
    bio: "MARÉ ALTA é um projeto independente de jogos, sem estúdio nem publisher por trás. O mundo é construído em WebGL2 por código próprio, do zero, e evolui em etapas com o retorno de quem joga."
  },

  /* ---------- Pix (recebimento direto, sem taxa) ----------
     nome e cidade são obrigatórios no padrão do BR Code (Banco Central) e vão
     dentro do QR/código Copia e Cola; a página mostra só a chave e o QR. */
  pix: {
    chave: "6c8ed127-ec67-4efb-a25f-5197dbf48b4e", // chave aleatória do Pix (recebimento via PicPay)
    nome: "LEANDRO BERNARDO FERMINO", // nome do titular embutido no BR Code (não aparece na página)
    cidade: "SAO PAULO",              // cidade do titular embutida no BR Code (até 15 letras)
    descricao: "APOIO MARE ALTA",    // descrição que aparece na cobrança (opcional)
    txid: "MAREALTA"                 // identificador alfanumérico (até 25 caracteres, sem espaços)
  },

  /* ---------- Links externos e contato ----------
     Deixe "" (vazio) para exibir "Em breve" no cartão correspondente.
     Quando o canal/link existir, cole a URL completa (https://...). */
  links: {
    demo: "demo/index.html?auto=1",  // página local da demo (auto=1 começa a baixar já; sem isso mostra a tela de início)
    catarse: "",                     // ex.: https://www.catarse.me/marealta (página da campanha no Brasil)
    apoia: "",                       // ex.: https://apoia.se/marealta (apoio mensal)
    itch: "",                        // ex.: https://seunome.itch.io/mare-alta (demo + versão completa)
    x: "",
    discord: "",
    email: "",                       // e-mail de contato (também usado para comprovantes e novidades)
    whatsapp: ""                     // ex.: 5548999999999 (só números, com DDI+DDD)
  },

  /* ---------- Novidades (avise-me) ----------
     endpoint: URL de um serviço de formulário que aceite POST em JSON
     (ex.: https://formspree.io/f/SEU_ID ou Buttondown). Se ficar vazio,
     o formulário abre o e-mail de links.email com assunto pronto. */
  novidades: {
    endpoint: ""
  },

  /* ---------- Níveis de agradecimento (todos opcionais) ----------
     prazo: texto curto de entrega exibido no cartão (recomendado manter).
     destaque: true é opcional; use com moderação para não pressionar. */
  tiers: [
    {
      id: "apoio",
      valor: 15,
      nome: "Maré de Apoio",
      chamada: "Para quem quer ajudar de leve",
      beneficios: [
        "Nome na lista de apoiadores do site",
        "Wallpaper digital do jogo por e-mail"
      ],
      prazo: "Recompensa digital · envio por e-mail"
    },
    {
      id: "pescador",
      valor: 40,
      nome: "Pescador da Vila",
      chamada: "Uma sugestão para começar",
      beneficios: [
        "Tudo do nível Maré de Apoio",
        "Novidades do desenvolvimento por e-mail",
        "Acesso antecipado à demo no itch.io"
      ],
      prazo: "Recompensa digital · envio por e-mail"
    },
    {
      id: "capitao",
      valor: 80,
      nome: "Capitão do Porto",
      chamada: "Inclui a cópia digital do jogo",
      beneficios: [
        "Tudo do nível Pescador da Vila",
        "Cópia digital da versão completa no itch.io",
        "Nome nos créditos de apoiadores"
      ],
      prazo: "Cópia digital · previsão de até 12 meses após a campanha"
    },
    {
      id: "lenda",
      valor: 150,
      nome: "Lenda de Imbituba",
      chamada: "Acompanha o desenvolvimento de perto",
      beneficios: [
        "Tudo do nível Capitão do Porto",
        "Acesso aos builds de teste (beta)",
        "Nome nos créditos do jogo (opcional)"
      ],
      prazo: "Recompensa digital · builds durante o desenvolvimento"
    },
    {
      id: "patrono",
      valor: 300,
      nome: "Patrono do Farol",
      chamada: "Um agradecimento especial",
      beneficios: [
        "Tudo do nível Lenda de Imbituba",
        "Crédito de Patrono no site e nos créditos do jogo",
        "Participação nas enquetes de próximos conteúdos"
      ],
      prazo: "Recompensa digital · crédito publicado na campanha"
    }
  ],

  /* ---------- Orçamento planejado (barras da seção Transparência) ----------
     A soma de pct deve ser 100 e a soma de valor deve bater com meta. */
  custos: [
    { nome: "Programação e polimento", pct: 35, valor: 4200, desc: "Correções, novas missões, publicação no itch.io e otimização" },
    { nome: "Arte, modelos 3D e animação", pct: 25, valor: 3000, desc: "Veículos, personagens, cenários e efeitos" },
    { nome: "Som, trilha e mixagem", pct: 20, valor: 2400, desc: "Músicas, efeitos e melhorias de áudio" },
    { nome: "Testes em celulares reais", pct: 12, valor: 1440, desc: "Aparelhos variados, desempenho e correções" },
    { nome: "Divulgação e publicação", pct: 8, valor: 960, desc: "Domínio, materiais e taxas de plataforma" }
  ],

  /* ---------- Prioridades por faixa de apoio (referência, não promessa) ---------- */
  metas: [
    { valor: 3000, titulo: "Primeiros passos", desc: "Publicar a demo no itch.io, corrigir os bugs mais reportados e testar em celulares populares." },
    { valor: 12000, titulo: "Orçamento base", desc: "Polimento geral, novas missões e publicação em desktop (Windows) e Android." },
    { valor: 25000, titulo: "Maré cheia", desc: "Trilha sonora original, mais bairros e praias, e opções de acessibilidade." },
    { valor: 40000, titulo: "Maré alta", desc: "Textos em inglês e espanhol, suporte a controles e builds para lojas." }
  ],

  /* ---------- Versão em inglês (site/en/index.html) ----------
     Traduções dos textos que vêm do config. Se faltar algum campo, o app usa
     o texto em português como reserva. Números, links e ids são os mesmos. */
  en: {
    atualizadoEm: "Dec 20, 2026",
    autor: {
      bio: "MARÉ ALTA is an independent game project, with no studio or publisher behind it. The world is built in WebGL2 with our own code, from scratch, and evolves in stages with feedback from players."
    },
    tiers: [
      {
        id: "apoio",
        valor: 15,
        nome: "Supporting Tide",
        chamada: "For those who want to help lightly",
        beneficios: [
          "Name on the site's supporters list",
          "Digital game wallpaper sent by email"
        ],
        prazo: "Digital reward · sent by email"
      },
      {
        id: "pescador",
        valor: 40,
        nome: "Village Fisherman",
        chamada: "A suggestion to get started",
        beneficios: [
          "Everything in the Supporting Tide tier",
          "Development news by email",
          "Early access to the demo on itch.io"
        ],
        prazo: "Digital reward · sent by email"
      },
      {
        id: "capitao",
        valor: 80,
        nome: "Harbor Captain",
        chamada: "Includes the digital copy of the game",
        beneficios: [
          "Everything in the Village Fisherman tier",
          "Digital copy of the full version on itch.io",
          "Name in the supporters credits"
        ],
        prazo: "Digital copy · estimated delivery within 12 months after the campaign"
      },
      {
        id: "lenda",
        valor: 150,
        nome: "Imbituba Legend",
        chamada: "Follow the development up close",
        beneficios: [
          "Everything in the Harbor Captain tier",
          "Access to beta test builds",
          "Name in the game credits (optional)"
        ],
        prazo: "Digital reward · builds during development"
      },
      {
        id: "patrono",
        valor: 300,
        nome: "Lighthouse Patron",
        chamada: "A special thank-you",
        beneficios: [
          "Everything in the Imbituba Legend tier",
          "Patron credit on the site and in the game credits",
          "A say in polls for upcoming content"
        ],
        prazo: "Digital reward · credit published in the campaign"
      }
    ],
    custos: [
      { nome: "Programming and polish", pct: 35, valor: 4200, desc: "Fixes, new missions, itch.io release and optimization" },
      { nome: "Art, 3D models and animation", pct: 25, valor: 3000, desc: "Vehicles, characters, scenery and effects" },
      { nome: "Sound, soundtrack and mixing", pct: 20, valor: 2400, desc: "Music, sound effects and audio improvements" },
      { nome: "Testing on real phones", pct: 12, valor: 1440, desc: "Different devices, performance and fixes" },
      { nome: "Marketing and publishing", pct: 8, valor: 960, desc: "Domain, materials and platform fees" }
    ],
    metas: [
      { valor: 3000, titulo: "First steps", desc: "Publish the demo on itch.io, fix the most reported bugs and test on popular phones." },
      { valor: 12000, titulo: "Base budget", desc: "General polish, new missions and release on desktop (Windows) and Android." },
      { valor: 25000, titulo: "High tide", desc: "Original soundtrack, more neighborhoods and beaches, and accessibility options." },
      { valor: 40000, titulo: "Spring tide", desc: "English and Spanish text, gamepad support and store builds." }
    ]
  },

  /* ---------- Lista de apoiadores (opcional) ---------- */
  apoiadoresLista: [
    // "Maria S.", "João P.", "Anônimo"
  ]
};
