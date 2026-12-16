/* Redesign premium editorial — Etapa 1: seções "Sobre" e "Soluções" da home.
   HTML estático (sem interpolação) aplicado por scripts/aplicar-home.mjs ao bundle, a dist/index.html
   e usado por src/render.js. Seções protegidas (Hero e "Ideias que transformam") não passam por aqui.
   Ativos reais: capturas dos sites de clientes (assets/projetos/) e composições 3D existentes. */

const ICO = {
  pin: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  tap: '<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5"/><path d="M12 10V8.5a1.5 1.5 0 0 1 3 0V11"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L4 15.5a1.5 1.5 0 0 1 2.3-1.9L9 16"/>',
};
const svg = (k, cls = 'hx-ico') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICO[k]}</svg>`;

export function aboutSection() {
  // Versão compacta (15/12): vem depois do portfólio; a mídia de projetos saiu porque o portfólio já os mostra.
  return `<section class="about section hx-about hx-about-c" id="sobre" aria-labelledby="hx-about-t"><span class="line-wipe" aria-hidden="true"></span>
<div class="hx-grid">
<div class="hx-about-copy">
<p class="hx-kicker hx-rv">Sobre a GX Smart</p>
<h2 id="hx-about-t" class="hx-rv">Tecnologia, design e estratégia para marcas que <em>evoluem.</em></h2>
</div>
<div class="hx-about-side">
<p class="hx-lead hx-rv">Somos um estúdio digital que ajuda empresas a transformar produtos, presença digital e estratégias em oportunidades de venda.</p>
<ul class="hx-facts hx-rv">
<li>${svg('pin')}<span>Estúdio digital em São Paulo</span></li>
<li>${svg('grid')}<span>Sites, lojas, marketing e design no mesmo lugar</span></li>
<li>${svg('chat')}<span>Atendimento direto pelo WhatsApp e e-mail</span></li>
</ul>
<a class="hx-link hx-rv" href="#contato">Fale com a GX Smart</a>
</div>
</div></section>`;
}

// Serviços: ícone, título, descrição e destino de cada um.
// Os 10 com página levam a /servicos/<slug>/; os demais ao formulário com o serviço preenchido.
const SVC_ICO = {
  chatbot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>',
  whatsapi: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><path d="m10 10-2 2 2 2M14 10l2 2-2 2"/>',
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
    ['site', 'Sites institucionais', 'Sua empresa bem apresentada.', '/servicos/desenvolvimento-de-sites/'],
    ['loja', 'E-commerce', 'Sua loja virtual, do olhar ao pedido.', '/servicos/e-commerce/'],
    ['landing', 'Landing pages', 'Visitas transformadas em contatos.', '/servicos/landing-pages/'],
    ['sistemas', 'Sistemas e aplicações', 'Ferramentas digitais sob medida.', '/servicos/sistemas-e-aplicacoes/'],
    ['cartao', 'Cartões virtuais', 'Seu cartão de visita digital.', '/servicos/cartoes-virtuais/'],
    ['catalogo', 'Catálogos no WhatsApp', 'Seu catálogo no WhatsApp.', '/servicos/catalogos-no-whatsapp/'],
    ['chatbot', 'Criação de chatbot', 'Atendimento automático que responde seus clientes 24 horas por dia.', '/servicos/criacao-de-chatbot/'],
    ['whatsapi', 'WhatsApp integrado ao seu sistema', 'Seu WhatsApp conectado ao site e ao sistema, com mensagens automáticas.', '/servicos/whatsapp-integrado/'],
  ] },
  { id: 'perf', titulo: 'Marketing e performance', curto: 'Marketing', itens: [
    ['trafego', 'Gestão de tráfego pago', 'Campanhas para atrair clientes.', '/servicos/gestao-de-trafego/'],
    ['ads', 'Google Ads', 'Anúncios no Google na hora da busca.', '/servicos/google-ads/'],
    ['seo', 'SEO', 'Seu site mais fácil de encontrar.', '/servicos/seo/'],
    ['gmn', 'Google Meu Negócio', 'Sua empresa no Google e no Maps.', '/servicos/google-meu-negocio/'],
    ['marketing', 'Marketing digital', 'Estratégia para comunicar sua marca.', '/servicos/marketing-digital/'],
    ['social', 'Social media', 'Conteúdo e presença nas redes.', '/servicos/social-media/'],
    ['marketplaces', 'Marketplaces', 'Venda nos maiores marketplaces.', '/servicos/marketplaces/'],
  ] },
  { id: 'design', titulo: 'Design e comunicação', curto: 'Design', itens: [
    ['marca', 'Identidade visual e branding', 'A personalidade da sua marca.', '/servicos/identidade-visual/'],
    ['design', 'Design digital', 'Artes e layouts para sua marca.', '/servicos/design-digital/'],
    ['uiux', 'UI/UX design', 'Telas pensadas para quem usa.', '/servicos/ui-ux-design/'],
    ['video', 'Produção audiovisual', 'Vídeos que mostram e contam histórias.', '/servicos/producao-audiovisual/'],
    ['live', 'Lives de vendas', 'Produtos vendidos ao vivo.', '/servicos/lives-de-vendas/'],
  ] },
];
export const NOVOS_SERVICOS_FORM = ['Sistemas e aplicações', 'Cartões virtuais', 'Criação de chatbot', 'WhatsApp integrado ao seu sistema', 'Google Ads', 'SEO', 'Identidade visual e branding', 'UI/UX design'];

// Ícones autorais da vitrine (32×32, traço fino): estrutura em preto e um único elemento roxo (.p) por serviço.
const GLYPH = {
  chatbot: '<rect x="6" y="9" width="20" height="15" rx="4"/><path d="M16 9V5.5"/><circle class="p" cx="16" cy="4.5" r="1.3"/><circle class="p" cx="12" cy="16" r="1.6"/><circle class="p" cx="20" cy="16" r="1.6"/><path d="M12.5 20.5h7M3.5 15v3M28.5 15v3"/>',
  whatsapi: '<path d="M4 26.5 5.6 21.6A10 10 0 1 1 9.6 25z"/><path class="p" d="m12 12.5-2.5 2.5 2.5 2.5M18 12.5l2.5 2.5-2.5 2.5M16.2 11l-1.4 8"/>',
  site: '<rect x="4" y="6" width="24" height="19" rx="2.5"/><path d="M4 11h24"/><circle cx="7.5" cy="8.5" r=".4"/><path d="M9 21h9"/><rect class="p" x="9" y="14" width="10" height="4" rx="1"/>',
  loja: '<path d="M7 11h18l-1.6 15H8.6z"/><path class="p" d="M12 11V9a4 4 0 0 1 8 0v2"/><path d="M12.5 17.5h7"/>',
  landing: '<rect x="8" y="3.5" width="16" height="25" rx="2.5"/><path d="M12 9h8M12 13h5"/><rect class="p" x="12" y="20" width="8" height="3.5" rx="1.75"/>',
  sistemas: '<path d="m10.5 10-6 6 6 6M21.5 10l6 6-6 6"/><path class="p" d="m18 7.5-4 17"/>',
  cartao: '<rect x="3.5" y="7" width="25" height="18" rx="2.5"/><path d="M18 13h6M18 17h4.5"/><circle class="p" cx="11" cy="14" r="2.6"/><path class="p" d="M7 21c.8-2 2.2-3 4-3s3.2 1 4 3"/>',
  catalogo: '<path d="M5 26.5 6.8 21A11 11 0 1 1 11 25z"/><rect class="p" x="11.5" y="11" width="3.6" height="3.6" rx=".6"/><rect class="p" x="16.9" y="11" width="3.6" height="3.6" rx=".6"/><path d="M11.5 18h9"/>',
  trafego: '<path d="M5 5v22h22"/><path class="p" d="m9 21 5.5-5.5 4 4L26 12"/><path class="p" d="M21 12h5v5"/>',
  ads: '<rect x="3.5" y="7" width="25" height="18" rx="2.5"/><path d="M8 12h7M8 16h5M8 20h6"/><rect class="p" x="18.5" y="11.5" width="6" height="9" rx="1"/>',
  seo: '<circle cx="14" cy="14" r="8.5"/><path d="m20.5 20.5 7 7"/><path class="p" d="m10.5 14.3 2.4 2.4 4.6-5"/>',
  gmn: '<path d="M16 28.5s-9-8.1-9-15a9 9 0 0 1 18 0c0 6.9-9 15-9 15z"/><circle class="p" cx="16" cy="13.5" r="3"/>',
  marketing: '<path d="M5 13v6h5l9 6V7l-9 6z"/><path class="p" d="M23 12.5a5 5 0 0 1 0 7M25.8 9.5a9 9 0 0 1 0 13"/>',
  social: '<circle cx="8" cy="16" r="3"/><circle cx="23.5" cy="8" r="3"/><circle class="p f" cx="23.5" cy="24" r="3"/><path d="m10.7 14.6 10.1-5.2M10.7 17.4l10.1 5.2"/>',
  marketplaces: '<path d="M6 13v14h20V13"/><path d="M13 27v-7h6v7"/><path class="p" d="M4.5 13h23l-2-7h-19z"/><path class="p" d="M12 6v7M20 6v7"/>',
  marca: '<path d="M16 4 27 13 16 28 5 13z"/><path d="M5 13h22M12 13l4 15 4-15M11 4.6 12 13M21 4.6 20 13"/><circle class="p f" cx="25.5" cy="5.5" r="1.6"/>',
  design: '<path d="M16 4 24 14l-8 14-8-14z"/><path d="M16 4v10"/><circle class="p" cx="16" cy="16.5" r="2.4"/><path d="M8 14h16"/>',
  uiux: '<rect x="3.5" y="5.5" width="25" height="18" rx="2.5"/><path d="M3.5 10h25"/><path class="p f" d="m17 14 9 3.6-3.8 1.3-1.4 3.9z"/>',
  video: '<rect x="3.5" y="9" width="19" height="15" rx="2.5"/><path d="m22.5 14 6-3.5v12l-6-3.5"/><circle class="p" cx="13" cy="16.5" r="3.5"/>',
  live: '<rect x="9" y="3.5" width="14" height="25" rx="3"/><path d="M14 25h4"/><circle class="p f" cx="13" cy="9" r="1.4"/><path d="M15.5 9h3.5"/><path d="M12.5 14.5l7 3.5-7 3.5z"/>',
};
const glyph = (k) => `<svg class="hx-glyph" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${GLYPH[k]}</svg>`;
// v8 — vitrine no modelo aprovado pela cliente: cards com imagem clara no topo (recortes do modelo, 8 destaques),
// título, descrição curta e seta roxa. Serviços sem imagem usam o ícone autoral numa área clara. Filtros claros (Destaques, Desenvolvimento, Marketing, Design) e "Ver todos os serviços".
// Sem JS todos os 18 cards ficam visíveis e os filtros não aparecem. O card inteiro é o link (um clique).
// ordem do modelo: os 8 primeiros formam "Destaques"
const ORDEM = ['site', 'loja', 'trafego', 'landing', 'social', 'marketplaces', 'marca', 'video', 'marketing', 'design', 'live', 'sistemas', 'ads', 'seo', 'gmn', 'uiux', 'cartao', 'catalogo', 'chatbot', 'whatsapi'];
// imagens e textos do modelo (títulos curtos só na exibição; data-service mantém o nome completo)
const FOTO = { whatsapi: 1, chatbot: 1, uiux: 1, live: 1, design: 1, gmn: 1, seo: 1, ads: 1, marketing: 1, sistemas: 1, cartao: 1, catalogo: 1, site: 1, loja: 'loja-v2', trafego: 'trafego-v6', landing: 'landing-v2', social: 'social-v2', marketplaces: 'marketplaces-v3', marca: 'marca-v4', video: 1 };
const TITULO = { trafego: 'Gestão de tráfego', marca: 'Identidade visual' };
const TEXTO = {
  site: 'Presença digital profissional que fortalece a sua marca.',
  loja: 'Lojas online completas, seguras e focadas em vendas.',
  trafego: 'Mais alcance, mais visitas e mais resultados para o seu negócio.',
  landing: 'Páginas estratégicas que convertem visitantes em clientes.',
  social: 'Conteúdo estratégico que engaja, constrói autoridade e gera resultados.',
  marketplaces: 'Gestão e otimização da sua presença nos principais marketplaces.',
  marca: 'Uma marca forte, coerente e memorável para o seu negócio.',
  video: 'Vídeos profissionais que comunicam, engajam e valorizam a sua marca.',
};
const FILTROS = [['top', 'Destaques'], ['dev', 'Desenvolvimento'], ['perf', 'Marketing'], ['design', 'Design']];
const GO = '<svg class="hx-ico hx-card-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg>';
const ARROW = '<svg class="hx-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

export function solutionsSection() {
  const todos = [];
  CATEGORIAS.forEach((c) => c.itens.forEach(([k, nome, texto, url]) => todos.push({ k, nome, texto, url, cat: c.id, catNome: c.curto })));
  todos.sort((a, b) => ORDEM.indexOf(a.k) - ORDEM.indexOf(b.k));
  const card = (s, i) => {
    const top = i < 8;
    const attrs = s.url ? `href="${s.url}"` : `href="#contato" data-service="${s.nome}"`;
    return `<li class="hx-card-li" data-cat="${s.cat}"${top ? ' data-top' : ''} style="--i:${i % 10}"><a class="hx-card" ${attrs}>
