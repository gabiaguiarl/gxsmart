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

// Serviços: os 10 com página própria + complementares e novos confirmados pela GX (sem página: vão ao contato).
const CATEGORIAS = [
  {
    n: '01', titulo: 'Desenvolvimento digital', texto: 'Presença própria na internet, feita para apresentar sua empresa e vender.',
    img: ['/assets/website/website-composition.webp', 640, 'Composição ilustrativa de sites e interfaces'],
    itens: [
      ['Sites institucionais', 'Sua empresa apresentada com clareza e credibilidade.', '/servicos/desenvolvimento-de-sites/'],
      ['E-commerce', 'Sua loja virtual, do primeiro olhar ao pedido.', '/servicos/e-commerce/'],
      ['Landing pages', 'Páginas com um objetivo: transformar visitas em contatos.', '/servicos/landing-pages/'],
      ['Sistemas e aplicações', 'Ferramentas digitais sob medida para a rotina da empresa.', null],
      ['Cartões virtuais', 'Seu cartão de visita digital, fácil de compartilhar.', null],
      ['Catálogos no WhatsApp', 'Produtos organizados para facilitar o atendimento.', null],
    ],
  },
  {
    n: '02', titulo: 'Marketing e performance', texto: 'Estratégia e canais para levar sua marca até quem procura por ela.',
    img: ['/assets/traffic/traffic-composition.webp', 640, 'Composição ilustrativa de anúncios e campanhas'],
    itens: [
      ['Gestão de tráfego pago', 'Campanhas para levar mais pessoas até seus produtos.', '/servicos/gestao-de-trafego/'],
      ['Google Ads', 'Anúncios no Google para aparecer quando procuram por você.', null],
      ['SEO', 'Seu site mais fácil de encontrar nas buscas.', null],
      ['Google Meu Negócio', 'Sua empresa visível nas buscas e no Google Maps.', null],
      ['Marketing digital', 'Direção estratégica para comunicar sua marca.', '/servicos/marketing-digital/'],
      ['Social media', 'Conteúdo e relacionamento nas redes sociais.', '/servicos/social-media/'],
      ['Marketplaces', 'Seus produtos no Mercado Livre, Shopee e TikTok Shop.', '/servicos/marketplaces/'],
    ],
  },
  {
    n: '03', titulo: 'Design e comunicação', texto: 'Identidade, imagem e conteúdo que traduzem a personalidade da marca.',
    img: ['/assets/design/design-composition.webp', 640, 'Composição ilustrativa de design e identidade visual'],
    itens: [
      ['Identidade visual e branding', 'A personalidade da sua marca, do logo à comunicação.', null],
      ['Design digital', 'Artes e layouts que valorizam sua marca.', '/servicos/design-digital/'],
      ['UI/UX design', 'Telas e jornadas pensadas para quem usa.', null],
      ['Produção audiovisual', 'Vídeos para mostrar produtos e contar sua história.', '/servicos/producao-audiovisual/'],
      ['Lives de vendas', 'Produtos apresentados e vendidos ao vivo.', '/servicos/lives-de-vendas/'],
    ],
  },
];
export const NOVOS_SERVICOS_FORM = ['Sistemas e aplicações', 'Cartões virtuais', 'Google Ads', 'SEO', 'Identidade visual e branding', 'UI/UX design'];

export function solutionsSection() {
  const total = CATEGORIAS.reduce((n, c) => n + c.itens.length, 0);
  const item = ([nome, texto, url]) => url
    ? `<li><a class="hx-svc" href="${url}"><strong>${nome}</strong><span>${texto}</span><em>Conhecer ${svg('arrow', 'hx-ico hx-ico-sm')}</em></a></li>`
    : `<li><a class="hx-svc" href="#contato" data-service="${nome}"><strong>${nome}</strong><span>${texto}</span><em>Solicitar orçamento ${svg('arrow', 'hx-ico hx-ico-sm')}</em></a></li>`;
  return `<section class="expertise section hx-solutions" id="expertise" aria-labelledby="hx-sol-t">
<div class="hx-grid hx-sol-head">
<div><p class="hx-kicker hx-rv">O que fazemos</p><h2 id="hx-sol-t" class="hx-rv">Soluções digitais com <em>propósito.</em></h2></div>
<div class="hx-sol-intro hx-rv"><p>Do planejamento à entrega, criamos projetos com design, tecnologia e estratégia, sempre alinhados aos objetivos do seu negócio.</p><p class="hx-count">${total} serviços em 3 frentes</p></div>
</div>
${CATEGORIAS.map((c, k) => `<article class="hx-cat${k % 2 ? ' hx-cat-alt' : ''}" aria-labelledby="hx-cat-${c.n}">
<figure class="hx-cat-media hx-rv"><span class="hx-cat-n" aria-hidden="true">${c.n}</span><img src="${c.img[0]}" width="640" height="${c.img[1]}" loading="lazy" decoding="async" alt="${c.img[2]}" /></figure>
<div class="hx-cat-body"><h3 id="hx-cat-${c.n}" class="hx-rv">${c.titulo}</h3><p class="hx-cat-text hx-rv">${c.texto}</p><ul class="hx-svc-list">${c.itens.map(item).join('')}</ul></div>
</article>`).join('\n')}
<div class="hx-sol-cta hx-rv"><p>Não encontrou exatamente o que precisa?</p><a class="hx-btn" href="#contato">Conte sua ideia para a equipe ${svg('arrow', 'hx-ico hx-ico-sm')}</a></div>
<div class="hx-bridge"><div class="network-transition"><canvas class="net-canvas" aria-hidden="true"></canvas><span>IDEIAS CONECTADAS. POSSIBILIDADES AMPLIADAS.</span></div></div>
</section>`;
}
