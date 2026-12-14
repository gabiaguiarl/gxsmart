// logo: official client mark in its original colours (client's own brand files); theme: card background family. No logo = typographic
// fallback flagged data-logo="pendente" (Área Monitorada uses the Fênix brand; vdm3d.com.br is offline).
export const projects = [
  { name: 'Samsara Essence', category: 'E-commerce', image: 'samsara.png', logo: { file: 'samsara-oficial.webp', w: 571, h: 640 }, theme: 'samsara', url: 'https://samsaraessence.com.br/' },
  { name: 'Fênix Services', category: 'Institucional', image: 'fenix.png', logo: { file: 'fenix-oficial.webp', w: 640, h: 354 }, theme: 'fenix', url: 'https://fenixservices.com.br/' },
  { name: 'MDG Automação', category: 'E-commerce', image: 'mdg.png', logo: { file: 'mdg-oficial.webp', w: 584, h: 640 }, theme: 'mdg', url: 'https://mdgautomacao.com.br/' },
  { name: 'Área Monitorada', category: 'Institucional', image: 'area.png', url: 'https://areamonitorada.com.br/' },
  { name: 'Loja Fênix', category: 'E-commerce', image: 'loja-fenix.png', logo: { file: 'fenix-oficial-clara.webp', w: 576, h: 303 }, theme: 'loja', url: 'https://loja.fenixservices.com.br/' },
  { name: 'VDM3D', category: 'E-commerce', image: 'vdm.png', url: 'https://vdm3d.com.br/' },
];
// Order = commercial priority (sales channels first). [title, description, tag, icon, kind]
export const services = [
  ['Marketplaces', 'Venda em plataformas como Shopee e Mercado Livre.', 'Shopee, Mercado Livre e outros', 'store', 'marketplace'],
  ['E-commerce', 'Sua loja virtual para vender diretamente aos clientes.', 'Loja virtual', 'bag', 'commerce'],
  ['Lives de Vendas', 'Apresente seus produtos e venda em transmissões ao vivo.', 'Vendas ao vivo', 'live', 'live'],
  ['Marketing Digital', 'Estratégias de divulgação para aproximar sua marca de clientes.', 'Campanhas', 'megaphone', 'marketing'],
  ['Desenvolvimento de Sites', 'Sites profissionais para apresentar sua empresa e seus serviços.', 'Site profissional', 'globe', 'website'],
  ['Social Media', 'Conteúdo e gestão para as redes sociais da sua marca.', 'Redes sociais', 'share', 'social'],
  ['Produção Audiovisual', 'Vídeos para apresentar seus produtos e sua marca.', 'Vídeos', 'camera', 'video'],
  ['Design Digital', 'Identidade visual e peças digitais para sua marca.', 'Artes e layouts', 'palette', 'design'],
  ['Gestão de Tráfego', 'Anúncios pagos para alcançar novos clientes.', 'Anúncios', 'chart', 'traffic'],
  ['Landing Pages', 'Páginas de campanha que facilitam o contato com sua empresa.', 'Páginas de venda', 'panels', 'landing'],
];
export const complementaryServices = ['Catálogos no WhatsApp', 'Google Meu Negócio'];
export function buildContactUrl({name, email, phone, service, message}) {
  const text = `Olá, GX! Sou ${name}.\nE-mail: ${email}\nTelefone: ${phone}\nInteresse: ${service}\n${message}`;
  return `https://wa.me/5511977085852?text=${encodeURIComponent(text)}`;
}

// Commercial CTA: the real WhatsApp contact, with a short prefilled message.
export const SALES_URL = `https://wa.me/5511977085852?text=${encodeURIComponent('Olá, GX! Quero vender mais. Podemos conversar?')}`;

// Official marketplace symbols for the 3D Marketplaces scene (src/services3d.js), shown
// as glossy app-icon tiles (brand-colour tile + symbol in relief). Only official SVG
// files from the brands' press/brand kits may be used — never redrawn or AI-generated.
// Missing files are skipped. Keep `enabled: false` until at least one file exists in
// public/assets/marketplaces/. Confirm with GX which marketplaces it actually operates. See docs/18.
export const MARKETPLACE_LOGOS = {
  enabled: false,
  items: [
    { name: 'Shopee', file: '/assets/marketplaces/shopee.svg', tile: '#EE4D2D' },
    { name: 'Mercado Livre', file: '/assets/marketplaces/mercado-livre.svg', tile: '#FFE600' },
    { name: 'Amazon', file: '/assets/marketplaces/amazon.svg', tile: '#FFFFFF' },
    { name: 'Magalu', file: '/assets/marketplaces/magalu.svg', tile: '#0086FF' },
  ],
};