<span class="hx-card-media${FOTO[s.k] ? '' : ' is-ic'}" aria-hidden="true">${FOTO[s.k] ? `<img src="/assets/servicos-cards/${FOTO[s.k] === 1 ? s.k : FOTO[s.k]}.webp" width="360" height="245" alt="" loading="lazy" decoding="async" />` : glyph(s.k)}</span>
<span class="hx-card-body"><strong class="hx-card-t">${TITULO[s.k] || s.nome}</strong><span class="hx-card-row"><span class="hx-card-d">${TEXTO[s.k] || s.texto}</span>${GO}</span></span><span class="hx-sr"> — ${s.url ? 'ver página do serviço' : 'pedir orçamento'}</span></a></li>`;
  };
  return `<section class="expertise section hx-solutions hx-v7" id="expertise" aria-labelledby="hx-sol-t">
<div class="hx-vt-wrap">
<div class="hx-vt-head">
<div><h2 id="hx-sol-t" class="hx-rv">Soluções digitais com <em>propósito.</em></h2></div>
<p class="hx-vt-intro hx-rv">Unimos tecnologia, criatividade e estratégia para transformar negócios.</p>
</div>
<div class="hx-vt-bar hx-rv">
<div class="hx-vt-filters" role="group" aria-label="Filtrar serviços">${FILTROS.map(([id, nome], k) => `<button type="button" data-f="${id}" aria-pressed="${k === 0}">${nome}</button>`).join('')}</div>
<button type="button" class="hx-vt-all" data-f="all" aria-pressed="false">Ver todos os serviços ${ARROW}</button>
</div>
<ul class="hx-vt-grid" aria-label="Serviços da GX Smart" aria-live="polite">
${todos.map(card).join('\n')}
</ul>
</div>
</section>`;
}

// "Ideias conectadas" (rede em canvas, connect-graph.js): faixa escura entre Projetos e Diferenciais (16/12).
export function bridgeSection() {
  return `<div class="hx-bridge"><div class="network-transition"><canvas class="net-canvas" aria-hidden="true"></canvas><span>IDEIAS CONECTADAS. POSSIBILIDADES AMPLIADAS.</span></div></div>`;
}

// ═══ Etapa 2 — Portfólio (parede de logos) e Diferenciais ("você é o centro") ═══
// Portfólio: só as marcas, em uma grade limpa de células iguais; cada célula leva ao site do cliente.
// Sem capturas de tela. Só entram as marcas listadas em MARCAS (com logo oficial).
const MARCAS = {
  'Samsara Essence': { tipo: 'Loja virtual' },
  'Fênix Services': { tipo: 'Site institucional', logo: { file: 'fenix-oficial-clara.webp', w: 576, h: 303 } },
  'MDG Automação': { tipo: 'Loja virtual', logo: { file: 'mdg-oficial-clara.webp', w: 576, h: 640 } },
};

export function portfolioSection(todos) {
  const projects = todos.filter((p) => MARCAS[p.name]);
  const cell = (p) => {
    const m = MARCAS[p.name] || {};
    const logo = m.logo || p.logo;
    const shape = logo ? (logo.w / logo.h > 1.4 ? 'is-wide' : 'is-tall') : '';
    const mark = logo
      ? `<img class="hx-logo-img ${shape}${m.tile ? ' is-tile' : ''}" src="/assets/clients/${logo.file}" width="${logo.w}" height="${logo.h}" alt="${p.name}" loading="lazy" decoding="async" />`
      : `<span class="hx-logo-word" data-logo="pendente">${p.name}</span>`;
    return `<li class="hx-logo hx-rv"><a href="${p.url}" target="_blank" rel="noopener noreferrer">
