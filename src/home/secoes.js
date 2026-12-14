/* Redesign premium editorial — Etapa 1: seções "Sobre" e "Soluções" da home.
   HTML estático (sem interpolação) aplicado por scripts/aplicar-home.mjs ao bundle, a dist/index.html
   e usado por src/render.js. Seções protegidas (Hero e "Ideias que transformam") não passam por aqui.
   Ativos reais: capturas dos sites de clientes (assets/projetos/) e composições 3D existentes. */

const ICO = {
  pin: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const svg = (k, cls = 'hx-ico') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICO[k]}</svg>`;

export function aboutSection() {
  return `<section class="about section hx-about" id="sobre" aria-labelledby="hx-about-t"><span class="line-wipe" aria-hidden="true"></span>
<div class="hx-grid">
<div class="hx-about-copy">
<p class="hx-kicker hx-rv">Sobre a GX Smart</p>
<h2 id="hx-about-t" class="hx-rv">Tecnologia, design e estratégia para marcas que <em>evoluem.</em></h2>
<p class="hx-lead hx-rv">Somos a GX Smart, um estúdio digital que ajuda empresas a transformar produtos, presença digital e estratégias em oportunidades de venda.</p>
<p class="hx-rv">Da primeira ideia à experiência online, criamos com atenção à identidade de cada negócio e ao relacionamento com quem está do outro lado da tela.</p>
<ul class="hx-facts hx-rv">
<li>${svg('pin')}<span>Estúdio digital em São Paulo</span></li>
<li>${svg('grid')}<span>Sites, lojas, marketing e design no mesmo lugar</span></li>
<li>${svg('chat')}<span>Atendimento direto pelo WhatsApp e e-mail</span></li>
</ul>
<div class="hx-actions hx-rv"><a class="hx-btn" href="#projetos">Conheça nossos projetos ${svg('arrow', 'hx-ico hx-ico-sm')}</a><a class="hx-link" href="#contato">Fale com a GX Smart</a></div>
</div>
<figure class="hx-about-media hx-rv" aria-label="Projetos reais desenvolvidos pela GX Smart">
<div class="hx-orbit" aria-hidden="true"></div>
<div class="hx-browser"><div class="hx-browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>mdgautomacao.com.br</span></div><img src="/assets/projetos/mdg.webp" width="676" height="529" loading="lazy" decoding="async" alt="Site da MDG Automação desenvolvido pela GX Smart" /></div>
<div class="hx-phone"><img src="/assets/projetos/samsara.webp" width="400" height="1806" loading="lazy" decoding="async" alt="Loja virtual da Samsara Essence no celular" /></div>
<figcaption>Projetos reais desenvolvidos pela GX Smart</figcaption>
</figure>
</div></section>`;
}

// Serviços (v2 — mais intuitivo): um card por serviço, com ícone próprio grande, e filtros por frente.
// Os 10 com página levam a /servicos/<slug>/; os demais ao formulário com o serviço preenchido.
const SVC_ICO = {
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  loja: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  landing: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><rect x="8" y="15" width="8" height="3" rx="1"/>',
  sistemas: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  cartao: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h4M14 13h3"/>',
  catalogo: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><rect x="9" y="8" width="2.6" height="2.6" rx=".5"/><rect x="12.6" y="8" width="2.6" height="2.6" rx=".5"/><path d="M9 13.4h6"/>',
  trafego: '<path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 3 5-6"/><path d="M15 8h4v4"/>',
  ads: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m7 15 2.2-6h.6L12 15M7.8 13h3.4M14.5 9v6h1.8a3 3 0 0 0 0-6z"/>',
  seo: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="M8 11l2 2 3.5-4"/>',
  gmn: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><path d="M9.5 9.5h5M12 7v5"/>',
  marketing: '<path d="M3 10v4h4l8 5V5L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
  social: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  marketplaces: '<path d="M4 10h16l-1-5H5z"/><path d="M5 10v9h14v-9"/><path d="M10 19v-5h4v5"/>',
  marca: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
  design: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 1.5-2 .5-3s0-3 2-3H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  uiux: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 8h18"/><path d="m13 12 6 2.5-2.6.9L15.5 18z"/>',
  video: '<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  live: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="m17 10 4-2v8l-4-2"/><circle cx="7.5" cy="10" r="1.4" fill="currentColor"/>',
  dev: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2"/>',
  perf: '<path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 3 5-6"/>',
  todos: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
};
const ico = (k) => `<svg class="hx-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${SVC_ICO[k]}</svg>`;

