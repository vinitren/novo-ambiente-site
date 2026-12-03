// Ícones do site (03/12/2026): só o símbolo da logo (o rodo com os brilhos), centrado num quadrado marinho.
// O ícone antigo (05/11) era um recorte da logo inteira e cortava "O AMBIE" embaixo: aparecia assim na aba,
// no atalho do celular e na prévia de link do WhatsApp quando a imagem de compartilhamento não carregava.
// Uso: node scripts/icones.mjs  → img/icone.svg, img/icone-48.png, img/icone-180.png, img/icone-512.png
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const logo = readFileSync(join(raiz, 'img', 'logo.svg'), 'utf8');
const simbolo = logo.match(/<path[\s\S]*?\/>/g).slice(0, 12); // os 12 primeiros são o símbolo; o resto é o texto e a linha

/* caixa do símbolo medida no navegador (getBBox + a transformação da logo): x 20.91, y 1.0, 29.55 × 20.6 */
const cx = 20.91 + 29.55 / 2, cy = 1.0 + 20.6 / 2, lado = 29.55 / 0.7; // o símbolo ocupa 70% da largura
const x = (cx - lado / 2).toFixed(2), y = (cy - lado / 2).toFixed(2), l = lado.toFixed(2);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="${x} ${y} ${l} ${l}"><rect x="${x}" y="${y}" width="${l}" height="${l}" fill="#08192a"/>${simbolo.join('')}</svg>\n`;
writeFileSync(join(raiz, 'img', 'icone.svg'), svg);

/* PNG pelo Chrome: a página só termina de carregar depois da imagem; no load ela desenha cada tamanho num canvas
   e escreve o base64 na página, que o --dump-dom devolve */
const tam = [48, 180, 512];
const html = join(mkdtempSync(join(tmpdir(), 'icones-')), 'i.html');
const desenha = `window.onload = () => { const img = document.getElementById('i');
  document.getElementById('o').textContent = ${JSON.stringify(tam)}.map((t) => {
    const c = document.createElement('canvas'); c.width = c.height = t; const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, t, t); return t + ' ' + c.toDataURL('image/png').split(',')[1];
  }).join(' '); };`;
writeFileSync(html, `<img id="i" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"><pre id="o"></pre><script>${desenha}</script>`);
const chrome = process.env.CHROME || 'C:/Users/Trentini/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe';
const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--virtual-time-budget=3000', '--dump-dom', pathToFileURL(html).href], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const partes = (dom.match(/<pre id="o">([\s\S]*?)<\/pre>/) || [])[1]?.trim().split(' ') || [];
if (partes.length !== tam.length * 2) throw new Error('o Chrome não desenhou o ícone');
for (let i = 0; i < partes.length; i += 2) {
  writeFileSync(join(raiz, 'img', `icone-${partes[i]}.png`), Buffer.from(partes[i + 1], 'base64'));
  console.log(`img/icone-${partes[i]}.png`);
}
