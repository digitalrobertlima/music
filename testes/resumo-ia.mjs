// Botão "Ver o texto para a IA": teto de letras em todas as combinações extremas, cópia e tamanho da caixa.
// Rodar: npm i playwright && node testes/resumo-ia.mjs   (sem internet: as fontes externas são bloqueadas)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const navegador = await chromium.launch(), p = await navegador.newPage({ viewport: { width: 390, height: 844 } });
const erros = []; let falhas = 0;
const ok = (n, c, x = '') => { console.log((c ? 'PASS  ' : 'FAIL  ') + n + (c ? '' : ' ' + x)); if (!c) falhas++; };
p.on('pageerror', (e) => erros.push(e.message));
await p.route(/^https?:/, (r) => r.abort());
await p.goto('file://' + fileURLToPath(new URL('../index.html', import.meta.url)));
await p.click('#qskip');
const maior = await p.evaluate(() => {
  const { st, STY, LEN, iaText } = __techno; let m = 0;
  const antes = JSON.stringify(st);
  STY.forEach((_, y) => { for (const e of [null, [4, 100, 100]]) for (const k of [0, 1, 85, 127]) { Object.assign(st, { y, e, m: k, p: [100, 100, 100, 100, 100], d: 5 }); m = Math.max(m, iaText().length); } });
  Object.assign(st, JSON.parse(antes)); return [m, __techno.IA_MAX];
});
ok('o maior texto possível cabe no teto', maior[0] <= maior[1], maior.join(' de '));
await p.click('#rnd');
await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.copiado = t; } } }));
await p.click('#ia');
const texto = await p.inputValue('#iatext');
ok('descreve a música aberta', texto.includes(await p.textContent('#name')) && /BPM/.test(texto) && !/undefined|NaN/.test(texto), texto);
await p.click('#iacopy');
ok('copia o que a pessoa viu', (await p.evaluate(() => window.copiado)) === texto && /Copiado/.test(await p.textContent('#iamsg')));
await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw 1; } } }));
await p.click('#iacopy');
ok('sem permissão, o texto fica marcado', await p.evaluate(() => { const t = document.getElementById('iatext'); return t.selectionEnd - t.selectionStart === t.value.length; }));
for (const w of [320, 390, 820, 1440, 1920]) {
  await p.setViewportSize({ width: w, height: 800 });
  ok(`caixa cabe em ${w}px`, await p.evaluate(() => { const r = document.getElementById('iabox').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && document.documentElement.scrollWidth <= innerWidth; }));
}
await p.click('#iaclose');
ok('sem erros', !erros.length, erros.join(' | '));
await navegador.close();
process.exit(falhas ? 1 : 0);
