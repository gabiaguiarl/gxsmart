#!/usr/bin/env node
/**
 * Gera a página institucional /sobre/ (HTML estático, indexável).
 *   node scripts/gerar-sobre.mjs
 * Saída: dist/sobre/index.html. Cabeçalho e rodapé vêm da home (dist/index.html), com âncoras convertidas para "/#...".
 * Diferenciais e Metodologia reaproveitam as mesmas seções da home (src/home/secoes.js).
 * Estilos: CSS base + layout-refined.css + servicos/servico.css + sobre/sobre.css. Motion: servico.js e home/hx.js (sem GSAP).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const { differenceSection, processSection } = await import(pathToFileURL(path.join(ROOT, 'src/home/secoes.js')).href);
const { WHATSAPP } = await import(pathToFileURL(path.join(ROOT, 'src/servicos/dados.js')).href);

const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const slice = (open, close) => { const a = home.indexOf(open); const b = home.indexOf(close, a); if (a < 0 || b < 0) throw new Error('Trecho não encontrado: ' + open); return home.slice(a, b + close.length); };
const toHome = (html) => html.replace(/href="#inicio"/g, 'href="/"').replace(/href="#([\w-]+)"/g, 'href="/#$1"');
const header = toHome(slice('<header class="header">', '</header>')).replace('<span class="header-current" aria-hidden="true"></span>', '')
  .replace('<a href="/sobre/">Sobre</a>', '<a href="/sobre/" aria-current="page">Sobre</a>');
const footer = toHome(slice('<footer', '</footer>'));
const baseCss = (home.match(/href="(\/assets\/index-[\w-]+\.css)"/) || [])[1];
if (!baseCss) throw new Error('CSS base da home não encontrado');

const ICO = {
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  store: '<path d="M4 10h16l-1-5H5z"/><path d="M5 10v9h14v-9"/><path d="M10 19v-5h4v5"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  hands: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14c3 .2 5 2.4 5 5.5"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
};
const ico = (k) => `<svg class="sb-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICO[k]}</svg>`;
const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá, GX Smart! Quero conversar sobre um projeto.')}`;

const VALORES = [
  ['Proximidade', 'Contato direto e presencial sempre que necessário.'],
  ['Escuta ativa', 'Compreender o negócio antes de propor soluções.'],
  ['Respeito à identidade', 'A essência e a cultura de cada empresa em primeiro lugar.'],
  ['Transparência', 'Acordos claros, do orçamento à entrega.'],
];
// Como atendemos: o jeito humano de trabalhar da GX Smart (informado pela cliente em 16/12).
const ATENDIMENTO = [
  ['phone', 'Conversa inicial', 'Primeiro contato por telefone para conhecer a empresa, seus objetivos e o momento do negócio.'],
  ['store', 'Visita presencial', 'Conhecemos a operação no local para compreender, na prática, como o negócio funciona.'],
  ['heart', 'Imersão na essência', 'Missão, valores e cultura da empresa orientam cada decisão de design e tecnologia.'],
  ['hands', 'Acompanhamento próximo', 'Cada etapa é conduzida em contato direto com o cliente, sem intermediários.'],
];

const desc = 'Conheça a GX Smart: estúdio digital em São Paulo com atendimento próximo e presencial, que compreende a essência de cada empresa antes de desenvolver soluções digitais.';
const page = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#050505" />
  <title>Sobre a GX Smart | Estúdio digital</title>
  <meta name="description" content="${desc}" />
  <link rel="canonical" href="/sobre/" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Sobre a GX Smart" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:locale" content="pt_BR" />
  <link rel="icon" href="/assets/favicon.png" />
  <link rel="stylesheet" href="${baseCss}">
  <link rel="stylesheet" href="/assets/layout-refined.css">
  <link rel="stylesheet" href="/assets/servicos/servico.css">
  <link rel="stylesheet" href="/assets/sobre/sobre.css">
  <script>/* revela conteúdo com animação; se o JS falhar, tudo aparece em 3s */document.documentElement.classList.add("sv-js");setTimeout(function(){document.documentElement.classList.add("sv-done")},3000)</script>
  <script type="module" src="/assets/servicos/servico.js"></script>
  <script type="module" src="/assets/home/hx.js"></script>
  <link rel="stylesheet" href="/assets/consentimento/consent.css">
  <script src="/assets/consentimento/consent.js" defer></script>
  <link rel="stylesheet" href="/assets/flutuante/wa-float.css">
  <script src="/assets/flutuante/wa-float.js" defer></script>
