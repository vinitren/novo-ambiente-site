// Miniaturas das fotos do topo (03/12/2026): cada foto em 32 px de largura, em base64, para ir embutida no HTML
// como fundo da foto do topo. No celular, enquanto a foto nítida chega, aparece a mesma cena borrada no lugar do
// fundo escuro; a foto entra por cima quando chega. Não atrasa nada: não é arquivo a mais, e a foto continua com
// preload e prioridade alta.
// Uso: node scripts/miniaturas.mjs  → img/miniaturas.json (rodar de novo quando trocar uma foto do topo)
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const FOTOS = ['entrada-vitrine-750', 'entrada-vitrine-larga-1600', 'servico-vidros-topo', 'servico-fachada-acm', 'servico-placa-solar', 'servico-piso'];
const LARGURA = 32;

const imgs = FOTOS.map((n, i) => `<img id="f${i}" data-n="${n}" src="data:image/webp;base64,${readFileSync(join(raiz, 'img', n + '.webp')).toString('base64')}">`).join('');
const desenha = `window.onload = () => { document.getElementById('o').textContent = JSON.stringify(Object.fromEntries(
  [...document.querySelectorAll('img')].map((img) => {
    const c = document.createElement('canvas'); c.width = ${LARGURA}; c.height = Math.round(${LARGURA} * img.naturalHeight / img.naturalWidth);
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height);
    return [img.dataset.n, c.toDataURL('image/webp', 0.6)];
  }))); };`;
const html = join(mkdtempSync(join(tmpdir(), 'miniaturas-')), 'm.html');
writeFileSync(html, `${imgs}<pre id="o"></pre><script>${desenha}</script>`);
const chrome = process.env.CHROME || 'C:/Users/Trentini/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe';
const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--virtual-time-budget=5000', '--dump-dom', pathToFileURL(html).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
const json = (dom.match(/<pre id="o">([\s\S]*?)<\/pre>/) || [])[1];
if (!json) throw new Error('o Chrome não desenhou as miniaturas');
const mini = JSON.parse(json.replaceAll('&amp;', '&').replaceAll('&quot;', '"'));
writeFileSync(join(raiz, 'img', 'miniaturas.json'), JSON.stringify(mini, null, 1) + '\n');
for (const [n, d] of Object.entries(mini)) console.log(n, d.length, 'caracteres');