const CATEGORIAS = [
  { id: 'dev', titulo: 'Desenvolvimento digital', curto: 'Desenvolvimento', itens: [
    ['site', 'Sites institucionais', 'Sua empresa apresentada com clareza e credibilidade.', '/servicos/desenvolvimento-de-sites/'],
    ['loja', 'E-commerce', 'Sua loja virtual, do primeiro olhar ao pedido.', '/servicos/e-commerce/'],
    ['landing', 'Landing pages', 'Páginas com um objetivo: transformar visitas em contatos.', '/servicos/landing-pages/'],
    ['sistemas', 'Sistemas e aplicações', 'Ferramentas digitais sob medida para a rotina da empresa.', null],
    ['cartao', 'Cartões virtuais', 'Seu cartão de visita digital, fácil de compartilhar.', null],
    ['catalogo', 'Catálogos no WhatsApp', 'Produtos organizados para facilitar o atendimento.', null],
  ] },
  { id: 'perf', titulo: 'Marketing e performance', curto: 'Marketing', itens: [
    ['trafego', 'Gestão de tráfego pago', 'Campanhas para levar mais pessoas até seus produtos.', '/servicos/gestao-de-trafego/'],
    ['ads', 'Google Ads', 'Anúncios no Google quando procuram por você.', null],
    ['seo', 'SEO', 'Seu site mais fácil de encontrar nas buscas.', null],
    ['gmn', 'Google Meu Negócio', 'Sua empresa visível no Google e no Maps.', null],
    ['marketing', 'Marketing digital', 'Direção estratégica para comunicar sua marca.', '/servicos/marketing-digital/'],
    ['social', 'Social media', 'Conteúdo e relacionamento nas redes sociais.', '/servicos/social-media/'],
    ['marketplaces', 'Marketplaces', 'Seus produtos no Mercado Livre, Shopee e TikTok Shop.', '/servicos/marketplaces/'],
  ] },
  { id: 'design', titulo: 'Design e comunicação', curto: 'Design', itens: [
    ['marca', 'Identidade visual e branding', 'A personalidade da sua marca, do logo à comunicação.', null],
    ['design', 'Design digital', 'Artes e layouts que valorizam sua marca.', '/servicos/design-digital/'],
    ['uiux', 'UI/UX design', 'Telas e jornadas pensadas para quem usa.', null],
    ['video', 'Produção audiovisual', 'Vídeos para mostrar produtos e contar sua história.', '/servicos/producao-audiovisual/'],
    ['live', 'Lives de vendas', 'Produtos apresentados e vendidos ao vivo.', '/servicos/lives-de-vendas/'],
  ] },
];
export const NOVOS_SERVICOS_FORM = ['Sistemas e aplicações', 'Cartões virtuais', 'Google Ads', 'SEO', 'Identidade visual e branding', 'UI/UX design'];

// v4 — "Palco orbital por frente": tipografia editorial das 3 frentes + palco escuro com a composição 3D
// e os serviços da frente orbitando ao redor; barra de detalhe com descrição e ação.
// Serviços são links reais (SEO e sem JS); JS apenas alterna frente e serviço em destaque.
const ART = {
  'Sites institucionais': 'website', 'E-commerce': 'commerce', 'Landing pages': 'landing', 'Gestão de tráfego pago': 'traffic',
  'Marketing digital': 'marketing', 'Social media': 'social', 'Marketplaces': 'marketplaces', 'Design digital': 'design',
  'Produção audiovisual': 'video', 'Lives de vendas': 'live',
};
const ART_CAT = { dev: 'website', perf: 'traffic', design: 'design' };
const artSrc = (k) => `/assets/${k}/${k === 'marketplaces' ? 'marketplace' : k}-composition.webp`;
const RESUMO = {
  dev: 'Presença própria na internet, feita para apresentar sua empresa e vender.',
  perf: 'Estratégia e canais para levar sua marca até quem procura por ela.',
  design: 'Identidade, imagem e conteúdo que traduzem a personalidade da marca.',
};

