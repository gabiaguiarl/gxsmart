#!/usr/bin/env node
/**
 * Gera as páginas legais: /politica-de-privacidade/ e /termos-de-uso/ (HTML estático).
 *   node scripts/gerar-legal.mjs
 * Cabeçalho e rodapé vêm da home (dist/index.html). Estilos: CSS base + layout-refined + servico + sobre + legal.css.
 * Também copia o aviso de cookies (src/consentimento → dist/assets/consentimento).
 * Texto-base preparado pela equipe do site; recomenda-se revisão jurídica. Sem CNPJ até ser informado.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const slice = (open, close) => { const a = home.indexOf(open); const b = home.indexOf(close, a); if (a < 0 || b < 0) throw new Error('Trecho não encontrado: ' + open); return home.slice(a, b + close.length); };
const toHome = (html) => html.replace(/href="#inicio"/g, 'href="/"').replace(/href="#([\w-]+)"/g, 'href="/#$1"');
const header = toHome(slice('<header class="header">', '</header>')).replace('<span class="header-current" aria-hidden="true"></span>', '');
const footer = toHome(slice('<footer', '</footer>'));
const baseCss = (home.match(/href="(\/assets\/index-[\w-]+\.css)"/) || [])[1];
if (!baseCss) throw new Error('CSS base da home não encontrado');

const ATUALIZADO = '16 de dezembro de 2026';
const CONTATO = 'sac@gxsmart.com.br';
const ENDERECO = 'R. Dr. Oscar Egydio de Araújo, 526, Jardim Silva Teles, São Paulo/SP, CEP 08160-620';

const PRIVACIDADE = {
  slug: 'politica-de-privacidade',
  titulo: 'Política de privacidade',
  h1: 'POLÍTICA DE <em>PRIVACIDADE</em>',
  desc: 'Como a GX Smart coleta, usa e protege dados pessoais neste site, em conformidade com a Lei Geral de Proteção de Dados (LGPD).',
  secoes: [
    ['quem-somos', '1. Quem somos', [
      `Esta política explica como a <strong>GX Smart</strong>, com endereço na ${ENDERECO}, trata dados pessoais de quem visita este site ou entra em contato conosco, de acordo com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados — LGPD).`,
      `Para qualquer assunto sobre privacidade e dados pessoais, fale com a gente pelo e-mail <a href="mailto:${CONTATO}">${CONTATO}</a>.`,
    ]],
    ['dados', '2. Quais dados tratamos', [
      '<strong>Dados que você nos envia:</strong> nome, e-mail, telefone, serviço de interesse e mensagem, quando você preenche o formulário de contato ou fala com a gente pelo WhatsApp, por e-mail ou por telefone.',
      '<strong>Formulário do site:</strong> o formulário de contato não armazena as informações em nosso servidor. Ao enviar, o WhatsApp é aberto com o seu texto para que você revise e envie a mensagem.',
      '<strong>Dados de navegação:</strong> informações técnicas enviadas automaticamente pelo navegador, como endereço IP, tipo de dispositivo e páginas acessadas, usadas para o funcionamento e a segurança do site.',
    ]],
    ['finalidades', '3. Para que usamos os dados', [
      'Responder ao seu contato e preparar orçamentos e propostas.',
      'Prestar os serviços contratados e manter a comunicação durante os projetos.',
      'Garantir o funcionamento, a segurança e a melhoria do site.',
      'Cumprir obrigações legais e regulatórias.',
    ], 'lista'],
    ['bases', '4. Bases legais', [
      'Tratamos dados pessoais com base nas hipóteses previstas no art. 7º da LGPD, principalmente: execução de contrato ou de procedimentos preliminares a pedido do titular (como orçamentos), cumprimento de obrigação legal, legítimo interesse (como a segurança do site) e consentimento, quando aplicável (como cookies opcionais).',
    ]],
    ['compartilhamento', '5. Compartilhamento', [
      'Não vendemos dados pessoais. Os dados podem ser tratados por fornecedores necessários ao funcionamento do site e do atendimento, como hospedagem, e-mail e WhatsApp, e por autoridades quando houver obrigação legal.',
      'O site possui links para serviços de terceiros, como WhatsApp, Instagram, Google Maps, Waze e o portal de vagas da GX Smart. Ao acessá-los, valem as políticas de privacidade de cada serviço.',
    ]],
    ['cookies', '6. Cookies', [
      'Cookies e tecnologias semelhantes são pequenos arquivos ou registros guardados no seu navegador.',
      '<strong>Essenciais:</strong> necessários para o site funcionar e para lembrar a sua escolha sobre cookies. Não podem ser desativados.',
      '<strong>Análise e marketing:</strong> usados apenas com a sua permissão, para medir visitas e mostrar anúncios mais relevantes. Hoje o site não utiliza ferramentas dessas categorias; se passar a utilizar, elas só serão ativadas para quem aceitar.',
      'O site carrega fontes do Google Fonts, serviço que recebe dados técnicos de acesso, como o endereço IP, para entregar as fontes.',
      'Você pode mudar sua escolha a qualquer momento em <a href="/politica-de-privacidade/#cookies" data-cookies>Preferências de cookies</a> ou nas configurações do seu navegador.',
    ]],
    ['retencao', '7. Por quanto tempo guardamos', [
      'Os dados são mantidos pelo tempo necessário para cumprir as finalidades desta política, prestar os serviços contratados e atender a obrigações legais. Depois disso, são excluídos ou anonimizados.',
      'A sua escolha sobre cookies fica guardada no navegador por até 12 meses.',
    ]],
    ['direitos', '8. Seus direitos', [
      'Conforme o art. 18 da LGPD, você pode solicitar: confirmação da existência de tratamento; acesso aos dados; correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade; informação sobre compartilhamento; e revogação do consentimento.',
      `Para exercer seus direitos, escreva para <a href="mailto:${CONTATO}">${CONTATO}</a>. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
    ]],
    ['seguranca', '9. Segurança', [
      'Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais contra acessos não autorizados, perda ou alteração, como conexão segura (HTTPS) neste site.',
    ]],
    ['alteracoes', '10. Alterações desta política', [
      'Esta política pode ser atualizada para refletir mudanças no site, nos serviços ou na legislação. A data da última atualização fica indicada no topo da página.',
    ]],
  ],
};

const TERMOS = {
  slug: 'termos-de-uso',
  titulo: 'Termos de uso',
  h1: 'TERMOS DE <em>USO</em>',
  desc: 'Condições de uso do site da GX Smart: conteúdo, propriedade intelectual, links externos e responsabilidades.',
  secoes: [
    ['aceitacao', '1. Aceitação', [
      'Ao acessar e usar este site, você concorda com estes Termos de uso e com a nossa <a href="/politica-de-privacidade/">Política de privacidade</a>. Se não concordar, recomendamos não utilizar o site.',
    ]],
    ['site', '2. Sobre o site', [
      'Este site apresenta a GX Smart, seus serviços, projetos e canais de contato. As informações têm caráter informativo e não constituem proposta comercial.',
      'Valores, prazos e condições de cada serviço são definidos em proposta personalizada, de acordo com as necessidades de cada empresa.',
    ]],
    ['uso', '3. Uso adequado', [
      'Utilizar o site de forma lícita e de acordo com estes termos.',
      'Não tentar acessar áreas restritas, interferir no funcionamento do site ou usar meios automatizados para coletar conteúdo.',
      'Fornecer informações verdadeiras ao entrar em contato.',
    ], 'lista'],
    ['propriedade', '4. Propriedade intelectual', [
      'Textos, marcas, logotipos, imagens, layouts e demais conteúdos deste site pertencem à GX Smart ou a seus respectivos titulares e são protegidos pela legislação de direitos autorais e de propriedade industrial.',
      'Os projetos exibidos no portfólio pertencem aos respectivos clientes e são apresentados com finalidade de demonstração. É proibida a reprodução, total ou parcial, sem autorização prévia.',
    ]],
    ['links', '5. Links para outros sites', [
      'O site contém links para serviços de terceiros, como WhatsApp, Instagram, Google Maps, Waze e sites de clientes. A GX Smart não controla esses serviços e não se responsabiliza por seus conteúdos ou práticas de privacidade.',
    ]],
    ['responsabilidade', '6. Responsabilidades', [
      'Trabalhamos para manter o site disponível e as informações atualizadas, mas podem ocorrer interrupções temporárias, por manutenção ou por fatores fora do nosso controle.',
      'A GX Smart não se responsabiliza por danos decorrentes do uso indevido do site ou da impossibilidade temporária de acesso.',
    ]],
    ['alteracoes', '7. Alterações', [
      'Estes termos podem ser atualizados a qualquer momento. A data da última atualização fica indicada no topo da página.',
    ]],
    ['lei', '8. Legislação e foro', [
      'Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo/SP para resolver eventuais questões, ressalvados os direitos previstos no Código de Defesa do Consumidor.',
      `Dúvidas sobre estes termos: <a href="mailto:${CONTATO}">${CONTATO}</a>.`,
    ]],
  ],
};

const render = (d) => `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#050505" />
  <title>${d.titulo} | GX Smart</title>
  <meta name="description" content="${d.desc}" />
  <link rel="canonical" href="/${d.slug}/" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${d.titulo} — GX Smart" />
  <meta property="og:description" content="${d.desc}" />
  <meta property="og:locale" content="pt_BR" />
  <link rel="icon" href="/assets/favicon.png" />
  <link rel="stylesheet" href="${baseCss}">
  <link rel="stylesheet" href="/assets/layout-refined.css">
  <link rel="stylesheet" href="/assets/servicos/servico.css">
  <link rel="stylesheet" href="/assets/sobre/sobre.css">
  <link rel="stylesheet" href="/assets/legal/legal.css">
  <link rel="stylesheet" href="/assets/consentimento/consent.css">
  <script src="/assets/consentimento/consent.js" defer></script>
  <link rel="stylesheet" href="/assets/flutuante/wa-float.css">
  <script src="/assets/flutuante/wa-float.js" defer></script>
  <script>document.documentElement.classList.add("sv-js");setTimeout(function(){document.documentElement.classList.add("sv-done")},3000)</script>
  <script type="module" src="/assets/servicos/servico.js"></script>
  <script type="module" src="/assets/home/hx.js"></script>
</head>
<body class="sv-page sb-page lg-page">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
${header}
<div class="sv-progress" aria-hidden="true"><span></span></div>
<main id="conteudo">
  <section class="sb-hero lg-hero" aria-labelledby="lg-title">
    <div class="sv-wrap">
      <nav class="sv-crumbs" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">${d.titulo}</span></nav>
      <h1 id="lg-title">${d.h1}</h1>
      <p class="lg-date">Última atualização: ${ATUALIZADO}</p>
    </div>
  </section>
  <div class="lg-doc">
    <div class="sv-wrap lg-grid">
      <nav class="lg-toc" aria-label="Nesta página"><p>Nesta página</p>${d.secoes.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
      <article class="lg-body">
${d.secoes.map(([id, t, ps, tipo]) => `        <section id="${id}"><h2>${t}</h2>${tipo === 'lista' ? `<ul>${ps.map((p) => `<li>${p}</li>`).join('')}</ul>` : ps.map((p) => `<p>${p}</p>`).join('')}</section>`).join('\n')}
      </article>
    </div>
  </div>
</main>
${footer}
</body>
</html>
`;

for (const d of [PRIVACIDADE, TERMOS]) {
  fs.mkdirSync(path.join(DIST, d.slug), { recursive: true });
  fs.writeFileSync(path.join(DIST, d.slug, 'index.html'), render(d));
}
for (const [src, dst] of [['src/legal/legal.css', 'assets/legal/legal.css'], ['src/consentimento/consent.css', 'assets/consentimento/consent.css'], ['src/consentimento/consent.js', 'assets/consentimento/consent.js'], ['src/flutuante/wa-float.css', 'assets/flutuante/wa-float.css'], ['src/flutuante/wa-float.js', 'assets/flutuante/wa-float.js']]) {
  fs.mkdirSync(path.dirname(path.join(DIST, dst)), { recursive: true });
  fs.copyFileSync(path.join(ROOT, src), path.join(DIST, dst));
}
console.log('Páginas geradas: /politica-de-privacidade/ e /termos-de-uso/ (+ aviso de cookies em assets/consentimento)');
