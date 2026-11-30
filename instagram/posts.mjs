// Os 3 posts fixados do kit do Instagram (30/11/2026). Voz da empresa ("nós"), sem travessão, "para" e não "pra".
// Tudo o que é afirmado aqui já está no site (site/paginas.mjs): serviços, NR-35, IRATA, PGR/PCMSO/LTCAT,
// pagamento, nota fiscal, fim de semana, limpeza periódica e os elogios reais do Google.

export const POSTS = [
  {
    id: 'p1-o-que-limpamos', pasta: '01 O que limpamos', titulo: 'O que limpamos',
    slides: [
      { tipo: 'capa', foto: 'servico-altura', pos: '50% 40%', kicker: 'Curitiba e Região',
        h: 'Do térreo <em>às grandes alturas</em>',
        p: 'Limpeza de vidros, fachadas, placa solar e piso, feita por quem trabalha em altura com segurança.',
        arraste: 'Veja os serviços' },
      { tipo: 'servico', foto: 'servico-vidros-topo-1500', pos: '50% 30%', num: '01', h: 'Vidros e fachadas de vidro',
        p: 'Pele de vidro de prédios, vitrines, sacadas, pé-direito alto e vidro novo de obra. Onde escada e haste não chegam, descemos de rapel.',
        tags: 'Rapel · Pele de vidro · Vitrines · Sacadas · Pós-obra' },
      { tipo: 'servico', foto: 'servico-fachada-acm-1500', pos: '50% 35%', num: '02', h: 'Fachadas',
        p: 'Poluição, limo e sujeira saem do ACM, da pastilha, da textura e da pedra. Quando é preciso, também do muro, do portão e das calhas.',
        tags: 'ACM · Pastilha · Textura · Pedra · Fachada completa' },
      { tipo: 'servico', foto: 'servico-placa-solar-1500', pos: '50% 62%', num: '03', h: 'Placa solar',
        p: 'Placa suja gera menos energia. Limpamos as placas de casas, comércios e indústrias sem riscar o vidro.',
        tags: 'Casas · Comércios · Condomínios · Galpões' },
      { tipo: 'servico', foto: 'servico-piso-1500', pos: '50% 45%', num: '04', h: 'Pisos e pedras',
        p: 'Pisos internos e externos, pedras e áreas de lazer de condomínios, empresas e casas, com o encardido e o limo fora.',
        tags: 'Porcelanato · Pedras · Calçadas · Pátios' },
      { tipo: 'fecho', foto: 'fecho-hora-azul-1920', pos: '50% 40%',
        h: 'Seu espaço <em>limpo e valorizado</em>',
        p: 'Mande uma foto do que precisa limpar e receba o orçamento. Atendemos Curitiba e Região Metropolitana.' },
    ],
    legenda: `
Do térreo às grandes alturas: é isso que a Novo Ambiente limpa em Curitiba e Região.

🪟 Vidros e fachadas de vidro, com rapel onde escada e haste não chegam
🏢 Fachadas de ACM, pastilha, textura e pedra
☀️ Placa solar, sem riscar o vidro
🧽 Pisos internos e externos e pedras

Limpeza pontual ou periódica, para casas, condomínios, empresas e indústrias.

📲 Mande uma foto pelo WhatsApp (41) 99779-9646 e receba o orçamento. O link está na bio.

#limpezadevidros #limpezadefachada #curitiba
`,
    info: `ordem: 1 de 3 · etiqueta: Post fixado
nota: o primeiro dos 3 fixados. Responde "o que vocês fazem" para quem chega pelo Google ou por indicação`,
  },

  {
    id: 'p2-seguranca', pasta: '02 Trabalho em altura com segurança', titulo: 'Trabalho em altura com segurança',
    slides: [
      { tipo: 'capa', foto: 'entrada-rapel-cel-1080', pos: '50% 30%', kicker: 'Trabalho em altura',
        h: 'Limpeza em altura <em>com segurança</em>',
        p: 'Treinamento, certificação e documentação de quem trabalha em altura.',
        arraste: 'Arraste para o lado' },
      { tipo: 'item', ico: 'i-altura', selo: 'NR-35', h: 'A norma do trabalho em altura',
        p: 'Profissionais capacitados conforme a NR-35 para execução segura de serviços em altura.',
        nota: 'A NR-35 é a norma de segurança para todo trabalho feito acima de 2 metros do chão.' },
      { tipo: 'item', ico: 'i-corda', selo: 'IRATA', h: 'Rapel com acesso por cordas',
        p: 'Profissionais certificados IRATA nível 1 ou 2 para serviços de acesso por cordas.',
        nota: 'É o rapel que limpa a pele de vidro de prédios e torres, onde escada e haste não chegam.' },
      { tipo: 'item', ico: 'i-proposta', selo: 'PGR<br>PCMSO<br>LTCAT', h: 'Documentação em ordem',
        p: 'Possuímos PGR, PCMSO e LTCAT. APR e OS podem ser elaboradas mediante solicitação e custo adicional.',
        nota: 'São os documentos que condomínios, administradoras e indústrias pedem antes de liberar o serviço.' },
      { tipo: 'fecho', foto: 'servico-altura', pos: '50% 30%',
        h: 'Antes de fechar, <em>pergunte</em>',
        p: 'Síndico, administradora ou empresa: na hora de contratar um serviço em altura, pergunte pelo treinamento e pela documentação da equipe.',
        cta: 'Fale com a gente' },
    ],
    legenda: `
Limpar vidro e fachada em altura pede mais do que equipamento.

✅ NR-35: profissionais capacitados para trabalho em altura
✅ IRATA nível 1 ou 2 no rapel, o acesso por cordas
✅ PGR, PCMSO e LTCAT. APR e OS sob solicitação

Se você é síndico, administradora ou cuida de uma empresa, pergunte por isso antes de contratar qualquer serviço em altura.

📲 Orçamento pelo WhatsApp (41) 99779-9646, link na bio.

#trabalhoemaltura #nr35 #limpezadefachada
`,
    info: `ordem: 2 de 3 · etiqueta: Post fixado
nota: responde "por que confiar". Os textos de NR-35, IRATA e documentação são os mesmos do site, que vocês mandaram em 25/11`,
  },

  {
    id: 'p3-orcamento', pasta: '03 Como pedir o orçamento', titulo: 'Como pedir o orçamento',
    slides: [
      { tipo: 'capa', foto: 'servico-vitrine', pos: '50% 20%', kicker: 'Como funciona',
        h: 'Orçamento <em>pelo WhatsApp</em>',
        p: 'Em três passos, sem sair de casa ou da empresa.',
        arraste: 'Veja como' },
      { tipo: 'passos', kicker: 'Passo a passo', h: 'Três passos <em>e a proposta chega</em>',
        itens: [
          { h: 'Mande fotos', p: 'Do vidro, da fachada, da placa solar ou do piso que precisa limpar.' },
          { h: 'Diga o bairro', p: 'E conte em poucas palavras o que precisa.' },
          { h: 'Receba a proposta', p: 'Ou marque uma visita técnica, quando o serviço pede.' },
        ] },
      { tipo: 'claro', kicker: 'Antes de fechar', h: 'O que todo cliente <em>pergunta</em>',
        itens: [
          { ico: 'i-loja', h: 'Formas de pagamento', p: 'Pix, dinheiro, cartão de débito ou crédito e boleto para empresas.' },
          { ico: 'i-proposta', h: 'Nota fiscal', p: 'Sim, emitimos nota fiscal.' },
          { ico: 'i-fone', h: 'Fim de semana', p: 'Atendemos fora do horário comercial e no fim de semana, com agendamento.' },
          { ico: 'i-agenda', h: 'Limpeza periódica', p: 'Semanal, quinzenal, mensal, trimestral ou semestral, com o plano montado para você.' },
        ] },
      { tipo: 'elogios', kicker: 'Quem já contratou', h: 'O que dizem <em>os clientes</em>',
        itens: [
          { n: 'Lisye D.', t: 'Nossa, atendimento incrível! Meus vidros ficaram irreconhecíveis!' },
          { n: 'Maykon B.', cargo: 'Síndico profissional', t: 'Ótima empresa, me atenderam super bem. Pessoal e equipamentos qualificados.' },
          { n: 'Jose Miguel R.', t: 'Serviço 5 estrelas, os moços que vieram aqui são muito competentes e atenciosos.' },
        ],
        fonte: 'Avaliações reais do nosso perfil no Google.' },
      { tipo: 'fecho', foto: 'fecho-hora-azul-1920', pos: '50% 40%',
        h: 'Mande a foto <em>e a gente orça</em>',
        p: 'Atendemos Curitiba e Região Metropolitana, com visita técnica quando o serviço pede.' },
    ],
    legenda: `
Pedir orçamento é simples:

1️⃣ Mande fotos do que precisa limpar
2️⃣ Diga o bairro e conte o que precisa
3️⃣ Receba a proposta, ou marque uma visita técnica

Aceitamos Pix, dinheiro, cartão e boleto para empresas, emitimos nota fiscal e atendemos no fim de semana com agendamento.

📲 WhatsApp (41) 99779-9646, link na bio.

#limpezadevidros #curitiba #orcamento
`,
    info: `ordem: 3 de 3 · etiqueta: Post fixado
nota: responde "como eu peço". Os 3 elogios são avaliações reais do perfil de vocês no Google`,
  },
];
