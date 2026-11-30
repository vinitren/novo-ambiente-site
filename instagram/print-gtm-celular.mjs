// 30/11: print do site de teste (node site/montar.mjs --teste, servido em 127.0.0.1:4455) no celular, com a bolinha
// de WhatsApp que o GTM deles monta: fechada, aberta e com os campos preenchidos (sem enviar).
// Uso: node instagram/print-gtm-celular.mjs <pasta-de-saida>
import { chromium, devices } from 'playwright';
const saida = process.argv[2] || '.';
const nav = await chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ ...devices['iPhone 13'] });
const p = await ctx.newPage();
const enviados = [];
p.on('requestfinished', (r) => { if (/google|doubleclick|facebook|script\.google/.test(r.url())) enviados.push(r.url().slice(0, 80)); });
for (const [nome, url, rolar] of [['home', '/', 1500], ['vidros', '/limpeza-de-vidros/', 1800]]) {
  await p.goto('http://127.0.0.1:4455' + url, { waitUntil: 'networkidle' });
  await p.waitForSelector('.mbz-whatsapp-fab');
  await p.evaluate((y) => window.scrollTo(0, y), rolar);
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${saida}/celular-${nome}-bolinha.png` });
}
await p.click('.mbz-whatsapp-fab');
await p.waitForTimeout(700);
await p.screenshot({ path: `${saida}/celular-janelinha-aberta.png` });
await p.fill('input[name="form_fields[name]"]', 'Teste');
await p.fill('input[name="form_fields[telefone]"]', '41999999999');
const digitou = await p.inputValue('input[name="form_fields[name]"]');
const fab = await p.$eval('.mbz-whatsapp-fab', (e) => e.getBoundingClientRect().toJSON());
const barra = await p.$eval('.barra-fixa', (e) => e.getBoundingClientRect().toJSON()).catch(() => null);
console.log(JSON.stringify({ digitou, fab, barra, enviados }, null, 1));
await nav.close();
