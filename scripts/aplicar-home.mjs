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
const { projects, services, complementaryServices } = await import(pathToFileURL(P('src/data.js')).href);
const OPCOES = [...services.map((x) => x[0]), ...complementaryServices, ...home.NOVOS_SERVICOS_FORM];

const SECTIONS = [
  { id: 'solucoes', open: '<section class="expertise section', html: home.solutionsSection(), call: '${solutionsSection()}' },
  { id: 'portfolio', open: '<section class="portfolio section', html: home.portfolioSection(projects), call: '${portfolioSection(projects)}' },
  { id: 'diferenciais', open: '<section class="difference section', html: home.bridgeSection() + '\n' + home.differenceSection(), call: '${bridgeSection()}\n${differenceSection()}' },
  { id: 'metodologia', open: '<section class="process section', html: home.processSection(), call: '${processSection()}' },
  { id: 'contato', open: '<section class="contact section', html: home.contactSection(OPCOES), call: '${contactSection([...services.map(s=>s[0]),...complementaryServices,...NOVOS_SERVICOS_FORM])}' },
  { id: 'rodape', open: '<footer class="section"', close: '</footer>', html: home.footerSection(), call: '${footerSection()}' },
];

// Substitui a seção (pela tag de abertura até o </section> correspondente) ou o bloco entre marcadores.
function replaceSection(src, { id, open, html, close = '</section>' }, file) {
  const m1 = `<!--gx:${id}-->`, m2 = `<!--/gx:${id}-->`;
  let a = src.indexOf(m1), b;
  if (a >= 0) b = src.indexOf(m2, a) + m2.length;
  else {
    a = src.indexOf(open);
    if (a < 0) throw new Error(`${file}: seção "${id}" não encontrada`);
    b = src.indexOf(close, a) + close.length;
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
if (s.includes('${rl.map(e=>`<option>${e}</option>`).join("")}</select>') && !s.includes('<!--gx:contato-->')) s = once(s, '${rl.map(e=>`<option>${e}</option>`).join("")}</select>',
  '${rl.map(e=>`<option>${e}</option>`).join("")}' + home.NOVOS_SERVICOS_FORM.map((n) => `<option>${n}</option>`).join('') + '</select>', f);
// Motion leve das novas seções.
s = s.split('import("./home/hx.js");').join('');
s = once(s, 'import("./connect-graph.js").then(o=>o.initConnectGraph());', 'import("./connect-graph.js").then(o=>o.initConnectGraph());import("./home/hx.js");', f);
// Portfólio antigo: a revelação por GSAP (.project) não tem mais alvo.
if (!s.includes('function Mf(){if(!document.querySelector(".project"))return;')) s = once(s, 'function Mf(){', 'function Mf(){if(!document.querySelector(".project"))return;', f);
// Trilho lateral: rótulos das seções redesenhadas.
s = s.replace('[".difference","Conexão"]', '[".difference","Diferenciais"]');
// Etapa 3: animações de Metodologia/Contato/Rodapé antigos (alvos removidos) e cena 3D do CTA antigo.
s = s.replace('[".process .section-title h2",".contact h2"].forEach(e=>Sf(H(e),26,$,vt.soft))', '[].forEach(e=>e)');
{ const a = s.indexOf(',$.to(".process-line span"'), b = s.indexOf('}function Mf(', a); if (a > 0 && b > a) s = s.slice(0, a) + s.slice(b); }
s = s.replace(',$.to(".grid-dissolve i",{opacity:0,ease:B.scroll,stagger:{each:.02,from:"random"},scrollTrigger:{trigger:".process",start:"top 90%",end:"top 25%",scrub:vt.base}})', '');
s = s.replace('...r?[]:[{el:H("#cta-scene"),preset:"cta",fallback:null}]', '...[]');
s = s.replace('[".process","Jornada"]', '[".process","Metodologia"]');
// Parallax dos cards antigos do portfólio (alvo removido).
s = s.replace('$.to(".project:nth-child(even) > a",{y:-70,ease:B.scroll,scrollTrigger:{trigger:".project-grid",start:"top bottom",end:"bottom top",scrub:vt.soft}});', '');
fs.writeFileSync(P(f), s);

// 2) HTML pré-renderizado (indexação sem JS).
f = 'dist/index.html'; s = fs.readFileSync(P(f), 'utf8');
s = s.replace('data-target=".process"><b>06</b><em>Jornada</em>', 'data-target=".process"><b>06</b><em>Metodologia</em>');
for (const sec of SECTIONS) s = replaceSection(s, sec, f);
s = s.replace(/(<select name="service">[\s\S]*?)(<\/select>)/, (m, a, b) => a.includes(home.NOVOS_SERVICOS_FORM[0]) ? m : a + home.NOVOS_SERVICOS_FORM.map((n) => `<option>${n}</option>`).join('') + b);
fs.writeFileSync(P(f), s);

// 3) Fonte: render.js usa as mesmas funções.
f = 'src/render.js'; s = fs.readFileSync(P(f), 'utf8');
s = s.replace(/^import \{[^}]*\} from '\.\/home\/secoes\.js';\n/m, '');
s = s.replace(/^(import [^\n]*\n)/, `$1import { solutionsSection, portfolioSection, bridgeSection, differenceSection, processSection, contactSection, footerSection, NOVOS_SERVICOS_FORM } from './home/secoes.js';\n`);
if (!s.includes('${bridgeSection()}')) s = s.replace('${differenceSection()}', '${bridgeSection()}\n${differenceSection()}');
for (const { id, open, call, close = '</section>' } of SECTIONS) {
  if (s.includes(call)) continue;
  const a = s.indexOf(open); if (a < 0) throw new Error(`render.js: ${id}`);
  const b = s.indexOf(close, a) + close.length;
  s = s.slice(0, a) + call + s.slice(b);
}
s = s.replace("${complementaryServices.map(s=>`<option>${s}</option>`).join('')}</select>", "${complementaryServices.map(s=>`<option>${s}</option>`).join('')}${NOVOS_SERVICOS_FORM.map(s=>`<option>${s}</option>`).join('')}</select>");
fs.writeFileSync(P(f), s);
// 4) Ordem da home (15/12): serviços logo após o Hero; o "Sobre" saiu da home e virou a página /sobre/
//    (scripts/gerar-sobre.mjs);
//    a faixa "TECNOLOGIA. CRIATIVIDADE. RESULTADOS." sai (repetia a mensagem do Hero).
const RAIL_OLD = /\[\["\.hero","Início"\],\["\.about","Estúdio"\],\["\.expertise","Serviços"\],\["\.manifesto","Manifesto"\],\["\.portfolio","Projetos"\],/;
const RAIL_NEW = '[[".hero","Início"],[".expertise","Serviços"],[".manifesto","Manifesto"],[".portfolio","Projetos"],';
const RAIL_MID = '[".portfolio","Projetos"],[".about","Estúdio"],';
const NAV_OLD = '<a href="#sobre">O estúdio</a><a href="#expertise">Serviços</a><a href="#projetos">Projetos</a>';
const NAV_MID = '<a href="#expertise">Serviços</a><a href="#projetos">Projetos</a><a href="#sobre">O estúdio</a>';
const NAV_NEW = '<a href="#expertise">Serviços</a><a href="#projetos">Projetos</a><a href="/sobre/">Sobre</a>';
function reorder(src, file, kinetic) {
  const cut = (id) => { const a = src.indexOf(`<!--gx:${id}-->`), m2 = `<!--/gx:${id}-->`, b = src.indexOf(m2, a) + m2.length; if (a < 0) throw new Error(`${file}: ${id}`); const blk = src.slice(a, b); src = src.slice(0, a) + src.slice(b); return blk; };
  if (src.includes('<!--gx:sobre-->')) { cut('sobre'); src = src.replace(/(<!--\/gx:portfolio-->)\n(?=\n|<)/, '$1'); }
  if (kinetic && src.includes(kinetic)) src = src.replace(kinetic, '');
  return src.split(NAV_OLD).join(NAV_NEW).split(NAV_MID).join(NAV_NEW);
}
f = 'dist/assets/index-CBogC_Xj.js'; s = fs.readFileSync(P(f), 'utf8');
s = reorder(s, f, '\n${Ku(["TECNOLOGIA.","CRIATIVIDADE.","RESULTADOS."])}').replace(RAIL_OLD, RAIL_NEW).replace(RAIL_MID, '[".portfolio","Projetos"],');
// sem a seção .about, a linha animada dela não tem mais gatilho
if (!s.includes('function Pf(){if(!document.querySelector(".about"))return;')) s = once(s, 'function Pf(){', 'function Pf(){if(!document.querySelector(".about"))return;', f);
fs.writeFileSync(P(f), s);
f = 'dist/index.html'; s = fs.readFileSync(P(f), 'utf8');
s = s.replace(/\n<section class="statement"[\s\S]*?<\/section>/, '');
s = reorder(s, f);
s = s.replace(/<span class="rail-tick" data-target="\.about"><b>0\d<\/b><em>Estúdio<\/em><\/span>/, '');
s = s.replace(/<span class="rail-tick" data-target="(\.[a-z]+)"><b>0\d<\/b>/g, ((n) => (m, t) => `<span class="rail-tick" data-target="${t}"><b>${String(n++).padStart(2, '0')}</b>`)(0));
fs.writeFileSync(P(f), s);
f = 'src/render.js'; s = fs.readFileSync(P(f), 'utf8');
s = s.replace("${aboutSection()}\n${kineticStatement(['TECNOLOGIA.','CRIATIVIDADE.','RESULTADOS.'])}\n", '').replace('${portfolioSection(projects)}\n${aboutSection()}', '${portfolioSection(projects)}');
s = s.replace(",['.about','Estúdio']", '');
s = s.replace('<a href="#inicio">Início</a><a href="#expertise">Serviços</a><a href="#projetos">Projetos</a><a href="#sobre">Sobre a GX</a><a class="nav-cta" href="#contato">Contato ${arrow}</a>', '<a href="#expertise">Serviços</a><a href="#projetos">Projetos</a><a href="/sobre/">Sobre</a><a class="nav-cta" href="#contato">Vamos conversar ${arrow}</a>');
s = s.replace("[['.hero','Início'],['.about','Estúdio'],['.expertise','Serviços'],['.manifesto','Manifesto'],['.portfolio','Projetos'],", "[['.hero','Início'],['.expertise','Serviços'],['.manifesto','Manifesto'],['.portfolio','Projetos'],['.about','Estúdio'],");
fs.writeFileSync(P(f), s);
console.log('Ordem: hero, serviços, manifesto, portfólio, diferenciais… (Sobre em /sobre/)');

console.log('Seções aplicadas: soluções, portfólio, diferenciais, metodologia, contato, rodapé (bundle, dist/index.html, src/render.js)');

// Aviso de cookies (LGPD) na home: CSS + script antes de </head>, uma vez só.
{
  const fIdx = path.join(ROOT, 'dist/index.html');
  let h = fs.readFileSync(fIdx, 'utf8');
  if (!h.includes('/assets/consentimento/consent.js')) {
    h = h.replace('</head>', '  <link rel="stylesheet" href="/assets/consentimento/consent.css">\n  <script src="/assets/consentimento/consent.js" defer></script>\n</head>');
    fs.writeFileSync(fIdx, h);
    console.log('Aviso de cookies ligado na home.');
  }
}

// Botão flutuante do WhatsApp na home (canto inferior direito), uma vez só.
{
  const fIdx = path.join(ROOT, 'dist/index.html');
  let h = fs.readFileSync(fIdx, 'utf8');
  if (!h.includes('/assets/flutuante/wa-float.js')) {
    h = h.replace('</head>', '  <link rel="stylesheet" href="/assets/flutuante/wa-float.css">\n  <script src="/assets/flutuante/wa-float.js" defer></script>\n</head>');
    fs.writeFileSync(fIdx, h);
    console.log('Botão flutuante do WhatsApp ligado na home.');
  }
}
