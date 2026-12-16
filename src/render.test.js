import test from 'node:test';
import assert from 'node:assert/strict';
import { renderHome } from './render.js';
import { NOVOS_SERVICOS_FORM as NOVOS } from './home/secoes.js';
import { services, projects as todos } from './data.js';
// Portfólio da home mostra só as marcas com logo oficial (Área Monitorada, VDM3D e Loja Fênix saíram a pedido).
const projects = todos.filter((p) => !['Área Monitorada', 'VDM3D', 'Loja Fênix'].includes(p.name));
import { techIcon } from './components.js';
import { GX_SHAPES, GX_ASPECT } from './brand/gx-mark.js';

const html = renderHome();

test('solutions: 3 categories, every service page linked, the rest goes to the contact form', () => {
  const sol = html.slice(html.indexOf('class="expertise section hx-solutions'), html.indexOf('<!--/gx:solucoes-->'));
  assert.equal((sol.match(/class="hx-card-li"/g) || []).length, 20); assert.equal((sol.match(/ data-top /g) || []).length, 8);
  ['marketplaces', 'e-commerce', 'lives-de-vendas', 'marketing-digital', 'desenvolvimento-de-sites', 'social-media', 'producao-audiovisual', 'design-digital', 'gestao-de-trafego', 'landing-pages']
    .forEach((slug) => assert.ok(sol.includes(`href="/servicos/${slug}/"`), slug));
  // serviços sem página levam data-service e existem como opção no formulário
  const select = html.slice(html.indexOf('<select name="service">'), html.indexOf('</select>'));
  [...sol.matchAll(/data-service="([^"]+)"/g)].forEach(([, name]) => assert.ok(select.includes(`<option>${name}</option>`), name));
});

test('hero: objective description, two CTAs and no removed blocks', () => {
  assert.ok(html.includes('Criamos sites, lojas virtuais e estratégias digitais para sua empresa vender mais.'));
  assert.match(html, /<a class="button" href="#contato">INICIAR UM PROJETO/);
  assert.match(html, /<a class="text-link" href="#expertise">CONHECER SERVIÇOS/);
  ['class="sales"', 'SEU PRODUTO', 'hero-services', 'hero-marquee', 'hero-foot', 'hero-hud'].forEach((t) => assert.ok(!html.includes(t), t));
});

test('decorative motion layers are hidden from assistive tech', () => {
  ['hero-rings', 'hero-lines', 'manifesto-lines', 'scroll-rail', 'cursor-light', 'nature-bg', 'nature-gx', 'gx-fallback'].forEach((cls) => {
    const re = new RegExp(`class="${cls}[^"]*"[^>]*aria-hidden="true"|aria-hidden="true"[^>]*class="${cls}`);
    assert.match(html, re, cls);
  });
});

test('ids are unique and projects keep their real links', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  projects.forEach((p) => assert.ok(html.includes(`href="${p.url}"`)));
});

test('icons can be drawn: every shape carries pathLength=1', () => {
  const svg = techIcon('palette');
  const shapes = svg.match(/<(path|circle|ellipse|rect)\b[^>]*>/g);
  assert.ok(shapes.length > 0);
  shapes.forEach((s) => assert.match(s, /pathLength="1"/));
});

test('visible copy is in Portuguese (no leftover English UI phrases)', () => {
  const text = html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ');
  ['DIGITAL IN MOTION', 'THE FUTURE IS BUILT HERE', 'RENDER / LIVE', 'YOUR NEXT', 'LET’S', 'ADD TO BAG', 'FORM + FUNCTION', 'CODE × CONNECTION', 'EXPLORAR NOSSO TRABALHO'].forEach((en) => assert.ok(!text.includes(en), en));
});

test('the GX mark is the traced official symbol, emitted once and reused', () => {
  assert.equal(GX_SHAPES.length, 1);
  assert.ok(GX_SHAPES[0].outer.length > 200 && GX_SHAPES[0].holes.length === 1);
  assert.ok(GX_ASPECT > 1.5 && GX_ASPECT < 1.6);
  assert.equal((html.match(/id="gx-path"/g) || []).length, 1);
  assert.ok((html.match(/href="#gx-path"/g) || []).length >= 8);
});

test('portfolio and differentials: every real project shown, 4 differentials, rail labels', () => {
  const html = renderHome();
  assert.equal((html.match(/class="hx-logo hx-rv"/g) || []).length, projects.length);
  projects.forEach((p) => assert.ok(html.includes(`<strong>${p.name}</strong>`)));
  assert.equal((html.match(/class="hx-diff-item"/g) || []).length, 4);
  assert.ok(html.includes('<em>Diferenciais</em>') || html.includes("Diferenciais"));
});

test('methodology, contact and footer: 6 steps, working form fields, real contacts', () => {
  const html = renderHome();
  assert.equal((html.match(/class="hx-step"/g) || []).length, 6);
  ['id="briefing"', 'name="name"', 'name="email"', 'name="phone"', 'name="service"', 'name="message"', 'class="form-status"'].forEach((t) => assert.ok(html.includes(t), t));
  NOVOS.forEach((n) => assert.ok(html.includes(`<option>${n}</option>`), n));
  ['mailto:sac@gxsmart.com.br', 'https://wa.me/5511977085852', 'https://www.instagram.com/gxsmartofc/'].forEach((u) => assert.ok(html.includes(u), u));
});

test('home order: services right after the hero; About lives on /sobre/', () => {
  const html = renderHome();
  const at = (t) => { const i = html.indexOf(t); assert.ok(i >= 0, t); return i; };
  const ordem = ['class="hero"', 'id="expertise"', 'class="manifesto"', 'id="projetos"', 'class="difference', 'class="process', 'id="contato"'].map(at);
  ordem.slice(1).forEach((v, i) => assert.ok(v > ordem[i], `ordem ${i}`));
  assert.ok(!html.includes('class="statement"') && !html.includes('id="sobre"'));
  assert.ok(html.includes('<a href="/sobre/">Sobre</a>'));
});

test('second WhatsApp number (11) 98866-3489 was removed', () => {
  const html = renderHome();
  assert.ok(!html.includes('988663489') && !html.includes('98866-3489'));
});
