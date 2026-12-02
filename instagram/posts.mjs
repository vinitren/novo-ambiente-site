// Os 3 posts fixados do kit do Instagram (30/11/2026). Voz da empresa ("nós"), tom formal (post de cliente:
// sem "a gente", sem "pra"), sem travessão. Tudo o que é afirmado sobre a empresa já está no site
// (site/paginas.mjs): serviços, NR-35, IRATA, PGR/PCMSO/LTCAT, pagamento, nota fiscal, fim de semana,
// limpeza periódica, visita técnica e os elogios reais do Google. O que explica as normas e as siglas é
// informação geral, não promessa da empresa.
// Revisão de 30/11 (pedido do Vinicius): tom mais formal, mais informação nos slides de segurança e no FAQ.

export const POSTS = [
  {
    id: 'p1-o-que-limpamos', pasta: '01 O que limpamos', titulo: 'O que limpamos', v2: true,
    slides: [
      { tipo: 'capa2', foto: 'servico-altura', pos: '50% 30%', rodape: 'Curitiba e Região Metropolitana',
        h: 'Do térreo <em>às grandes alturas</em>',
        p: 'Limpeza de vidros, fachadas, placas solares e pisos, feita por profissionais preparados para o trabalho em altura.',
        arraste: 'Conheça os serviços' },
      { tipo: 'servico2', onde: 'Vidros', foto: 'servico-vidros-topo-1500', pos: '50% 30%', num: '01', h: 'Vidros e fachadas de vidro',
        p: 'Pele de vidro de prédios, vitrines, sacadas, pé-direito alto e vidros novos de obra. Onde a escada e a haste não alcançam, o acesso é feito por rapel.',
        tags: 'Rapel · Pele de vidro · Vitrines · Sacadas · Pós-obra' },
      { tipo: 'servico2', onde: 'Fachadas', foto: 'servico-fachada-acm-1500', pos: '50% 35%', num: '02', h: 'Fachadas',
        p: 'Removemos poluição, limo e sujeira de fachadas de ACM, pastilha, textura e pedra. Quando necessário, também do muro, do portão e das calhas.',
        tags: 'ACM · Pastilha · Textura · Pedra · Fachada completa' },
      { tipo: 'servico2', onde: 'Placas solares', foto: 'servico-placa-solar-1500', pos: '50% 62%', subir: '40%', cheia: true, num: '03', h: 'Placas solares',
        p: 'Placa suja gera menos energia. Limpamos placas de residências, comércios e indústrias sem riscar o vidro, de forma pontual ou periódica.',
        tags: 'Residências · Comércios · Condomínios · Galpões' },
      { tipo: 'servico2', onde: 'Pisos', foto: 'servico-piso-1500', pos: '50% 45%', num: '04', h: 'Pisos e pedras',
        p: 'Pisos internos e externos, pedras e áreas de lazer de condomínios, empresas e residências, livres do encardido e do limo.',
        tags: 'Porcelanato · Cerâmica · Pedras · Calçadas · Pátios' },
      { tipo: 'fecho2', foto: 'fecho-hora-azul-1920', pos: '50% 40%',
        h: 'Seu espaço <em>limpo e valorizado</em>',
        p: 'Envie uma foto do que precisa limpar e receba o orçamento sem compromisso. Atendemos Curitiba e Região Metropolitana.' },
    ],
    legenda: `
Do térreo às grandes alturas: estes são os serviços da Novo Ambiente em Curitiba e Região Metropolitana.

🪟 Vidros e fachadas de vidro, com acesso por rapel onde a escada e a haste não alcançam
🏢 Fachadas de ACM, pastilha, textura e pedra
☀️ Placas solares, limpas sem riscar o vidro
🧽 Pisos internos e externos e pedras

Atendemos residências, condomínios, empresas e indústrias, com limpeza pontual ou periódica.

📲 Envie uma foto pelo WhatsApp (41) 99779-9646 e receba o orçamento. O link está na bio.

#limpezadevidros #limpezadefachada #curitiba
`,
    info: `titulo: O que limpamos
etiqueta: Post fixado
ordem: 1 de 3
nota: O primeiro dos 3 fixados. Responde "o que vocês fazem" para quem chega pelo Google ou por indicação.`,
  },

  {
    id: 'p2-seguranca', pasta: '02 Trabalho em altura com segurança', titulo: 'Trabalho em altura com segurança', v2: true,
    slides: [
      { tipo: 'capa2', foto: 'entrada-rapel-cel-1080', pos: '50% 30%', rodape: 'Trabalho em altura',
        h: 'Limpeza em altura <em>com segurança</em>',
        p: 'Treinamento, certificação e documentação de quem trabalha em altura.',
        arraste: 'Arraste para o lado' },
      { tipo: 'item2', onde: 'NR-35', selo: 'NR-35', h: 'A norma do trabalho em altura',
        p: 'Profissionais capacitados conforme a NR-35 para a execução segura de serviços em altura.',
        nota: 'A NR-35 é a Norma Regulamentadora do Ministério do Trabalho que estabelece os requisitos de segurança para todo trabalho realizado acima de 2 metros do nível do chão, onde haja risco de queda.' },
      { tipo: 'item2', onde: 'IRATA', selo: 'IRATA', h: 'Rapel com acesso por cordas',
        p: 'Profissionais certificados IRATA nível 1 ou 2 para serviços de acesso por cordas.',
        nota: 'A IRATA (Industrial Rope Access Trade Association) é a associação internacional que certifica profissionais de acesso por cordas. É a técnica usada na limpeza da pele de vidro de prédios e torres, onde a escada e a haste não alcançam.' },
      { tipo: 'item2', onde: 'Documentação', selo: 'PGR · PCMSO · LTCAT', medio: true, h: 'Documentação em ordem',
        p: 'Possuímos PGR, PCMSO e LTCAT. APR e OS podem ser elaboradas mediante solicitação e custo adicional.',
        defs: [
          ['PGR', 'Programa de Gerenciamento de Riscos'],
          ['PCMSO', 'Programa de Controle Médico de Saúde Ocupacional'],
          ['LTCAT', 'Laudo Técnico das Condições Ambientais do Trabalho'],
          ['APR e OS', 'Análise Preliminar de Risco e Ordem de Serviço'],
        ] },
      { tipo: 'fecho2', foto: 'servico-altura', pos: '50% 30%',
        h: 'Antes de contratar, <em>verifique</em>',
        p: 'Síndicos, administradoras e empresas: antes de contratar um serviço em altura, solicite a comprovação do treinamento e a documentação da equipe.',
        cta: 'Solicite seu orçamento' },
    ],
    legenda: `
Limpar vidros e fachadas em altura exige mais do que equipamento.

✅ NR-35: profissionais capacitados para o trabalho em altura
✅ IRATA nível 1 ou 2 no rapel, o acesso por cordas
✅ PGR, PCMSO e LTCAT. APR e OS mediante solicitação

Se você é síndico, trabalha em uma administradora ou responde por uma empresa, solicite essas informações antes de contratar qualquer serviço em altura.

📲 Orçamento pelo WhatsApp (41) 99779-9646. O link está na bio.

#trabalhoemaltura #nr35 #limpezadefachada
`,
    info: `titulo: Trabalho em altura com segurança
etiqueta: Post fixado
ordem: 2 de 3
nota: Responde "por que confiar". Os textos de NR-35, IRATA e documentação são os mesmos do site, que vocês enviaram em 25/11.`,
  },

  {
    id: 'p3-orcamento', pasta: '03 Como pedir o orçamento', titulo: 'Como pedir o orçamento',
    slides: [
      { tipo: 'capa', foto: 'servico-vitrine', pos: '50% 20%', kicker: 'Como funciona',
        h: 'Orçamento <em>pelo WhatsApp</em>',
        p: 'Em três passos, sem sair de casa ou da empresa.',
        arraste: 'Veja como' },
      { tipo: 'passos', kicker: 'Passo a passo', h: 'Três passos <em>até a proposta</em>',
        itens: [
          { h: 'Envie fotos', p: 'Do vidro, da fachada, da placa solar ou do piso que precisa de limpeza.' },
          { h: 'Informe o bairro', p: 'E descreva brevemente o serviço.' },
          { h: 'Receba a proposta', p: 'Ou agende uma visita técnica, quando o serviço exigir.' },
        ] },
      { tipo: 'claro', kicker: 'Dúvidas frequentes', h: 'O que nossos clientes <em>perguntam</em>',
        itens: [
          { ico: 'i-loja', h: 'Formas de pagamento', p: 'Pix, dinheiro, cartão de débito ou de crédito (à vista ou parcelado) e boleto para empresas.' },
          { ico: 'i-proposta', h: 'Nota fiscal', p: 'Emitimos nota fiscal.' },
          { ico: 'i-fone', h: 'Fora do horário comercial', p: 'Atendemos também aos fins de semana, mediante agendamento.' },
          { ico: 'i-agenda', h: 'Limpeza periódica', p: 'Semanal, quinzenal, mensal, trimestral ou semestral, conforme a necessidade de cada cliente.' },
          { ico: 'i-mapa', h: 'Região atendida', p: 'Curitiba e Região Metropolitana, com visita técnica presencial.' },
        ] },
      { tipo: 'elogios', kicker: 'Quem já contratou', h: 'O que dizem <em>os clientes</em>',
        itens: [
          { n: 'Lisye D.', t: 'Nossa, atendimento incrível! Meus vidros ficaram irreconhecíveis!' },
          { n: 'Maykon B.', cargo: 'Síndico profissional', t: 'Ótima empresa, me atenderam super bem. Pessoal e equipamentos qualificados.' },
          { n: 'Jose Miguel R.', t: 'Serviço 5 estrelas, os moços que vieram aqui são muito competentes e atenciosos.' },
        ],
        fonte: 'Avaliações reais do nosso perfil no Google, reproduzidas como foram escritas.' },
      { tipo: 'fecho', foto: 'fecho-hora-azul-1920', pos: '50% 40%',
        h: 'Envie a foto <em>e receba o orçamento</em>',
        p: 'Atendemos Curitiba e Região Metropolitana, com visita técnica quando o serviço exigir.' },
    ],
    legenda: `
Solicitar um orçamento é simples:

1️⃣ Envie fotos do que precisa limpar
2️⃣ Informe o bairro e descreva o serviço
3️⃣ Receba a proposta ou agende uma visita técnica

Aceitamos Pix, dinheiro, cartão e boleto para empresas, emitimos nota fiscal e atendemos aos fins de semana, mediante agendamento.

📲 WhatsApp (41) 99779-9646. O link está na bio.

#limpezadevidros #curitiba #orcamento
`,
    info: `titulo: Como pedir o orçamento
etiqueta: Post fixado
ordem: 3 de 3
nota: Responde "como eu peço". Os 3 elogios são avaliações reais do perfil de vocês no Google.`,
  },
];