<span class="hx-logo-mark">${mark}</span>
<span class="hx-logo-cap"><span><strong>${p.name}</strong><em>${m.tipo || p.category}</em></span><svg class="hx-ico hx-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg><span class="hx-sr"> — visitar site (abre em nova aba)</span></span>
</a></li>`;
  };
  return `<section class="portfolio section hx-portfolio" id="projetos" aria-labelledby="hx-port-t">
<div class="hx-grid hx-port-head">
<div><p class="hx-kicker hx-rv">Portfólio</p><h2 id="hx-port-t" class="hx-rv">Marcas que <em>confiam na GX.</em></h2></div>
<div class="hx-port-intro hx-rv"><p>Empresas reais com projetos publicados pela GX Smart. Clique em uma marca para visitar o site.</p></div>
</div>
<ul class="hx-logos">${projects.map(cell).join('\n')}</ul>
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

// ═══ Etapa 3 — Metodologia (trilha de 6 etapas), Contato (canais + formulário) e Rodapé ═══
// Dados de contato e endereço são os já publicados no site. O formulário mantém id, nomes e .form-status
// usados pelo bundle (validação e abertura do WhatsApp com a mensagem).
const ETAPAS = [
  ['Descoberta', 'Entendemos sua ideia, seu negócio e quem você quer alcançar.'],
  ['Estratégia', 'Alinhamos objetivos, prioridades e os canais certos.'],
  ['Criação', 'Definimos a linguagem visual e a experiência.'],
  ['Desenvolvimento', 'Transformamos a direção em uma solução funcionando.'],
  ['Lançamento', 'Publicamos com testes e ajustes finais.'],
  ['Evolução', 'Acompanhamos, aprendemos e aperfeiçoamos.'],
];
export function processSection() {
  return `<section class="process section hx-process" aria-labelledby="hx-proc-t">
<div class="hx-grid hx-proc-head">
<div><p class="hx-kicker hx-rv">Metodologia</p><h2 id="hx-proc-t" class="hx-rv">Do primeiro “e se?” <em>ao próximo nível.</em></h2></div>
<div class="hx-proc-intro hx-rv"><p>Um caminho claro em seis etapas. O ritmo e as entregas são combinados com você em cada projeto.</p></div>
</div>
<div class="hx-track">
<div class="hx-track-line" aria-hidden="true"><span></span></div>
<ol class="hx-steps">
${ETAPAS.map(([t, d], k) => `<li class="hx-step" style="--i:${k}"><span class="hx-step-node" aria-hidden="true"><b>0${k + 1}</b></span><div class="hx-step-body"><span class="hx-step-k">Etapa 0${k + 1}</span><h3>${t}</h3><p>${d}</p></div></li>`).join('\n')}
</ol>
</div>
</section>`;
}

