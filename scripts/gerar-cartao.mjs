#!/usr/bin/env node
/**
 * Gera o cartão virtual da GX Smart (página única, feita para o celular).
 *   node scripts/gerar-cartao.mjs
 * Saída: dist/cartao-virtual/index.html, dist/cartao-virtual/gx-smart.vcf (Salvar contato)
 *        e dist/assets/cartao/cartao.css (cópia de src/cartao/cartao.css).
 * Somente dados reais da GX (WhatsApp, e-mail, Instagram e endereço já publicados no site).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const baseCss = (home.match(/href="(\/assets\/index-[\w-]+\.css)"/) || [])[1];
if (!baseCss) throw new Error('CSS base da home não encontrado');

const GX = {
  wa: '5511977085852',
  waTxt: '(11) 97708-5852',
  email: 'sac@gxsmart.com.br',
  insta: 'gxsmartofc',
  rua: 'R. Dr. Oscar Egydio de Araújo, 526',
  bairro: 'Jardim Silva Teles',
  cidade: 'São Paulo',
  uf: 'SP',
  cep: '08160-620',
};
const WA = `https://wa.me/${GX.wa}?text=${encodeURIComponent('Olá, GX Smart! Vim pelo cartão virtual.')}`;
const MAPS = 'https://www.google.com/maps/search/?api=1&query=R.+Dr.+Oscar+Egydio+de+Ara%C3%BAjo+526+S%C3%A3o+Paulo';

const P = {
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  wa: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><path d="M9.2 8.6c.3 2.6 2.1 4.6 4.9 5.6l1.2-1.3 1.9.9-.4 1.8c-4.8.2-8.8-3.8-8.6-8.6l1.8-.4.9 1.9z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5"/>',
  pin: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/><path d="M18 4v4M16 6h4"/>',
  out: '<path d="M7 17 17 7M9 7h8v8"/>',
  insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
};
const ico = (k) => `<svg class="cv-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[k]}</svg>`;
const ext = 'target="_blank" rel="noopener noreferrer"';

const desc = 'Cartão virtual da GX Smart: WhatsApp, e-mail, Instagram, endereço e orçamento em um toque.';
const page = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#0b0a0f" />
  <title>Cartão virtual | GX Smart</title>
  <meta name="description" content="${desc}" />
  <link rel="canonical" href="/cartao-virtual/" />
  <meta property="og:type" content="profile" />
  <meta property="og:title" content="GX Smart — Cartão virtual" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:image" content="/assets/logo.png" />
  <meta property="og:locale" content="pt_BR" />
  <link rel="icon" href="/assets/favicon.png" />
  <link rel="stylesheet" href="${baseCss}">
  <link rel="stylesheet" href="/assets/cartao/cartao.css">
  <link rel="stylesheet" href="/assets/consentimento/consent.css">
  <script src="/assets/consentimento/consent.js" defer></script>
</head>
<body class="cv-body">
<main class="cv" aria-labelledby="cv-t">
  <header class="cv-top">
    <div class="cv-bar">
      <a class="cv-round" href="/" aria-label="Voltar ao site da GX Smart">${ico('back')}</a>
      <button class="cv-share" type="button" data-share>${ico('share')}<span>Compartilhar</span></button>
    </div>
    <img class="cv-logo" src="/assets/logo.png" width="120" height="72" alt="GX Smart" />
    <h1 id="cv-t">Sites, lojas virtuais e estratégias digitais.</h1>
    <p class="cv-sub"><span class="cv-dot" aria-hidden="true"></span>Atendimento de perto, em São Paulo</p>
  </header>

  <div class="cv-body-in">
    <a class="cv-main cv-main-wa" href="${WA}" ${ext}><span class="cv-main-ico">${ico('wa')}</span><span><small>Mensagem rápida</small><strong>Chamar no WhatsApp</strong></span>${ico('out')}<span class="cv-sr"> (abre em nova aba)</span></a>
    <a class="cv-main" href="mailto:${GX.email}"><span class="cv-main-ico">${ico('mail')}</span><span><small>Escreva para nós</small><strong>${GX.email}</strong></span></a>

    <nav class="cv-tiles" aria-label="Atalhos">
      <a href="/#contato">${ico('doc')}<span>Orçamento</span></a>
      <a href="${MAPS}" ${ext}>${ico('pin')}<span>Como chegar</span><span class="cv-sr"> (abre o mapa em nova aba)</span></a>
      <a href="/cartao-virtual/gx-smart.vcf" download="GX Smart.vcf">${ico('user')}<span>Salvar contato</span></a>
      <a href="/">${ico('out')}<span>Site completo</span></a>
    </nav>

    <a class="cv-hl" href="/#expertise">
      <small>Nossos serviços</small>
      <strong>Tudo para a sua empresa vender online</strong>
      <span>Sites, e-commerce, tráfego pago, marketplaces, social media e muito mais.</span>
    </a>

    <ul class="cv-facts">
      <li><strong>20</strong><span>serviços</span></li>
      <li><strong>Visita</strong><span>presencial</span></li>
      <li><strong>Orçamento</strong><span>personalizado</span></li>
    </ul>

    <section class="cv-addr" aria-label="Endereço e redes">
      <small>GX Smart</small>
      <address>${GX.rua}<br>${GX.bairro} — ${GX.cidade}, ${GX.uf}<br>CEP ${GX.cep}</address>
      <a class="cv-insta" href="https://www.instagram.com/${GX.insta}/" ${ext}>${ico('insta')}@${GX.insta}<span class="cv-sr"> (abre em nova aba)</span></a>
    </section>
  </div>
</main>
<p class="cv-copy" role="status" aria-live="polite"></p>
<script>
(function(){var b=document.querySelector('[data-share]'),m=document.querySelector('.cv-copy');if(!b)return;
b.addEventListener('click',function(){var d={title:'GX Smart',text:'Cartão virtual da GX Smart',url:location.href};
if(navigator.share){navigator.share(d).catch(function(){});return;}
var ok=function(){m.textContent='Link copiado!';m.classList.add('is-on');setTimeout(function(){m.classList.remove('is-on')},2200)};
if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(ok,function(){prompt('Copie o link:',location.href)})}else{prompt('Copie o link:',location.href)}});})();
</script>
</body>
</html>
`;

const vcf = [
  'BEGIN:VCARD', 'VERSION:3.0', 'N:;GX Smart;;;', 'FN:GX Smart', 'ORG:GX Smart',
  `TEL;TYPE=CELL,VOICE:+55 11 97708-5852`, `EMAIL;TYPE=WORK:${GX.email}`,
  `ADR;TYPE=WORK:;;${GX.rua};${GX.cidade};${GX.uf};${GX.cep};Brasil`,
  'URL:https://novo.gxsmart.com.br/', `URL:https://www.instagram.com/${GX.insta}/`,
  'END:VCARD', '',
].join('\r\n');

const out = path.join(DIST, 'cartao-virtual');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), page);
fs.writeFileSync(path.join(out, 'gx-smart.vcf'), vcf);
fs.mkdirSync(path.join(DIST, 'assets/cartao'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src/cartao/cartao.css'), path.join(DIST, 'assets/cartao/cartao.css'));
console.log('Cartão virtual gerado em dist/cartao-virtual/');