export function solutionsSection() {
  const svc = (cat, n) => ([, nome, texto, url], k) => {
    const a = -90 + (360 / n) * k + (n % 2 ? 0 : 180 / n); // distribuídos na órbita, começando no topo
    const attrs = url ? `href="${url}"` : `href="#contato" data-service="${nome}"`;
    const acao = url ? 'Conhecer o serviço' : 'Solicitar orçamento';
    return `<li style="--a:${a.toFixed(1)}deg;--i:${k}"><a class="hx-orb" ${attrs} data-desc="${texto}" data-acao="${acao}" data-art="${artSrc(ART[nome] || ART_CAT[cat.id])}"><i aria-hidden="true"></i>${nome}</a></li>`;
  };
  const panel = (c, k) => {
    const [, n0, d0, u0] = c.itens[0];
    return `<div class="hx-stage" role="tabpanel" id="hx-panel-${c.id}" aria-labelledby="hx-tab-${c.id}"${k ? ' data-hidden' : ''}>
<div class="hx-stage-space">
<svg class="hx-rings" viewBox="0 0 800 560" fill="none" aria-hidden="true"><ellipse cx="400" cy="280" rx="320" ry="212"/><ellipse class="r2" cx="400" cy="280" rx="236" ry="156"/><path class="r3" d="M80 280a320 212 0 0 1 320-212"/></svg>
<div class="hx-core" aria-hidden="true"><img src="${artSrc(ART_CAT[c.id])}" width="640" height="640" alt="" loading="lazy" decoding="async" /></div>
<ul class="hx-orbit-list" aria-label="Serviços de ${c.titulo}">${c.itens.map(svc(c, c.itens.length)).join('')}</ul>
</div>
<div class="hx-detail"><div class="hx-detail-txt" aria-live="polite"><p class="hx-detail-k">Serviço em destaque</p><p class="hx-detail-t">${n0}</p><p class="hx-detail-d">${d0}</p></div>
<a class="hx-detail-cta" ${u0 ? `href="${u0}"` : `href="#contato" data-service="${n0}"`}>${u0 ? 'Conhecer o serviço' : 'Solicitar orçamento'} ${svg('arrow', 'hx-ico hx-ico-sm')}</a></div>
</div>`;
  };
  return `<section class="expertise section hx-solutions hx-v4" id="expertise" aria-labelledby="hx-sol-t">
<div class="hx-grid hx-sol-head">
<div><p class="hx-kicker hx-rv">O que fazemos</p><h2 id="hx-sol-t" class="hx-rv">Soluções digitais com <em>propósito.</em></h2></div>
<div class="hx-sol-intro hx-rv"><p class="hx-sol-lead">Unimos tecnologia, criatividade e estratégia para transformar negócios.</p><p>Três frentes que trabalham juntas. Escolha uma e explore os serviços ao redor dela.</p></div>
</div>
<div class="hx-orbit-wrap">
<div class="hx-fronts">
<div class="hx-fronts-list" role="tablist" aria-label="Frentes de serviço">
${CATEGORIAS.map((c, k) => `<button type="button" role="tab" class="hx-front" id="hx-tab-${c.id}" aria-controls="hx-panel-${c.id}" aria-selected="${k === 0}" tabindex="${k ? -1 : 0}" data-front="${c.id}"><span class="hx-front-n">0${k + 1}</span><span class="hx-front-t">${c.titulo}</span><span class="hx-front-m">${c.itens.length} serviços · ${RESUMO[c.id]}</span></button>`).join('\n')}
</div>
<div class="hx-fronts-cta"><p>Não encontrou o que precisa?</p><a class="hx-btn" href="#contato">Conte sua ideia ${svg('arrow', 'hx-ico hx-ico-sm')}</a></div>
</div>
<div class="hx-stages">${CATEGORIAS.map(panel).join('\n')}</div>
</div>
<div class="hx-bridge"><div class="network-transition"><canvas class="net-canvas" aria-hidden="true"></canvas><span>IDEIAS CONECTADAS. POSSIBILIDADES AMPLIADAS.</span></div></div>
</section>`;
}

// ═══ Etapa 2 — Portfólio ("vitrine assimétrica") e Diferenciais ("você é o centro") ═══
// Portfólio: páginas reais dos sites (capturas existentes, em WebP) em molduras de navegador sobre o tom de cada
// marca; ao passar o mouse/focar, a página rola inteira. Sem clientes, resultados ou datas inventados.
const SITES = {
  'Samsara Essence': { img: 'site-samsara', w: 400, h: 1806, tone: '#efe9f2', tipo: 'Loja virtual' },
  'Fênix Services': { img: 'site-fenix', w: 400, h: 1324, tone: '#f7ebe2', tipo: 'Site institucional' },
  'MDG Automação': { img: 'site-mdg', w: 676, h: 529, tone: '#e9edf3', tipo: 'Loja virtual' },
  'Área Monitorada': { img: 'site-area', w: 324, h: 1024, tone: '#f6ede6', tipo: 'Site institucional' },
  'Loja Fênix': { img: 'site-loja-fenix', w: 252, h: 1024, tone: '#f8efe6', tipo: 'Loja virtual' },
  VDM3D: { img: 'site-vdm', w: 320, h: 1024, tone: '#e6f2f6', tipo: 'Loja virtual' },
};
const host = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