</head>
<body class="sv-page sb-page">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
${header}
<div class="sv-progress" aria-hidden="true"><span></span></div>
<main id="conteudo">
  <section class="sb-hero" aria-labelledby="sb-title">
    <svg class="sb-rings" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="170"/><circle cx="300" cy="300" r="240"/><circle cx="300" cy="300" r="296"/></svg>
    <div class="sv-wrap">
      <nav class="sv-crumbs" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Sobre</span></nav>
      <p class="eyebrow sv-rv"><span class="dot"></span> Sobre a GX Smart</p>
      <h1 id="sb-title" class="sv-rv">TECNOLOGIA FEITA <em>DE PERTO</em> PARA O SEU NEGÓCIO.</h1>
      <p class="sb-lead sv-rv">Antes de propor qualquer solução, conversamos, visitamos e ouvimos. Esse entendimento próximo de cada empresa orienta os sites, lojas e estratégias que desenvolvemos.</p>
      <div class="sv-actions sv-rv">
        <a class="button" href="${wa}" target="_blank" rel="noopener noreferrer">Fale com a GX Smart <span aria-hidden="true">↗</span></a>
        <a class="text-link" href="/#expertise">Ver serviços <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <section class="sb-who" aria-labelledby="sb-who-t">
    <div class="sv-wrap sb-split">
      <div>
        <p class="sv-kicker sb-k">Quem somos</p>
        <h2 id="sb-who-t" class="sv-rv">Pessoas por trás de cada projeto.</h2>
      </div>
      <div class="sb-who-side">
        <p class="sv-rv">Acreditamos que bons resultados digitais começam pelo conhecimento profundo de cada negócio. Por isso, antes de desenvolver um site, uma loja ou uma campanha, buscamos compreender a história, o modelo de atendimento e os diferenciais de cada cliente.</p>
        <ul class="sb-facts sv-rv">
          <li>${ico('pin')}<span>Estúdio digital em São Paulo</span></li>
          <li>${ico('phone')}<span>Atendimento por telefone, WhatsApp e e-mail</span></li>
          <li>${ico('store')}<span>Visitas presenciais à sua empresa</span></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="sb-care" aria-labelledby="sb-care-t">
    <div class="sv-wrap">
      <div class="sb-care-head">
        <p class="sv-kicker sb-k">Como atendemos</p>
        <div class="sv-rv"><h2 id="sb-care-t">Entender antes de <em>criar.</em></h2></div>
      </div>
      <ol class="sb-care-list">
        ${ATENDIMENTO.map(([ic, t, d], k) => `<li class="sv-rv" style="--d:${k}"><span class="sb-care-n">${String(k + 1).padStart(2, '0')}</span>${ico(ic)}<h3>${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="sb-purpose" aria-labelledby="sb-purpose-t">
    <div class="sv-wrap">
      <p class="sv-kicker">Nosso propósito</p>
      <div class="sv-rv"><h2 id="sb-purpose-t">Estar próximo de cada cliente para compreender a essência do negócio e transformá-la em <em>resultados reais.</em></h2></div>
    </div>
  </section>

  <section class="sb-mvv" aria-labelledby="sb-mvv-t">
    <div class="sv-wrap">
      <p class="sv-kicker sb-k">Missão, visão e valores</p>
      <h2 id="sb-mvv-t" class="sv-rv">O que guia cada projeto.</h2>
      <div class="sb-mvv-grid">
        <article class="sb-card sv-rv">${ico('target')}<h3>Missão</h3><p>Compreender cada empresa em profundidade e desenvolver soluções digitais que traduzam sua essência e impulsionem suas vendas.</p></article>
        <article class="sb-card sv-rv">${ico('eye')}<h3>Visão</h3><p>Ser reconhecida como a parceira digital mais próxima de seus clientes, com conhecimento real de cada negócio.</p></article>
        <article class="sb-card sb-card-v sv-rv">${ico('spark')}<h3>Valores</h3><ul>${VALORES.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul></article>
      </div>
    </div>
  </section>

${differenceSection()}
${processSection()}

  <section class="sv-cta" aria-labelledby="sv-cta-t">
    <svg class="sv-cta-rings" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="150"/><circle cx="300" cy="300" r="230"/><circle cx="300" cy="300" r="300"/></svg>
    <div class="sv-wrap">
      <h2 id="sv-cta-t" class="sv-rv">Vamos tirar sua ideia do papel?</h2>
      <p class="sv-rv">Conte-nos o que a sua empresa precisa. Retornaremos para uma conversa e, quando necessário, agendaremos uma visita.</p>
      <div class="sv-actions sv-rv">
        <a class="button" href="${wa}" target="_blank" rel="noopener noreferrer">Conversar com a GX Smart <span aria-hidden="true">↗</span></a>
        <a class="text-link" href="/#contato">Usar o formulário <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
</main>
${footer}
</body>
</html>
`;

fs.mkdirSync(path.join(DIST, 'sobre'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'sobre', 'index.html'), page);
fs.mkdirSync(path.join(DIST, 'assets', 'sobre'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src', 'sobre', 'sobre.css'), path.join(DIST, 'assets', 'sobre', 'sobre.css'));
console.log('Página gerada em dist/sobre/index.html');
