#!/usr/bin/env node
/**
 * Aplica as seções redesenhadas da home (src/home/secoes.js) ao bundle, a dist/index.html e a src/render.js.
 *   node scripts/aplicar-home.mjs
 * Seções protegidas (Hero e "Ideias que transformam"/manifesto) nunca são tocadas.
 * Usa marcadores <!--gx:id--> ... <!--/gx:id--> para poder ser executado novamente.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (p) => path.join(ROOT, p);
const home = await import(pathToFileURL(P('src/home/secoes.js')).href);
const { projects } = await import(pathToFileURL(P('src/data.js')).href);

const SECTIONS = [
  { id: 'sobre', open: '<section class="about section', html: home.aboutSection(), call: '${aboutSection()}' },
  { id: 'solucoes', open: '<section class="expertise section', html: home.solutionsSection(), call: '${solutionsSection()}' },
  { id: 'portfolio', open: '<section class="portfolio section', html: home.portfolioSection(projects), call: '${portfolioSection(projects)}' },
  { id: 'diferenciais', open: '<section class="difference section', html: home.differenceSection(), call: '${differenceSection()}' },
];

// Substitui a seção (pela tag de abertura até o </section> correspondente) ou o bloco entre marcadores.
function replaceSection(src, { id, open, html }, file) {
  const m1 = `<!--gx:${id}-->`, m2 = `<!--/gx:${id}-->`;
  let a = src.indexOf(m1), b;
  if (a >= 0) b = src.indexOf(m2, a) + m2.length;
  else {
    a = src.indexOf(open);
    if (a < 0) throw new Error(`${file}: seção "${id}" não encontrada`);
    b = src.indexOf('</section>', a) + '</section>'.length;
    // seção com seções internas não é esperada aqui
    if (src.slice(a + 1, b).includes('<section')) throw new Error(`${file}: seção "${id}" tem seção aninhada`);
  }
  return src.slice(0, a) + m1 + html + m2 + src.slice(b);
}
const once = (s, a, b, f) => { if (s.includes(b) && !s.includes(a)) return s; const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${f}: trecho x${n}: ${a.slice(0, 60)}`); return s.replace(a, () => b); };

// 1) Bundle: o HTML entra num template literal — escapar crases e ${.
const tplEsc = (h) => h.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
let f = 'dist/assets/index-CBogC_Xj.js', s = fs.readFileSync(P(f), 'utf8');
for (const sec of SECTIONS) s = replaceSection(s, { ...sec, html: tplEsc(sec.html) }, f);
// Animações das seções antigas (alvos removidos) saem; ".about h2" não recebe mais o parallax de palavras.
{
  const a = s.indexOf('function Af(){'), k = s.indexOf('[".about h2",', a);
  if (a >= 0 && k > a) s = s.slice(0, a + 'function Af(){'.length) + '["' + s.slice(k + '[".about h2","'.length);
}
// Novos serviços no formulário de contato (os itens sem página levam data-service até ele).
s = once(s, '${rl.map(e=>`<option>${e}</option>`).join("")}</select>',
  '${rl.map(e=>`<option>${e}</option>`).join("")}' + home.NOVOS_SERVICOS_FORM.map((n) => `<option>${n}</option>`).join('') + '</select>', f);
// Motion leve das novas seções.
s = s.split('import("./home/hx.js");').join('');
s = once(s, 'import("./connect-graph.js").then(o=>o.initConnectGraph());', 'import("./connect-graph.js").then(o=>o.initConnectGraph());import("./home/hx.js");', f);
// Portfólio antigo: a revelação por GSAP (.project) não tem mais alvo.
if (!s.includes('function Mf(){if(!document.querySelector(".project"))return;')) s = once(s, 'function Mf(){', 'function Mf(){if(!document.querySelector(".project"))return;', f);
// Trilho lateral: rótulos das seções redesenhadas.
s = s.replace('[".difference","Conexão"]', '[".difference","Diferenciais"]');
// Parallax dos cards antigos do portfólio (alvo removido).
s = s.replace('$.to(".project:nth-child(even) > a",{y:-70,ease:B.scroll,scrollTrigger:{trigger:".project-grid",start:"top bottom",end:"bottom top",scrub:vt.soft}});', '');
fs.writeFileSync(P(f), s);

// 2) HTML pré-renderizado (indexação sem JS).
f = 'dist/index.html'; s = fs.readFileSync(P(f), 'utf8');
for (const sec of SECTIONS) s = replaceSection(s, sec, f);
s = s.replace(/(<select name="service">[\s\S]*?)(<\/select>)/, (m, a, b) => a.includes(home.NOVOS_SERVICOS_FORM[0]) ? m : a + home.NOVOS_SERVICOS_FORM.map((n) => `<option>${n}</option>`).join('') + b);
fs.writeFileSync(P(f), s);

// 3) Fonte: render.js usa as mesmas funções.
f = 'src/render.js'; s = fs.readFileSync(P(f), 'utf8');
s = s.replace(/^import \{[^}]*\} from '\.\/home\/secoes\.js';\n/m, '');
s = s.replace(/^(import [^\n]*\n)/, `$1import { aboutSection, solutionsSection, portfolioSection, differenceSection, NOVOS_SERVICOS_FORM } from './home/secoes.js';\n`);
for (const { id, open, call } of SECTIONS) {
  if (s.includes(call)) continue;
  const a = s.indexOf(open); if (a < 0) throw new Error(`render.js: ${id}`);
  const b = s.indexOf('</section>', a) + '</section>'.length;
  s = s.slice(0, a) + call + s.slice(b);
}
s = s.replace("${complementaryServices.map(s=>`<option>${s}</option>`).join('')}</select>", "${complementaryServices.map(s=>`<option>${s}</option>`).join('')}${NOVOS_SERVICOS_FORM.map(s=>`<option>${s}</option>`).join('')}</select>");
fs.writeFileSync(P(f), s);
console.log('Seções aplicadas: sobre, soluções, portfólio, diferenciais (bundle, dist/index.html, src/render.js)');
