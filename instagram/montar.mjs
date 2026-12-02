// Kit do Instagram de brinde (30/11/2026): os 3 posts fixados, com as fotos tratadas do site e o design dele.
// Uso: node instagram/montar.mjs            → monta instagram/dist/<post>.html e renderiza os JPG 1080×1350
//      node instagram/montar.mjs --so-html  → só o HTML (para abrir no navegador)
// Saída das imagens: Desktop\Clientes\Novo-Ambiente-Service\1-Site-e-GMN\criativos\2026-11-30-instagram-brinde\03 Posts\
// Regras: fotos só as do site (as de 28/11, com o equipamento deles); IA não desenha ferramenta; textos e números
// só os que o site já afirma (paginas.mjs). Termos proibidos (toldo, cobertura, telhado de vidro, pergolado,
// claraboia) em lugar nenhum.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { POSTS } from './posts.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const dist = join(aqui, 'dist');
const SAIDA = process.env.KIT_SAIDA || 'C:/Users/Trentini/Desktop/Clientes/Novo-Ambiente-Service/1-Site-e-GMN/criativos/2026-11-30-instagram-brinde/03 Posts';
mkdirSync(dist, { recursive: true });

/* os ícones do site (o sprite que o montar.mjs do site escreve no dist/index.html) */
/* o site tem mais de um sprite por página: junta todos os símbolos da home e das páginas de serviço */
const simbolos = new Map();
for (const f of ['index.html', 'limpeza-de-vidros/index.html', 'limpeza-de-placa-solar/index.html']) {
  for (const s of readFileSync(join(raiz, 'dist', f), 'utf8').match(/<symbol id="[^"]+"[\s\S]*?<\/symbol>/g) || []) simbolos.set(s.match(/id="([^"]+)"/)[1], s);
}
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${[...simbolos.values()].join('')}</svg>`;
const ico = (id, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

const img = (n) => pathToFileURL(join(raiz, 'img', n + '.webp')).href;
const css = readFileSync(join(aqui, 'kit.css'), 'utf8').replaceAll('url("../', `url("${pathToFileURL(raiz).href}/`);

const WA = '(41) 99779-9646';
const SITE = 'novoambienteservice.com.br';

const marca = (n, total) => `<header class="marca"><img src="${pathToFileURL(join(raiz, 'img', 'logo-branca.svg')).href}" alt=""><span class="pag">${n}/${total}</span></header>`;

const tipos = {
  capa: (s) => `<div class="foto"><img src="${img(s.foto)}" style="object-position:${s.pos || '50% 50%'}"></div><div class="veu"></div>
    <div class="texto"><p class="kicker">${s.kicker}</p><h1>${s.h}</h1><p class="sub">${s.p}</p></div>
    <p class="arraste">${s.arraste || 'Arraste para o lado'} ${ico('i-seta')}</p>`,

  servico: (s) => `<div class="foto alta"><img src="${img(s.foto)}" style="object-position:${s.pos || '50% 50%'}"></div><div class="veu curto"></div>
    <div class="painel"><span class="num">${s.num}</span><h2>${s.h}</h2><p>${s.p}</p><p class="tags">${s.tags}</p></div>`,

  item: (s) => `<div class="estampa"></div>
    <div class="item">${s.ico ? ico(s.ico, 'ico grande') : ''}<p class="selo${s.medio ? ' medio' : ''}">${s.selo}</p><h2>${s.h}</h2><p>${s.p}</p>${s.defs ? `<dl class="defs">${s.defs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${s.nota ? `<p class="nota">${s.nota}</p>` : ''}</div>`,

  passos: (s) => `<div class="estampa"></div>
    <div class="lista"><p class="kicker">${s.kicker}</p><h2>${s.h}</h2><ol>${s.itens.map((i, k) => `<li><span class="bola">${k + 1}</span><div><h3>${i.h}</h3><p>${i.p}</p></div></li>`).join('')}</ol></div>`,

  claro: (s) => `<div class="lista clara"><p class="kicker">${s.kicker}</p><h2>${s.h}</h2><ul>${s.itens.map((i) => `<li>${ico(i.ico)}<div><h3>${i.h}</h3><p>${i.p}</p></div></li>`).join('')}</ul></div>`,

  elogios: (s) => `<div class="lista clara"><p class="kicker">${s.kicker}</p><h2>${s.h}</h2><p class="estrelas">★★★★★</p>
    <div class="elogios">${s.itens.map((i) => `<blockquote><p>“${i.t}”</p><cite>${i.n}${i.cargo ? ` · ${i.cargo}` : ''}</cite></blockquote>`).join('')}</div><p class="fonte">${s.fonte}</p></div>`,

  /* 02/12: desenho novo (post 1) */
  capa2: (s) => `<div class="foto"><img src="${img(s.foto)}" style="object-position:${s.pos || '50% 50%'}"></div><div class="veu"></div>
    <div class="capa2"><h1>${s.h}</h1><p class="sub">${s.p}</p></div>
    <p class="barra"><span>${s.rodape}</span><span class="ir">${s.arraste || 'Arraste para o lado'} ${ico('i-seta')}</span></p>`,

  /* subir: a foto tem o formato do slide; quando o assunto está embaixo, ela sobe e a vidraça ocupa a largura toda (cheia) */
  servico2: (s, post) => `<div class="foto"><img src="${img(s.foto)}" style="object-position:${s.pos || '50% 50%'}${s.subir ? `;transform:translateY(-${s.subir})` : ''}"></div><div class="veu"></div>
    <div class="vidraca${s.cheia ? ' cheia' : ''}"><p class="indice">${post.slides.filter((x) => x.onde).map((x) => x.onde === s.onde ? `<b>${x.onde}</b>` : `<span>${x.onde}</span>`).join('')}</p>
    <h2>${s.h}</h2><p>${s.p}</p><p class="tags">${s.tags}</p></div>`,

  /* slide só de texto: a vidraça vira o slide inteiro; a sigla é a protagonista, sem ícone nem cartão */
  item2: (s, post) => `<div class="vidro">
    <p class="indice">${post.slides.filter((x) => x.onde).map((x) => x.onde === s.onde ? `<b>${x.onde}</b>` : `<span>${x.onde}</span>`).join('')}</p>
    <p class="selo${s.medio ? ' medio' : ''}">${s.medio ? s.selo.split(' · ').map((x) => `<span>${x}</span>`).join('') : s.selo}</p><h2>${s.h}</h2><p class="corpo">${s.p}</p>
    ${s.defs ? `<dl class="defs2">${s.defs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${s.nota ? `<p class="nota">${s.nota}</p>` : ''}</div>`,

  /* post 3: passos (a ordem é a informação: números grandes), perguntas em duas colunas, elogios em serifa */
  passos2: (s) => `<div class="vidro passos2"><h2 class="t2">${s.h}</h2>
    <ol>${s.itens.map((i, k) => `<li><span class="n">${k + 1}</span><div><h3>${i.h}</h3><p>${i.p}</p></div></li>`).join('')}</ol></div>`,

  faq2: (s) => `<div class="faq2"><h2 class="t2">${s.h}</h2>
    <dl>${s.itens.map((i) => `<div><dt>${i.h}</dt><dd>${i.p}</dd></div>`).join('')}</dl></div>`,

  elogios2: (s) => `<div class="vidro elogios2"><h2 class="t2">${s.h}</h2>
    <p class="estrelas2" aria-label="5 estrelas">${'<svg viewBox="0 0 24 24"><path d="M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6L2.6 9.4l6.6-.7z"/></svg>'.repeat(5)}</p>
    ${s.itens.map((i) => `<blockquote><p>“${i.t}”</p><cite>${i.n}${i.cargo ? ` · ${i.cargo}` : ''}</cite></blockquote>`).join('')}
    <p class="fonte2">${s.fonte}</p></div>`,

  fecho2: (s) => `<div class="foto"><img src="${img(s.foto)}" style="object-position:${s.pos || '50% 50%'}"></div><div class="veu"></div>
    <div class="fecho2"><h2>${s.h}</h2><p class="sub">${s.p}</p>
    <div class="fone">${ico('i-wa', 'ico wa')}<div><small>${s.cta || 'Orçamento pelo WhatsApp'}</small><strong>${WA}</strong></div></div>
    <p class="site">${SITE}</p></div>`,

  fecho: (s) => `<div class="foto"><img src="${img(s.foto)}" style="object-position:${s.pos || '50% 50%'}"></div><div class="veu forte"></div>
    <div class="texto"><h2 class="grande">${s.h}</h2><p class="sub">${s.p}</p>
    <div class="cta">${ico('i-wa', 'ico wa')}<div><p class="cta-r">${s.cta || 'Orçamento pelo WhatsApp'}</p><p class="cta-n">${WA}</p></div></div>
    <p class="site">${SITE}</p></div>`,
};

const pagina = (post) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${post.titulo}</title><style>${css}</style></head><body>${sprite}
${post.slides.map((s, i) => `<section class="slide t-${s.tipo}${post.v2 ? ' v2' : ''}">${tipos[s.tipo](s, post)}${post.v2 ? marca(i + 1, post.slides.length).replace(/<span class="pag">.*?<\/span>/, '').replace('logo-branca', ['item2', 'passos2', 'elogios2'].includes(s.tipo) ? 'logo-escura' : 'logo-branca') : s.tipo === 'claro' || s.tipo === 'elogios' ? marca(i + 1, post.slides.length).replace('logo-branca', 'logo-escura') : marca(i + 1, post.slides.length)}</section>`).join('\n')}
</body></html>`;

/* --so p1 monta só os posts cujo id começa assim (pra comparar um post sem mexer nos outros) */
const so = process.argv.includes('--so') ? process.argv[process.argv.indexOf('--so') + 1] : '';
const arquivos = [];
for (const post of POSTS.filter((p) => p.id.startsWith(so))) {
  const f = join(dist, post.id + '.html');
  writeFileSync(f, pagina(post));
  arquivos.push([post, f]);
}
console.log('HTML em', dist);
if (process.argv.includes('--so-html')) process.exit(0);

const { chromium } = await import('playwright');
const exe = process.env.CHROMIUM || 'C:/Users/Trentini/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe';
const b = await chromium.launch(existsSync(exe) ? { executablePath: exe } : {});
const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
for (const [post, f] of arquivos) {
  const pasta = join(SAIDA, post.pasta);
  mkdirSync(pasta, { recursive: true });
  await p.goto(pathToFileURL(f).href, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const slides = await p.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    await slides[i].screenshot({ path: join(pasta, String(i + 1).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  writeFileSync(join(pasta, 'legenda.txt'), post.legenda.trim() + '\n');
  writeFileSync(join(pasta, 'info.txt'), post.info.trim() + '\n');
  console.log(post.pasta, slides.length, 'imagens');
}
await b.close();