export function portfolioSection(projects) {
  const card = (p, i) => {
    const s = SITES[p.name] || {};
    const wide = s.w > s.h;
    return `<li class="hx-work hx-rv" data-cat="${p.category}" style="--tone:${s.tone || '#eeeaf0'}">
<a class="hx-work-a" href="${p.url}" target="_blank" rel="noopener noreferrer">
<div class="hx-work-media">
${p.logo ? `<span class="hx-work-logo"><img src="/assets/clients/${p.logo.file}" width="${p.logo.w}" height="${p.logo.h}" alt="" loading="lazy" decoding="async" /></span>` : ''}
<div class="hx-page${wide ? ' is-wide' : ''}" aria-hidden="true"><div class="hx-page-bar"><i></i><i></i><i></i><span>${host(p.url)}</span></div>
<div class="hx-page-view"><img src="/assets/projetos/${s.img}.webp" width="${s.w}" height="${s.h}" alt="" loading="lazy" decoding="async" /></div></div>
</div>
<div class="hx-work-info"><span class="hx-work-n">0${i + 1}</span><div><h3>${p.name}</h3><p>${s.tipo || p.category}</p></div><span class="hx-work-go">Visitar site <svg class="hx-ico hx-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg><span class="hx-sr"> (abre em nova aba)</span></span></div>
</a></li>`;
  };
  const cats = ['Todos', ...new Set(projects.map((p) => p.category))];
  return `<section class="portfolio section hx-portfolio" id="projetos" aria-labelledby="hx-port-t">
<div class="hx-grid hx-port-head">
<div><p class="hx-kicker hx-rv">Portfólio</p><h2 id="hx-port-t" class="hx-rv">Cada marca, <em>um universo.</em></h2></div>
<div class="hx-port-intro hx-rv"><p>Projetos reais, publicados e em uso. Passe o cursor sobre um projeto para percorrer a página — ou visite o site.</p></div>
</div>
<div class="hx-port-bar hx-rv"><div class="hx-port-filters" role="group" aria-label="Filtrar projetos">${cats.map((c, k) => `<button type="button" data-hx-filter="${c}" aria-pressed="${k === 0}">${c}</button>`).join('')}</div><p class="hx-port-count" aria-live="polite"><b>${projects.length}</b> projetos</p></div>
<ul class="hx-works">${projects.map(card).join('\n')}</ul>
<div class="hx-cards hx-rv"><p><strong>Cartões virtuais</strong> <span>Pequenos formatos, novas conexões.</span></p><ul>
${[['Fênix', 'https://fenixservices.com.br/cartao-virtual/'], ['MDG', 'https://mdgautomacao.com.br/cartao-virtual/'], ['Samsara', 'https://samsaraessence.com.br/cartao-virtual/'], ['VDM3D', 'https://vdm3d.com.br/cartao-virtual-vdm3d/']].map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${n}<span aria-hidden="true">↗</span><span class="hx-sr"> (abre em nova aba)</span></a></li>`).join('')}
</ul></div>
</section>`;
}

// Diferenciais: o cliente no centro; cada diferencial é um nó da órbita que acende enquanto é lido.
const DIFERENCIAIS = [
  ['Feito para sua marca', 'Cada projeto considera as necessidades e a identidade de quem está construindo com a gente.'],
  ['Tudo no mesmo lugar', 'Site, loja virtual, marketing e design com a mesma equipe — sem precisar coordenar vários fornecedores.'],
  ['Proximidade em cada etapa', 'Comunicação aberta e atendimento direto pelo WhatsApp e e-mail para alinhar expectativas e construir juntos.'],
  ['Parceria para evoluir', 'Uma presença digital acompanha as mudanças do seu negócio. Seguimos conectados a essa evolução.'],
];
export function differenceSection() {
  const nodes = [[200, 52], [348, 200], [200, 348], [52, 200]];
  return `<section class="difference section hx-diff" aria-labelledby="hx-diff-t">
<div class="hx-grid">
<div class="hx-diff-aside">
<p class="hx-kicker hx-rv">Diferenciais</p>
<h2 id="hx-diff-t" class="hx-rv">Tecnologia é o meio. <em>Você é o centro.</em></h2>
<figure class="hx-diff-fig hx-rv" aria-hidden="true">
<svg viewBox="0 0 400 400" fill="none"><circle class="c1" cx="200" cy="200" r="148"/><circle class="c2" cx="200" cy="200" r="98"/><circle class="c3" cx="200" cy="200" r="148" pathLength="100"/>
${nodes.map(([x, y], k) => `<g class="hx-node" data-n="${k}"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y + 4.5}">0${k + 1}</text></g>`).join('')}
<circle class="core" cx="200" cy="200" r="52"/><text class="core-t" x="200" y="206">Você</text></svg>
</figure>
</div>
<ol class="hx-diff-list">
${DIFERENCIAIS.map(([t, d], k) => `<li class="hx-diff-item" data-n="${k}"><span class="hx-diff-n">0${k + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n')}
</ol>
</div>
</section>`;
}