const WA = 'https://wa.me/5511977085852';
const ico2 = (p) => `<svg class="hx-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const I = {
  wa: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><path d="M9.2 8.6c.3 2.6 2.1 4.6 4.9 5.6l1.2-1.3 1.9.9-.4 1.8c-4.8.2-8.8-3.8-8.6-8.6l1.8-.4.9 1.9z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M12 21s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  out: '<path d="M7 17 17 7M9 7h8v8"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
};
export function contactSection(opcoes) {
  return `<section class="contact section hx-contact" id="contato" aria-labelledby="hx-cont-t">
<div class="hx-cont-glow" aria-hidden="true"></div>
<div class="hx-grid hx-cont-grid">
<div class="hx-cont-copy">
<p class="hx-kicker hx-rv">Contato</p>
<h2 id="hx-cont-t" class="hx-rv">Seu próximo projeto <em>começa aqui.</em></h2>
<p class="hx-cont-lead hx-rv">Conte o que você precisa. Respondemos pelo canal que for melhor para você.</p>
<ul class="hx-channels hx-rv">
<li><a class="hx-chan hx-chan-main" href="${WA}" target="_blank" rel="noopener noreferrer"><span class="hx-chan-ico">${ico2(I.wa)}</span><span><strong>WhatsApp</strong><em>(11) 97708-5852 · resposta direta</em></span>${ico2(I.out)}<span class="hx-sr"> (abre em nova aba)</span></a></li>
<li><a class="hx-chan" href="mailto:sac@gxsmart.com.br"><span class="hx-chan-ico">${ico2(I.mail)}</span><span><strong>E-mail</strong><em>sac@gxsmart.com.br</em></span>${ico2(I.arrow)}</a></li>
<li><a class="hx-chan" href="https://www.google.com/maps/search/?api=1&query=R.+Dr.+Oscar+Egydio+de+Araújo+526+São+Paulo" target="_blank" rel="noopener noreferrer"><span class="hx-chan-ico">${ico2(I.pin)}</span><span><strong>Estúdio em São Paulo</strong><em>R. Dr. Oscar Egydio de Araújo, 526 · Jardim Silva Teles</em></span>${ico2(I.out)}<span class="hx-sr"> (abre o mapa em nova aba)</span></a></li>
</ul>
</div>
<form id="briefing" class="hx-form hx-rv" aria-labelledby="hx-form-t">
<h3 id="hx-form-t">Conte um pouco da sua ideia</h3>
<p class="hx-form-sub">Leva menos de um minuto.</p>
<div class="form-row"><label>Seu nome<input name="name" autocomplete="name" required maxlength="100" placeholder="Como podemos chamar você?"></label><label>E-mail<input name="email" type="email" autocomplete="email" required maxlength="160" placeholder="voce@empresa.com"></label></div>
<div class="form-row"><label>Telefone <small>(opcional)</small><input name="phone" type="tel" autocomplete="tel" maxlength="30" placeholder="DDD + número"></label><label>O que você precisa?<select name="service"><option>Quero uma orientação</option>${opcoes.map((o) => `<option>${o}</option>`).join('')}</select></label></div>
<label>Sua mensagem<textarea name="message" required maxlength="2000" rows="4" placeholder="Qual é o próximo passo da sua marca?"></textarea></label>
<button class="hx-submit" type="submit">${ico2(I.wa)} Enviar pelo WhatsApp ${ico2(I.arrow)}</button>
<p class="form-note">O WhatsApp abrirá com o seu texto para você revisar e enviar. Este site não armazena seus dados.</p>
<p class="form-status" role="status" aria-live="polite"></p>
</form>
</div>
</section>`;
}

// Rodapé: colunas no modelo aprovado (navegação, serviços, atendimento em botões, contatos e endereço com "Como chegar").
const MAPS = 'https://www.google.com/maps/search/?api=1&query=R.+Dr.+Oscar+Egydio+de+Ara%C3%BAjo+526+S%C3%A3o+Paulo';
const WAZE = 'https://waze.com/ul?q=R.%20Dr.%20Oscar%20Egydio%20de%20Ara%C3%BAjo%2C%20526%20S%C3%A3o%20Paulo&navigate=yes';
const FI = {
  card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.5 1.7-2.2 3-2.2s2.4.7 3 2.2M14.5 10h3.5M14.5 13.5h2.5"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5"/>',
  insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  nav: '<path d="M12 2.5 19.5 21 12 17l-7.5 4z"/>',
  waze: '<path d="M5 16.5C3.6 15.6 3 14 3 12.5 3 8 7 4.5 12 4.5s9 3.5 9 8-3.6 7-8 7H9.5"/><circle cx="8" cy="18.5" r="1.6"/><circle cx="15.5" cy="18.5" r="1.6"/><path d="M9.5 11h.01M14.5 11h.01M10 14c1.2.9 2.8.9 4 0"/>',
};
export function footerSection() {
  return `<footer class="section hx-footer">
<div class="hx-foot-top">
<a class="hx-foot-brand" href="#inicio" aria-label="GX Smart — voltar ao início"><img src="/assets/logo.png" width="120" height="72" alt="GX Smart" loading="lazy" /></a>
<p class="hx-foot-tag">Criatividade, tecnologia <em>e o que vem depois.</em></p>
<a class="hx-foot-social" href="https://www.instagram.com/gxsmartofc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da GX Smart (abre em nova aba)">${ico2(FI.insta)}</a>
<a class="hx-foot-cta" href="${WA}" target="_blank" rel="noopener noreferrer">Vamos conversar ${ico2(I.out)}<span class="hx-sr"> (abre o WhatsApp em nova aba)</span></a>
</div>
<div class="hx-foot-cols">
<div role="navigation" aria-label="Rodapé — a GX"><span class="hx-foot-h">A GX Smart</span><a href="/sobre/">Quem somos</a><a href="#expertise">Serviços</a><a href="#projetos">Projetos</a><a href="#contato">Contato</a><a href="https://vagas.gxsmart.com.br/" target="_blank" rel="noopener noreferrer">Trabalhe conosco<span class="hx-sr"> (abre em nova aba)</span></a></div>
<div role="navigation" aria-label="Rodapé — serviços"><span class="hx-foot-h">Nossos serviços</span><a href="/servicos/desenvolvimento-de-sites/">Sites institucionais</a><a href="/servicos/e-commerce/">E-commerce</a><a href="/servicos/gestao-de-trafego/">Gestão de tráfego</a><a href="/servicos/marketplaces/">Marketplaces</a><a href="/servicos/social-media/">Social media</a><a href="/servicos/">Todos os serviços</a></div>
<div class="hx-foot-act"><span class="hx-foot-h">Atendimento</span>
<a class="hx-act hx-act-main" href="/cartao-virtual/"><span class="hx-act-ico">${ico2(FI.card)}</span><span><strong>Cartão virtual</strong><em>Salve nosso contato</em></span></a>
<a class="hx-act" href="#contato"><span class="hx-act-ico">${ico2(FI.doc)}</span><span><strong>Solicitar orçamento</strong><em>Formulário rápido</em></span></a>
<a class="hx-act" href="${WA}" target="_blank" rel="noopener noreferrer"><span class="hx-act-ico">${ico2(I.wa)}</span><span><strong>Chamar no WhatsApp</strong><em>Resposta direta</em></span><span class="hx-sr"> (abre em nova aba)</span></a>
</div>
<div class="hx-foot-talk"><span class="hx-foot-h">Fale conosco</span><span class="hx-foot-lbl">WhatsApp</span><a href="${WA}" target="_blank" rel="noopener noreferrer">(11) 97708-5852</a><span class="hx-foot-lbl">E-mail</span><a href="mailto:sac@gxsmart.com.br">sac@gxsmart.com.br</a><span class="hx-foot-lbl">Instagram</span><a href="https://www.instagram.com/gxsmartofc/" target="_blank" rel="noopener noreferrer">@gxsmartofc</a></div>
<div class="hx-foot-addr"><span class="hx-foot-h">Endereço</span><address>R. Dr. Oscar Egydio de Araújo, 526<br>Jardim Silva Teles<br>São Paulo / SP<br>CEP 08160-620</address><span class="hx-foot-lbl">Como chegar</span><div class="hx-foot-go"><a href="${MAPS}" target="_blank" rel="noopener noreferrer" aria-label="Abrir no Google Maps (nova aba)">${ico2(FI.nav)}<span>Maps</span></a><a href="${WAZE}" target="_blank" rel="noopener noreferrer" aria-label="Abrir no Waze (nova aba)">${ico2(FI.waze)}<span>Waze</span></a></div></div>
</div>
<div class="hx-foot-bottom"><span>© <span class="hx-year">2026</span> GX Smart. Todos os direitos reservados.</span><nav class="hx-foot-legal" aria-label="Rodapé — informações legais"><a href="/politica-de-privacidade/">Política de privacidade</a><a href="/termos-de-uso/">Termos de uso</a><a href="/politica-de-privacidade/#cookies" data-cookies>Preferências de cookies</a></nav><a class="back-top hx-top" href="#inicio" aria-label="Voltar ao início">${ico2(I.up)}</a></div>
</footer>`;
}
