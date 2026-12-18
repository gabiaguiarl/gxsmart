# Changelog — GX Smart

Histórico das fases de refinamento publicadas no GitHub. O histórico anterior (12 a 15/11/2026) está em [docs/CHANGELOG.md](docs/CHANGELOG.md).

## 18/12/2026 — Site novo no domínio principal gxsmart.com.br

- O site novo passa a ser publicado em https://gxsmart.com.br, no lugar do WordPress antigo (backup guardado).
- `publicar.cmd` publica no domínio principal por padrão; `-Dominio novo.gxsmart.com.br` publica no subdomínio de teste.
- Endereços antigos redirecionam: /quemsomos/ e /by-gabriela-aguiar/ → /sobre/; /politica-e-privacidade/ → /politica-de-privacidade/.
- www.gxsmart.com.br leva para gxsmart.com.br; feeds, categorias, tags, autores e sitemaps do WordPress respondem "não existe mais".
- Cartão de contato (vCard) e security.txt com o endereço gxsmart.com.br.

## 18/12/2026 — Segurança do site

- O servidor só aceita abrir páginas; envios de dados (spam de robôs) são recusados.
- Endereços do WordPress antigo (login, comentários, xmlrpc, wp-admin) e arquivos PHP respondem "não existe mais".
- Arquivos ocultos, backups e configurações nunca são entregues; filtro contra tentativas de injeção no link.
- Cabeçalhos de segurança: HTTPS obrigatório, Content-Security-Policy, proteção contra o site ser embutido em outros, entre outros.
- Novo `/.well-known/security.txt` com o contato sac@gxsmart.com.br.

## 18/12/2026 — Menu do celular redesenhado

- Menu aberto com links maiores, divisórias e setinha roxa; a página atual aparece em lilás.
- "Vamos conversar" virou botão roxo cheio, com texto e seta centralizados.
- Painel com cantos arredondados embaixo e sombra suave.

## 18/12/2026 — Correção em "Ideias que transformam"

- Sem animação (aparelho com "reduzir movimento" ou economia de bateria), a seção mostra só "Ideias que transformam.", sem empilhar as duas frases.
- Com animação, a troca de "Ideias em movimento." para "Ideias que transformam." segue igual.

## 18/12/2026 — WhatsApp flutuante, animações no celular, cookies compacto e menu de barrinhas

- Botão flutuante do WhatsApp no canto inferior direito (computador e celular), em todas as páginas exceto o cartão virtual.
- Animações no celular:
  - O 3D do GX no topo e a animação de "Ideias que transformam" agora rodam também no celular.
  - O cálculo da rolagem é refeito após o carregamento, para a animação acompanhar a rolagem.
- Aviso de cookies compacto (estilo AdOpt):
  - Card pequeno com Customizar, Rejeitar e Aceitar.
  - Depois da escolha, um ícone fixo no canto inferior esquerdo reabre as preferências.
- Menu do celular com três barrinhas que viram X ao abrir.
- Testes: 13/13.

## 16/12/2026 — Trabalhe conosco, aviso de cookies e páginas legais

- Trabalhe conosco:
  - Link no rodapé que abre https://vagas.gxsmart.com.br/ em nova aba.
  - O endereço `/trabalhe-conosco/` redireciona para o portal de vagas.
- Aviso de cookies (LGPD) em todas as páginas:
  - Opções: Aceitar todos, Recusar opcionais e Preferências (Essenciais, Análise e Marketing).
  - A escolha fica guardada no navegador por 12 meses.
  - O link "Preferências de cookies" no rodapé reabre o aviso.
  - Opcionais desligados por padrão; hoje o site não usa ferramentas de análise ou marketing.
- Novas páginas `/politica-de-privacidade/` e `/termos-de-uso/`, com índice lateral e links no rodapé.
- Texto-base para revisão jurídica; CNPJ fica de fora até ser informado.
- Testes: 13/13.

## 16/12/2026 — Rodapé mais intuitivo e cartão virtual da GX

- Rodapé (home, Sobre e páginas de serviço):
  - Colunas: A GX Smart, Nossos serviços (links para as páginas), Atendimento, Fale conosco e Endereço.
  - Atendimento em botões: Cartão virtual (destaque), Solicitar orçamento e Chamar no WhatsApp.
  - Contatos com rótulos (WhatsApp, E-mail, Instagram) e "Como chegar" pelo Maps e pelo Waze.
  - Ícone do Instagram no topo do rodapé.
  - Corrigidos os links de serviços que não levavam a lugar nenhum.
- Nova página `/cartao-virtual/`:
  - Feita para o celular, com Compartilhar, WhatsApp, e-mail, atalhos (Orçamento, Como chegar, Salvar contato, Site completo), serviços, endereço e Instagram.
  - "Salvar contato" baixa o arquivo `gx-smart.vcf`.
  - Só dados reais; horário e CNPJ ficam de fora até serem informados.
- Testes: 13/13.

## 16/12/2026 — Perguntas frequentes revisadas nas páginas de serviço

- As 20 páginas de serviço ganharam perguntas frequentes novas, com linguagem direta e comercial. Só o texto mudou; o layout é o mesmo.
- Cada página tem de 6 a 7 perguntas: a maioria específica do serviço, mais três padrão (contratar só o serviço, investimento e como pedir orçamento).
- As respostas começam com "Sim" ou "Não" quando cabe e não citam preços, prazos, garantias ou resultados.
- Removidas as respostas que apenas mandavam conversar com a equipe.
- Testes: 13/13.

## 16/12/2026 — Página Sobre, novos serviços e páginas para todos os cards

- Nova página `/sobre/`:
  - Título do topo em maiúsculas: "TECNOLOGIA FEITA DE PERTO PARA O SEU NEGÓCIO."
  - Seções: Quem somos, Como atendemos, Propósito, Missão/Visão/Valores, Diferenciais, Metodologia e chamada para contato.
- Home:
  - O bloco "Sobre a GX Smart" saiu da home; no menu, "O estúdio" virou "Sobre" e leva a `/sobre/`.
  - Os serviços vêm logo depois do hero.
  - A faixa "Ideias conectadas. Possibilidades ampliadas." fica entre Projetos e Diferenciais.
  - Fundo bege trocado por lilás claro (`#f3f1f8`) em todo o site.
  - Removido o número (11) 98866-3489.
- Serviços:
  - Dois cards novos: Criação de chatbot e WhatsApp integrado ao seu sistema.
  - Imagens novas enviadas pela cliente nos cards (incluindo Identidade visual v4).
  - Os 20 cards levam a uma página própria.
- Páginas de serviço:
  - Cada uma usa no topo a imagem do serviço, com selos ao redor.
  - 10 páginas novas, com textos provisórios: Sistemas e aplicações, Google Ads, SEO, Google Meu Negócio, UI/UX design, Cartões virtuais, Criação de chatbot, Catálogos no WhatsApp, WhatsApp integrado e Identidade visual.
  - Agora são 20 páginas.
- Testes: 13/13.

## 15/12/2026 — Novo texto do hero e imagens dos serviços enviadas pela cliente

- Hero:
  - Título: "TECNOLOGIA INTELIGENTE. / ESTRATÉGIA DIGITAL. / RESULTADOS REAIS."
  - Subtítulo: "Criamos sites, lojas virtuais e estratégias digitais para sua empresa vender mais."
  - Botões abaixo do texto: lado a lado no computador, empilhados no celular.
  - Removida a linha "GX SMART — TECNOLOGIA EM MOVIMENTO".
  - No computador, o título tem tamanho limitado para não cobrir a arte do GX.
- Serviços: novas imagens enviadas pela cliente nos cards de E-commerce, Gestão de tráfego, Landing pages, Social media, Marketplaces e Identidade visual (`assets/servicos-cards/*-v*.webp`, 760px).
- Testes: 11/11.

## 14/12/2026 — Serviços no modelo da cliente (cards com imagem)

- Soluções segue o modelo aprovado pela cliente:
  - 8 destaques em 4×2: Sites institucionais, E-commerce, Gestão de tráfego, Landing pages, Social media, Marketplaces, Identidade visual e Produção audiovisual.
  - Cada card tem imagem clara no topo, título, descrição curta e seta roxa. O card inteiro é clicável.
- Imagens em `assets/servicos-cards/`: 7 recortadas do modelo e a de Marketplaces enviada pela cliente.
- Topo da seção: título em uma linha, filtros com sublinhado roxo e "Ver todos os serviços".
- No celular, os cards ficam na horizontal (imagem à esquerda).
- Pendente: os outros 10 serviços aparecem com ícone autoral até receberem imagens no mesmo estilo.
- Rotas e pedidos de orçamento continuam os mesmos.
- Testes: 11/11.

## 14/12/2026 — Etapa 3 (Metodologia, Contato, Rodapé) e vitrine de serviços Ultra Clean

**Soluções — vitrine Ultra Clean**
- A seção agora tem um card individual por serviço: fundo branco, borda fina, título em peso médio, descrição de até duas linhas e uma seta discreta. O card inteiro é clicável.
- Cada serviço tem um ícone autoral próprio, com traço fino em preto e um único detalhe roxo. Não há imagens, etiquetas ou botões nos cards.
- A seção abre com 5 destaques: Sites institucionais, E-commerce, Gestão de tráfego pago, Social media e Landing pages. Filtros simples (Destaques, Desenvolvimento, Marketing, Design) e "Ver todos os 18 serviços" mostram o restante. Sem JS, os 18 cards ficam visíveis.
- No desktop, a seção ocupa cerca de 525px.
- As 18 descrições foram encurtadas.
- Rotas e pedidos de orçamento continuam os mesmos.

**Metodologia**
- Trilha de 6 etapas: Descoberta, Estratégia, Criação, Desenvolvimento, Lançamento e Evolução.
- A linha roxa se preenche com a rolagem e acende cada etapa. No celular, a trilha fica na vertical.

**Contato**
- Canais diretos: WhatsApp em destaque, e-mail e endereço do estúdio.
- O formulário ficou em um cartão branco, com campos grandes, aviso de erro e o botão "Enviar pelo WhatsApp". A validação e a abertura do WhatsApp continuam iguais.
- A opção padrão do campo de interesse passou a ser "Quero uma orientação".

**Rodapé**
- Navegação, serviços, contatos e endereço (com Instagram e Cartão virtual), o botão "Vamos conversar" e "voltar ao topo".
- O ano é atualizado automaticamente.

**Técnica**
- Animações GSAP antigas de Metodologia, Contato e Rodapé e a cena 3D do CTA antigo foram neutralizadas no bundle.
- Removidos o CSS e o JS das versões anteriores de Soluções.
- O rótulo "Jornada" virou "Metodologia".
- 11/11 testes passando. Sem rolagem lateral de 360 a 1920px.

## 14/12/2026 — Serviços em módulos por frente e portfólio só com logos

**Resumo:** a seção de serviços foi refeita do zero e o portfólio passou a mostrar apenas as marcas. As demais seções não foram alteradas.

**Soluções — "módulos por frente"**
- A órbita, as abas laterais, os botões flutuantes e o painel de serviço selecionado foram removidos.
- Cada frente (Desenvolvimento digital, Marketing e performance, Design e comunicação) é um módulo com:
  - um bloco escuro com a composição 3D, o título, a proposta e a quantidade de serviços;
  - os serviços sempre visíveis, em cartões.
- Cada cartão traz ícone, título, descrição e a ação escrita: "Ver serviço" leva à página do serviço e "Pedir orçamento" leva ao formulário já preenchido. O cartão inteiro é clicável, com um só clique e sem depender de hover.
- Foram adicionados cartões de orientação: "Não sabe por onde começar?" e "Tem outra ideia em mente?".
- Movimento:
  - grade de pontos sutil no fundo;
  - traço roxo que se desenha no topo de cada módulo;
  - 3D flutuando;
  - entrada escalonada dos cartões;
  - ícone e brilho de destaque ao passar o mouse.
- Todos os movimentos respeitam a preferência de movimento reduzido.
- Os 18 serviços foram mantidos. A grade tem 3 colunas no desktop, 2 no tablet e 1 no celular.

**Portfólio — parede de logos**
- As capturas de tela dos sites, o filtro e o bloco de cartões virtuais foram removidos.
- Ficam 3 marcas: Samsara Essence, Fênix Services e MDG Automação. Cada uma tem logo, nome, tipo de projeto e link para o site. O título passou a ser "Marcas que confiam na GX."
- Novo logo da MDG Automação, com fundo transparente: `assets/clients/mdg-oficial-clara.webp`.
- Área Monitorada, VDM3D e Loja Fênix saíram da home a pedido. Os dados continuam em `src/data.js`.

**Técnica**
- JS e CSS das versões anteriores de Soluções e da vitrine do portfólio foram removidos.
- 10/10 testes passando, sem rolagem lateral de 360 a 1920px.

## 14/12/2026 — Redesign premium, Etapa 2: Portfólio e Diferenciais

**Resumo:** Portfólio e Diferenciais redesenhados em base clara, com grafite e roxo. Hero, "Ideias que transformam" e as demais seções não foram alterados.

**Portfólio — vitrine assimétrica**
- Os 6 projetos reais (Samsara Essence, Fênix Services, MDG Automação, Área Monitorada, Loja Fênix e VDM3D) aparecem com as capturas das páginas em moldura de navegador, sobre o tom de cada marca e com o logo quando disponível.
- Ao passar o mouse ou focar pelo teclado, a página percorre o site inteiro; a distância é calculada para cada projeto. "Visitar site" abre o site em nova aba.
- O filtro Todos / E-commerce / Institucional e os cartões virtuais (Fênix, MDG, Samsara e VDM3D) foram mantidos.
- As capturas foram convertidas para WebP (24–71 KB, antes 130–570 KB em PNG).

**Diferenciais — "Tecnologia é o meio. Você é o centro."**
- São 4 diferenciais: Feito para sua marca, Tudo no mesmo lugar, Proximidade em cada etapa e Parceria para evoluir.
- Um diagrama de órbita, com "Você" no centro, acende o diferencial em leitura. No celular, a lista aparece sem o diagrama.
- O trilho lateral de navegação agora mostra "Diferenciais".

**Técnica**
- As seções ficam em `portfolioSection()` e `differenceSection()` (`src/home/secoes.js`) e são aplicadas por `scripts/aplicar-home.mjs`.
- No bundle, foram neutralizadas as animações GSAP do portfólio antigo e corrigido o import duplicado do `hx.js`.
- 10/10 testes passando (novo teste para portfólio e diferenciais), sem rolagem lateral de 360 a 1440px e sem erros no console.

## 14/12/2026 — Soluções redesenhada: palco orbital

**Resumo:** a seção de serviços foi reconcebida a partir de três conceitos (rolagem horizontal, constelação total e palco orbital por frente). O escolhido foi o **palco orbital**, que dialoga com a órbita do banner principal. Hero, "Ideias que transformam" e as demais seções não foram alterados.

**Experiência**
- Frase de abertura em destaque: "Unimos tecnologia, criatividade e estratégia para transformar negócios."
- As 3 frentes aparecem em tipografia editorial como abas acessíveis (setas, Home e End).
- À direita, um palco escuro com a composição 3D da frente e os serviços dela orbitando ao redor. Os anéis giram devagar, há profundidade sutil ao mover o mouse e entrada escalonada ao trocar de frente.
- A barra "Serviço em destaque" acompanha o mouse ou o foco do teclado, com descrição e ação: "Conhecer o serviço" leva à página; "Solicitar orçamento" leva ao formulário com o serviço preenchido.
- No toque, o primeiro toque destaca o serviço e o segundo abre.
- No celular e no tablet, as frentes viram abas roláveis e os serviços aparecem em pílulas abaixo da imagem 3D.
- Os 18 serviços foram mantidos. Sem JavaScript, todos continuam sendo links reais.

**Técnica**
- Arquivos alterados: `src/home/secoes.js` (`solutionsSection`), `src/home/hx.js` (controlador das abas e do destaque) e o CSS v4 em `layout-refined.css`.
- Os estilos das versões v2 e v3 foram removidos.
- O movimento respeita a preferência de movimento reduzido.
- 9/9 testes passando, sem rolagem lateral de 360 a 1440px.

## 14/12/2026 — Redesign premium editorial, Etapa 1: Sobre e Soluções

**Resumo:** início do redesign premium da home. Seções claras (off-white e branco) com grafite e roxo como destaque, grid de 12 colunas e composição editorial. Hero e "Ideias que transformam" preservados integralmente.

**Sobre a GX Smart**
- Título "Tecnologia, design e estratégia para marcas que evoluem.", texto institucional, três fatos verificáveis (estúdio em São Paulo; sites, lojas, marketing e design no mesmo lugar; atendimento direto) e CTAs "Conheça nossos projetos" e "Fale com a GX Smart".
- Mockups com capturas reais de projetos da GX (MDG Automação no navegador, Samsara Essence no celular), em WebP.

**Soluções digitais com propósito**
- 18 serviços em 3 frentes: Desenvolvimento digital, Marketing e performance, Design e comunicação, cada uma com a composição 3D existente em painel escuro (fixo ao rolar no desktop).
- Os 10 serviços com página levam a `/servicos/<slug>/`; os demais (Sistemas e aplicações, Cartões virtuais, Catálogos no WhatsApp, Google Ads, SEO, Google Meu Negócio, Identidade visual e branding, UI/UX design) levam ao formulário com o serviço preenchido — novas opções incluídas no formulário.
- Faixa "Ideias conectadas" mantida como transição escura para "Ideias que transformam".

**Técnica**
- HTML das seções em `src/home/secoes.js`, aplicado por `scripts/aplicar-home.mjs` ao bundle, a `dist/index.html` e a `src/render.js` (marcadores reexecutáveis); motion leve em `src/home/hx.js` (revelação e parallax sutil, sem GSAP, respeita movimento reduzido).
- Animações das seções antigas removidas do bundle; base S01 (textos dos serviços) incorporada. Documentos de trabalho (`AGENTS.md`, `docs/STATE.md` etc.) versionados.

**Validação**
- 9/9 testes (teste dos cards antigos substituído pelo das 3 frentes); sem rolagem lateral em 1440, 1024, 768, 390 e 360px; imagens carregando; sem erros no console; Hero e manifesto conferidos.

## 19/11/2026 — Páginas de serviço: mais motion (todas) e piloto experiencial de Gestão de Tráfego

**Resumo:** as 10 páginas ganharam mais ícones e motion design; a página de Gestão de Tráfego virou a piloto experiencial, explicando o serviço com uma demonstração interativa em vez de grades de cards.

**Todas as páginas (v2)**
- Barra de progresso de leitura, títulos que sobem palavra por palavra (texto inteiro para leitores de tela), ícones que se desenham ao aparecer.
- Selos com ícone flutuando em volta da arte 3D, faixa animada de temas (nas páginas sem demonstração), cards com número e luz que segue o mouse, etapas que acendem em sequência, ícones orbitando o CTA final (órbita elíptica fora do texto).
- Selos ocultos no celular; tudo parado com movimento reduzido.

**Gestão de Tráfego (piloto v3)**
- Demonstração "Veja como uma campanha ganha vida": cenário SVG conceitual (produto, público, anúncio, canais Busca/Redes sociais/Vídeo, painel "ilustração", seu contato) com 4 etapas selecionáveis — Planejamento, Anúncios (anúncio se monta e se espalha pelos canais), Otimização (A/B e barras reorganizadas), Acompanhamento (linha do painel e contato). Sem métricas nem resultados.
- Abas acessíveis (setas, Home/End, foco), Anterior/Próximo, indicador de progresso; nada avança sozinho; texto de cada etapa com "O que você ganha".
- Selos da abertura viram atalhos para as etapas. "O que é" editorial com fluxo Quem procura → Seu anúncio → Seu contato. "Como começar" enxuto e "Por que a GX" em lista editorial. Faixa e grade de 4 cards removidas desta página.
- Gerador suporta demonstração e seções próprias por serviço (dado `demo` em `src/servicos/dados.js`); as outras 9 páginas seguem o modelo padrão.

**Validação**
- Teclado, anterior/próximo, selos e estados testados em 1440 e 390px; sem rolagem lateral; H1 único, títulos em ordem, sem IDs duplicados nem links quebrados; movimento reduzido sem animação; 9/9 testes da home.

## 19/11/2026 — Cards de serviço abrem a página do serviço

**Resumo:** clicar (ou tocar) em qualquer parte de um card de serviço da home agora abre a página individual dele; clicar no card grande abre a página do serviço em destaque.

- Card pequeno: clique em qualquer área (texto, imagem, título) → `/servicos/<slug>/`; Enter no título pelo teclado faz o mesmo.
- Card grande (palco): abre a página do serviço que está em destaque (selecionado por hover, foco ou rolagem).
- "Vamos conversar" mantém o destino (formulário de contato com o serviço preenchido).
- Hover no desktop continua mostrando a prévia no palco.
- Testado: cliques em cards, palco e "Vamos conversar" no desktop e toque no celular; 9/9 testes.

## 19/11/2026 — Fase 5: páginas individuais dos 10 serviços (texto provisório)

**Resumo:** cada card da home agora leva a uma página própria do serviço, com a mesma identidade visual, motion leve e conteúdo comercial introdutório. Os textos são provisórios (baseados no que a home já diz) e serão refinados com as informações da GX Smart.

**Páginas** (`/servicos/<slug>/`): Marketplaces, E-commerce, Lives de Vendas, Marketing Digital, Desenvolvimento de Sites, Social Media, Produção Audiovisual, Design Digital, Gestão de Tráfego e Landing Pages. `/servicos/` redireciona para os serviços da home.
- Estrutura: abertura com a composição 3D existente (flutuação, anéis orbitais, leve inclinação com o mouse) e motivo geométrico próprio de cada serviço; o que é (seção branca); como a GX ajuda; como funciona (etapas ligadas por linha animada); por que a GX (branca, só fatos do site); perguntas frequentes (sem preços ou prazos); serviços que combinam; CTA final com WhatsApp e formulário.
- Variação controlada: arte à direita ou à esquerda conforme o serviço, motivos e fundos distintos.
- Projetos relacionados omitidos (nenhum case confirmado por serviço).

**Técnica**
- HTML estático e indexável gerado por `node scripts/gerar-servicos.mjs` a partir de `src/servicos/dados.js`; cabeçalho e rodapé copiados da home.
- `servico.css` e `servico.js` próprios (IntersectionObserver + CSS, sem GSAP e sem dependências); conteúdo visível sem JS e com movimento reduzido.
- SEO: title, meta description e Open Graph próprios, H1 único, hierarquia de títulos, dados estruturados (Service).
- Home: link "Conhecer o serviço →" em cada card.
- Documentação: `docs/10-PAGINAS-DE-SERVICOS.md`.

**Validação**
- 10 páginas com título e descrição únicos, H1 único, JSON-LD válido, sem links ou arquivos quebrados; sem rolagem lateral em 390 e 1440px; 9/9 testes da home.

## 19/11/2026 — "Mais conexões para sua marca": cards dos serviços complementares

**Resumo:** os dois links simples viraram cards premium, clicáveis por inteiro, mais contidos que os 10 serviços principais.

- Catálogos no WhatsApp: ícone de sacola com itens (catálogo), "Seus produtos organizados para facilitar o atendimento e as vendas."
- Google Meu Negócio: ícone de pin com lupa de busca, "Mais visibilidade para sua empresa nas buscas e no Google Maps."
- Título 19–22px, descrição 16px, CTA "Saiba mais →"; superfície escura, borda discreta, roxo só nos detalhes. Lado a lado no desktop, empilhados no tablet/celular.
- Motion: entrada suave em sequência (animação existente reaproveitada); hover/foco com elevação de 4px, borda #7809AC, ícone com fundo roxo e microanimação (alça da sacola / pin e lupa), seta deslizando. Sem loops; movimento reduzido sem deslocamentos.
- Interação: card inteiro é o link (sem botões aninhados), destino #contato preservado e o clique continua preenchendo o serviço no formulário; foco com anel roxo.
- Ícones em SVG inline (sem novos assets). Sem rolagem lateral em 1440, 768, 390 e 360px; 9/9 testes.

## 19/11/2026 — Portfólio como vitrine de marcas (logos oficiais coloridas)

**Resumo:** "Cada marca. Um universo." deixa de ser uma coleção de logos brancas iguais e passa a valorizar a identidade de cada cliente, mantendo o preto e o roxo GX na interface.

**Marcas**
- Logos oficiais dos arquivos de marca dos clientes (Drive), em cores originais, sem filtros nem recoloração; apenas recorte de margens e otimização WebP (14–63 KB).
- Samsara Essence: fundo marfim quente e traço preto oficial.
- Fênix Services: azul-marinho oficial #182B50 (igual à placa da logo, sem emenda), vinheta nas bordas, filete laranja #FF6C00 no hover.
- MDG Automação: azul oficial #000AAB (confirmado no site), grade técnica só nas bordas, filete amarelo #FFE500 no hover; placa recortada até o desenho.
- Loja Fênix: superfície clara com a versão colorida da logo Fênix e calor laranja discreto.
- Área Monitorada e VDM3D: mantêm o card tipográfico; aguardam logos oficiais.

**Interação e informação**
- Hover/foco: elevação de ~5px, luz suave por cima da composição, borda e filete da cor da marca, seta em botão roxo; foco por teclado com anel roxo; movimento reduzido sem deslocamentos.
- Legenda: nome em destaque (19–22px), categoria em caixa alta, "Conhecer projeto ↗" sempre visível.
- A luz roxa do cursor (mix-blend) some sobre os cards de marca para não tingir as cores oficiais.

**Validação**
- 1440, 768, 390 e 360px sem rolagem lateral; 4 logos carregando; 9/9 testes.

## 19/11/2026 — "Ideias conectadas" em rede neural animada e "O que nos guia" sem medidor

**Resumo:** a animação de conexões foi refeita com muito mais presença, e a linha de três segmentos sob "Tecnologia. Criatividade. Resultados." foi removida.

- connect-graph.js reescrito em canvas 2D (sem dependências): pontos partem de uma espiral de ângulo áureo e se organizam em 4 camadas simétricas por lado; ligações acendem de fora para dentro com cabeça de luz; o rótulo acende; antenas expandem até as bordas.
- Depois da introdução: pulsos de luz com rastro percorrem caminhos até o rótulo (dados chegando à solução), ligações percorridas brilham, nós respiram; com mouse, nós próximos se ligam ao cursor e os pulsos ficam mais frequentes. Todo nó tem caminho até o rótulo.
- Horizontal no desktop (320px), vertical no celular (440px, menos pulsos); pausa fora da tela e com a aba oculta; movimento reduzido mostra o estado final estático. SVG substituído por <canvas class="net-canvas">.
- "O que nos guia": medidor (statement-meter) oculto; animação das palavras mantida.

## 19/11/2026 — Publicação pela API da Hostinger (mesmo método do MDG)

**Resumo:** o publicar.cmd deixou de usar FTP. Agora envia um zip e publica pela API oficial da Hostinger com token, como o projeto MDG: sem IP, usuário FTP ou pasta.

- scripts/hostinger-publicar.mjs: resolve a conta pelo domínio novo.gxsmart.com.br, envia o zip (upload TUS em partes, com retomada) e chama o deploy de site estático (websites/{domínio}/deploy), que substitui o conteúdo do subdomínio.
- publicar.ps1: monta o pacote a partir de dist/ (35 arquivos), gera o zip, oferece reaproveitar o token do projeto MDG, testa o acesso e pede confirmação antes de publicar; -SemEnviar só gera o pacote.
- configurar-token.cmd: grava o token em .env.hostinger-api (fora do Git) e testa o acesso; token recusado é descartado.
- Removidos o fluxo FTP e o diagnosticar.cmd (o FTP do hPanel apontava para outro armazenamento que não o do subdomínio).

## 18/11/2026 — Publicação no subdomínio novo.gxsmart.com.br

**Resumo:** script de publicação com dois cliques para a Hostinger, sem guardar senha.

- publicar.cmd / publicar.ps1: monta o pacote a partir de dist/ (sem backups .before-*, imagens de referência e capturas antigas do portfólio: 35 arquivos, ~1,6 MB) e envia por FTPS (curl do Windows) para public_html/novo, com confirmação antes do envio. Modo publicar.cmd -SemEnviar só gera o pacote.
- Senha pedida a cada execução, oculta e nunca gravada (arquivo temporário do curl removido mesmo em caso de erro); host e usuário em publicar.config, ignorado pelo Git. Envio só com TLS.
- .htaccess (public/ e dist/): HTTPS obrigatório, compressão e cache (HTML sempre revalidado, estáticos por 30 dias).

## 18/11/2026 — Etapa C: portfólio com logos e revisão de usabilidade

**Resumo:** o portfólio "Cada marca. Um universo." passa a apresentar as logos oficiais dos clientes em cards minimalistas, no lugar das capturas de tela; textos de leitura e botões ficam maiores e os CTAs de serviço ganham nomes acessíveis únicos.

**Portfólio**
- Logos oficiais baixadas dos sites dos clientes (Samsara Essence, Fênix Services, MDG Automação), convertidas para branco monocromático (WebP, 8–19KB) para legibilidade no fundo preto, sem alterar desenho nem proporções.
- Loja Fênix usa a logo da Fênix Services (subdomínio da marca; a mesma logo aparece no cabeçalho da loja).
- Sem logo disponível, fallback tipográfico identificado no código (data-logo="pendente"): Área Monitorada (o site usa a marca da Fênix, sem logo própria) e VDM3D (domínio vdm3d.com.br não resolve; link do projeto mantido).
- Cards com fundo quase preto, logo centralizada com respiro, hover/foco com leve zoom e brilho roxo; zoom e parallax das antigas capturas removidos. Links, filtros e estrutura preservados; capturas mantidas no projeto.

**Usabilidade (WCAG 2.2 AA como referência)**
- Textos de leitura de 12–14px para 15–18px (O estúdio, descrições de serviços, manifesto, jornada, contato); notas do formulário em 14px.
- Botões e links principais de 11px para 13px no desktop.
- CTAs "Vamos conversar" com nome acessível único ("Vamos conversar sobre Marketplaces" etc.), contendo o texto visível.

**Observações técnicas**
- 9/9 testes; sem rolagem lateral em 1440, 1280, 768, 390 e 360px; sem erros no console.

## 18/11/2026 — Etapa B: cards por hover e animação geométrica de conexões

**Resumo:** os cards de serviços passam a atualizar o card principal ao passar o mouse, com uma regra de estado única para mouse, toque, teclado e rolagem; a estrutura de pontos e linhas de "Ideias conectadas" vira uma animação geométrica em SVG que se organiza ao entrar na tela.

**Cards de serviços**
- Desktop (mouse): hover mostra o serviço no card principal (imagem 3D, título, numeração e destaque). Atraso de 70ms para entrar e 160ms para voltar, sem piscadas ao cruzar vários cards.
- Regra de estado: hover (prévia) > seleção fixa (clique, toque ou foco do teclado) > card na linha de leitura durante a rolagem. A seleção fixa vale até outra seleção ou até o card sair da tela.
- Celular: toque seleciona; pequenas rolagens não desfazem a escolha. Teclado: focar um card o seleciona.
- Borda discreta no hover dos cards inativos; troca do palco mais ágil (0,3–0,45s).

**"Ideias conectadas"**
- Novo módulo connect-graph.js (SVG + requestAnimationFrame, sem dependências): pontos partem de uma distribuição em espiral de ângulo áureo, viajam até uma rede simétrica com leve ajuste final, e as linhas se desenham do rótulo para as bordas; o rótulo termina com borda roxa acesa.
- Toca uma vez ao entrar na tela (~1,5s). Layout calculado pelo tamanho real: horizontal no desktop, vertical no celular (seção com 300px).
- Hover (mouse): pontos próximos se inclinam até 6px na direção do cursor. Movimento reduzido: estrutura final exibida direto.
- A rede estática anterior e sua animação de rolagem foram substituídas.

**Observações técnicas**
- 9/9 testes; interações dos cards testadas automaticamente em 1440 e 390px; sem rolagem lateral e sem erros no console.

## 18/11/2026 — Etapa A: hero simplificado, seção de vendas removida e "O que nos guia"

**Resumo:** primeira etapa do refinamento final de UX e comunicação. A abertura passa a dizer o que a GX faz em uma frase e oferece só duas ações; a seção "Seu produto está parado?" sai; o rótulo de "O que nos guia" ganha presença. Título, GX 3D e animações tipográficas preservados.

**Hero**
- Nova descrição: "Transformamos produtos e marcas em oportunidades de venda com marketplaces, lojas virtuais, marketing e produção digital." (16–18px, antes 14px).
- Dois CTAs: "Iniciar um projeto" (botão roxo, destaque, leva ao contato) e "Conhecer serviços" (link secundário, leva aos serviços; antes "Conheça nossos projetos").
- Removidos: as três etiquetas de serviços, o painel "CENA 3D / PERCURSO 000%" (colado ao botão), o rodapé da abertura ("Design com intenção…", "Role para explorar", "São Paulo · Brasil") e o letreiro gigante "O FUTURO SE CONSTRÓI AQUI". A frase fica registrada para reuso futuro em um contexto com mais espaço.
- Abertura mobile mais curta (mín. 760px ou a altura da tela) para não deixar vazio antes de "O estúdio".

**Seção "Seu produto está parado?" removida**
- Marcação, animação de rolagem (pin), cena 3D da caixa e entrada na trilha lateral removidas; a trilha foi renumerada (00–07). O hero passa direto para "O estúdio". Componentes compartilhados intactos.

**"O que nos guia"**
- Rótulo de 11px para 13px (celular) / até 17px (desktop), branco, com filete roxo e mais espaço até as palavras.
- Palavras ainda não ativas mais claras (#86818D, contraste ≥4,5:1) para continuarem legíveis durante o movimento; palavra ativa e passadas mantêm o destaque.

**Observações técnicas**
- Testes de renderização atualizados para a nova abertura (9/9 passando); sem rolagem lateral em 1280, 768, 390 e 360px; sem avisos ou erros no console ao rolar a página.
- A função de animação da seção de vendas permanece no bundle minificado, mas não é mais chamada.

## 17/11/2026 — UX Etapa 2: áreas de toque e navegação

**Resumo:** todos os links e botões passam a ter área de toque de pelo menos 44×44px, e o cabeçalho mobile mostra em qual seção o visitante está.

**Melhorias**
- Áreas de toque ampliadas para 44px: atalhos do hero (36–40px), "Role para explorar" (16px, com margem compensada para não mover o texto), link "MDG" (41px de largura), e-mail do contato (32–35px), links do rodapé (30px; o espaçamento entre eles foi absorvido, +2px por link) e navegação do desktop (41px).
- Cabeçalho mobile: rótulo discreto com ponto roxo e o nome da seção atual (O estúdio, Serviços, Projetos, Contato), com transição suave; some com o menu aberto, em telas abaixo de 360px e sem animação com movimento reduzido.

**Observações técnicas**
- O rótulo reaproveita o gatilho de rolagem que já marcava o link ativo com aria-current; é aria-hidden porque o link ativo já informa leitores de tela.
- O botão de seleção dos cards de serviço aparece com 22px nas medições, mas sua área clicável real é o card inteiro (343×200px).

## 17/11/2026 — UX Etapa 1: legibilidade

**Resumo:** primeira etapa do plano de experiência universal. Textos pequenos (rótulos, links, botões e legendas) agora têm tamanho mínimo legível, sem mudar cores, layout ou animações.

**Melhorias**
- Desktop/tablet: mínimo de 11px (antes 8–10px) para rótulos de seção, atalhos do hero, "Iniciar um projeto", "Vamos conversar", categorias dos serviços, legendas dos projetos, rótulos do formulário, rodapé e legenda e categoria do card principal dos serviços.
- Celular: mínimo de 12px para os mesmos textos (antes alguns tinham 7px, como os atalhos do hero).
- Textos decorativos (barras de navegador dos mockups, legendas de arte): mínimo de 10px.
- Etiquetas em caixa alta com espaçamento entre letras um pouco menor ao crescer.

**Observações técnicas**
- Contraste já atendia WCAG AA: todos os textos pequenos medidos tinham pelo menos 5,6:1.
- Sem rolagem lateral em 390 e 1440px; a página do celular ficou 128px mais alta (atalhos do hero em três linhas).

## 17/11/2026 — Serviços: direção de arte harmonizada com a homepage

**Resumo:** com as dez composições integradas, a seção de serviços parecia uma vitrine à parte (fundos roxos, dez ícones roxos preenchidos e brilhando, palco com grade, brilho e anel roxos fortes). O refinamento aproxima a seção da linguagem do restante do site: preto predominante, linhas finas e roxo só como acento. Estrutura, textos, imagens e interações preservados; apenas CSS.

**Card principal (palco)**
- Fundo preto com leve tom roxo no centro (antes um radial roxo forte); grade e brilho roxos mais discretos; anel de progresso sem brilho; cantos roxos mantidos.
- Nova linha fina separando a imagem do título, como nas outras seções.
- Imagem do palco um pouco menor (até 420px, antes 470px), mais alta e levemente mais escura, deixando espaço negativo para a tipografia.

**Cards secundários**
- Superfície preta (#0B0B0E) com borda fina neutra; roxo apenas no card selecionado (borda e uma linha roxa no topo), sem brilho roxo.
- Ícones com contorno roxo fino; o preenchimento roxo ficou só no serviço selecionado, sem brilho.
- Hover: borda clara e sombra preta, elevação de 3px (antes 4px com brilho roxo).
- Ilustração com 120px de altura (antes 132px), para o texto voltar a ser o centro do card. Nos cards não selecionados a imagem fica mais escura (só brilho, sem alterar as cores das marcas).

**Motion**
- Mais discreto e igual em todos os serviços: flutuação menor, inclinação menor (50% nos cards, 60% no palco) e avanço no hover de 14px nos cards e 16px no palco.

**Usabilidade**
- Serviço selecionado identificável pela borda roxa, pela linha no topo e pelo ícone preenchido; títulos e descrições com o mesmo contraste.

## 17/11/2026 — Design Digital: nova composição visual (10 de 10 serviços)

**Resumo:** o serviço Design Digital (08 / Design & experiência) passou a usar a composição fornecida (notebook com interface de design e "Aa", paletas de cores, mesa digitalizadora com caneta, ferramenta vetorial, ícone de imagem, lâmpada, segundo "Aa" e caneca GX Smart), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição, numeração e CTA preservados. Com isso, os dez serviços usam as novas composições.

**Melhorias**
- Imagem otimizada: 1254×1254 (134 KB) → 640×640 WebP (47 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×416px, centralizada acima de "Design Digital"; a mesa digitalizadora fica inteira e só o reflexo do piso se dissolve.
- Card pequeno: imagem ~30% maior, centrada no notebook, na tipografia e nas paletas.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, sem sobrepor o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Desempenho**
- Como nenhum serviço usa mais a cena WebGL do palco, o módulo `services3d` deixou de ser carregado (flag `SERVICES_WEBGL = false` em `src/motion/index.js`). Isso elimina o segundo contexto WebGL e o laço de animação dessa cena. As cenas 3D do hero, do manifesto e do contato continuam iguais.
- As regras de CSS compartilhadas passaram a usar `.sc-card:has(.market-scene)` no lugar da lista dos dez serviços, com o mesmo resultado.

## 17/11/2026 — Landing Pages: nova composição visual

**Resumo:** o serviço Landing Pages (10 / Páginas de conversão) passou a usar a composição fornecida (página de conversão "Uma página. Um objetivo." com botão e cursor, foguete, alvo e seta, gráfico de crescimento, ícone de público e pedestal), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição e CTA preservados.

**Melhorias**
- Imagem otimizada: 1254×1254 (144 KB) → 640×640 WebP (50 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×416px, centralizada acima de "Landing Pages"; o pedestal fica e só o reflexo do piso se dissolve. Cena WebGL antiga oculta e não desenhada com o serviço ativo.
- Card pequeno: imagem ~30% maior, centrada na página de conversão e no foguete, com máscara mais fechada e fade no topo para integrar ao card.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, sem sobrepor o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- A cena WebGL do palco agora só é desenhada para Design Digital (08), o único serviço que ainda usa o visual 3D antigo.

## 17/11/2026 — Gestão de Tráfego (Tráfego Pago): nova composição visual

**Resumo:** o serviço Gestão de Tráfego (09 / Mídia & performance), solicitado como "Tráfego Pago", passou a usar a composição fornecida (painel de anúncio "Seu produto" com fone, gráficos de crescimento, alvo e seta, megafone e ícones de público, desempenho e meta sobre o pedestal), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição, numeração e CTA preservados.

**Melhorias**
- Imagem otimizada: 1254×1254 (152 KB) → 640×640 WebP (52 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×416px, centralizada acima de "Gestão de Tráfego"; o pedestal com os três ícones fica e só o reflexo do piso se dissolve. Cena WebGL antiga oculta e não desenhada com o serviço ativo.
- Card pequeno: imagem ~30% maior, centrada no painel do anúncio e no gráfico, com máscara mais fechada e fade no topo para integrar ao card.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, sem sobrepor o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- A cena WebGL agora só é desenhada para Design Digital (08) e Landing Pages (10); conferido que Design Digital continua renderizando.

## 17/11/2026 — Produção Audiovisual: nova composição visual

**Resumo:** o serviço Produção Audiovisual (07 / Vídeo & conteúdo) passou a usar a composição fornecida (câmera GX Smart com lente em destaque, notebook com software de edição, claquete, película, onda de áudio, fones e pedestal), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição e CTA preservados.

**Melhorias**
- Imagem otimizada: 1254×1254 (145 KB) → 640×640 WebP (50 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×416px, centralizada acima de "Produção Audiovisual", com a câmera como protagonista; o pedestal fica e só o reflexo do piso se dissolve. Cena WebGL antiga oculta e não desenhada com o serviço ativo.
- Card pequeno: imagem ~35% maior, centrada na câmera e na lente, com notebook, claquete, fones e ícones ainda visíveis. Como o fundo desta imagem é um pouco mais claro, a máscara é mais fechada nas laterais e há fade no topo, para não aparecer um retângulo.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, sem sobrepor o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- Os serviços 01 a 07 usam composições em HTML; a cena WebGL só é desenhada para os serviços 08 a 10.

## 17/11/2026 — Social Media: nova composição visual

**Resumo:** o serviço Social Media (06 / Conteúdo & conexão) passou a usar a composição fornecida (smartphone com publicação GX Smart, Instagram, Facebook, TikTok, YouTube, curtidas, seguidores, gráfico, megafone, alvo e pedestal), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição e CTA preservados.

**Melhorias**
- Imagem otimizada: 1254×1254 (166 KB) → 640×640 WebP (56 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×416px, centralizada acima de "Social Media"; o pedestal fica visível e só o reflexo do piso se dissolve. Logos das redes com as cores originais. Cena WebGL antiga oculta e não desenhada com o serviço ativo.
- Card pequeno: imagem ~25% maior, centrada no smartphone e nos ícones das redes.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, sem sobrepor o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- Os serviços 01 a 06 usam composições em HTML; a cena WebGL só é desenhada para os serviços 07 a 10.

## 17/11/2026 — Desenvolvimento de Sites: nova composição visual

**Resumo:** o serviço Desenvolvimento de Sites (05 / Presença digital) passou a usar a composição fornecida (notebook com o site GX Smart, ícones de código, imagem, "Aa", paleta, WordPress e globo), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição e CTA preservados.

**Melhorias**
- Imagem otimizada: 1254×1254 (165 KB) → 640×640 WebP (52 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×407px, centralizada acima de "Desenvolvimento de Sites"; a base se dissolve logo abaixo dos ícones WordPress e globo. Cena WebGL antiga oculta e não desenhada com o serviço ativo.
- Card pequeno: imagem ~25% maior, centrada no notebook.
- Tablet: 150px centralizado no palco. Celular: 100px à direita, menor que nos outros serviços para deixar folga para o título longo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- Os serviços 01 a 05 usam composições em HTML; a cena WebGL só é desenhada para os serviços 06 a 10.

## 17/11/2026 — E-commerce: nova composição visual

**Resumo:** o serviço E-commerce (02 / Loja virtual) passou a usar a composição fornecida (notebook com a loja, fone, carrinho com sacola e caixa, ícones de sacola e %, selo "Compra confirmada" e escudo), no card pequeno e no card grande. Mesmo componente dos serviços anteriores; nome, descrição e CTA preservados.

**Melhorias**
- Imagem otimizada: 1254×1254 (158 KB) → 640×640 WebP (52 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×402px, centralizada acima de "E-commerce"; a base se dissolve abaixo do selo e do escudo. A cena WebGL antiga (incluindo o carrinho ajustado na Fase 3) fica oculta e não é desenhada com o serviço ativo.
- Card pequeno: imagem ~25% maior, centrada no notebook e no carrinho.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, com folga para o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- Com isso, os serviços 01 a 04 usam composições em HTML; a cena WebGL só é desenhada para os serviços 05 a 10.

## 17/11/2026 — Marketing Digital: nova composição visual

**Resumo:** o serviço Marketing Digital (04 / Estratégia & campanhas) passou a usar a composição fornecida (notebook com gráficos, alvo e seta, megafone, cards flutuantes de métricas, anúncio e calendário), no card pequeno e no card grande. Mesmo componente de Marketplaces e Lives; nome, descrição e CTA preservados. Gestão de Tráfego (09) não foi alterado.

**Melhorias**
- Imagem otimizada: 1254×1254 (136 KB) → 640×640 WebP (44 KB), carregada sob demanda.
- Card grande (desktop): composição com ~447×393px, centralizada acima de "Marketing Digital"; o reflexo do piso se dissolve abaixo do notebook. Cena WebGL antiga oculta e não desenhada com o serviço ativo.
- Card pequeno: imagem ~25% maior, centrada no notebook e nos gráficos.
- Tablet: 150px centralizado no palco. Celular: 112px à direita, com folga para o título e o subtítulo.
- Movimento: flutuação, inclinação, avanço no hover e transição ao selecionar, reaproveitados; parado com movimento reduzido.

## 17/11/2026 — Lives de Vendas: nova composição visual

**Resumo:** o serviço Lives de Vendas passou a usar a composição fornecida (celular com live, apresentadora, produto, ring light, sacola GX Smart, selo LIVE e carrinho), no card pequeno e no card grande. Mesmo componente e animações de Marketplaces; nenhuma imagem ou modelo novo gerado.

**Melhorias**
- Imagem otimizada: 1218×1291 (158 KB) → 640×678 WebP (55 KB), carregada sob demanda.
- Card grande (desktop): composição em destaque (~447×439px), centralizada acima de "Lives de Vendas"; o pedestal se dissolve no fundo, sem corte reto. Quando Lives está ativo, a cena WebGL antiga fica oculta e não é desenhada.
- Card pequeno: imagem cerca de 30% maior e centrada no celular, para a apresentadora ficar reconhecível; o pedestal fica de fora.
- Tablet e celular: mesmo posicionamento já usado em Marketplaces (150px centralizado no tablet; 128px à direita no celular, sem sobrepor o título).
- Movimento: flutuação, inclinação com o mouse, avanço no hover e transição ao selecionar o serviço, reaproveitados; parado com movimento reduzido.

**Observações técnicas**
- O componente virou compartilhado: `cardVisual()` usa uma tabela `SCENES` (Marketplaces e Lives) e o CSS usa variáveis por cena (`--scene-mask`, `--scene-fade`, `--crop-px`, `--frame-ratio`, `--art-h`, `--art-shift`). Marketplaces continua com os mesmos valores.
- As classes CSS mantêm o prefixo `market-` da primeira implementação.

## 17/11/2026 — Card Marketplace: composição também no card grande

**Resumo:** o card grande à esquerda (palco dos serviços) passou a mostrar a mesma composição de marketplaces do card pequeno, no lugar dos três ícones 3D antigos. Asset reutilizado; nenhuma imagem ou modelo novo.

**Melhorias**
- Desktop: com Marketplaces ativo, a cena WebGL dos três ícones fica oculta (e deixa de ser desenhada) e a composição aparece em destaque, com cerca de 447×416px num palco de 534×780px. Fica centralizada acima do título "Marketplaces" e do subtítulo, sem encostar no texto. Ao trocar de serviço, as duas camadas fazem um cross-fade e as outras cenas 3D voltam normalmente.
- Movimento: as mesmas animações do card pequeno, um pouco mais perceptíveis no palco (flutuação 2×, inclinação 100% em vez de 70%, avanço de 30px no hover). A inclinação reaproveita o código de ponteiro que já existia para os cards, agora aplicado também ao palco.
- Tablet (até 899px): composição com 150px de altura no palco fixo, centralizada.
- Celular (até 599px): composição com 128px no canto superior direito do palco, acima do título e do subtítulo, sem sobreposição e sem rolagem lateral.
- Card pequeno: sem mudança de tamanho; as animações passaram a usar variáveis (`--float-amp`, `--tilt-k`, `--hover-z`) compartilhadas com o palco.

**Observações técnicas**
- O palco usava a versão HTML dos três ícones só como reserva para celular e movimento reduzido; agora essa versão também é a composição, então celular e movimento reduzido mostram a imagem nova, parada no modo reduzido.

## 17/11/2026 — Card Marketplace: visual 3D animado

**Resumo:** o card "Marketplaces" da lista de serviços passou a usar a composição de referência (Mercado Livre, Shopee, TikTok Shop, celular, caixa, pino e órbitas roxas), com movimento 2.5D. Os outros cards e o palco 3D grande não mudaram.

**Melhorias**
- Imagem de referência otimizada: 1220×1289 (140 KB) → 640×676 WebP (50 KB), carregada sob demanda.
- Integração com o fundo: máscara radial nas bordas e `mix-blend-mode: lighten`, que dissolve o fundo escuro da imagem sem alterar as cores dos logos. Logos sempre com as cores originais, mesmo com o card inativo.
- Movimento: flutuação vertical suave (6,5 s, ±3 px) com sombra que acompanha; inclinação pelo ponteiro reaproveitando as variáveis `--tilt-x`/`--tilt-y` que os cards já recebem; no hover ou foco a composição avança levemente (`translateZ`) e volta ao estado inicial ao sair. Tudo em CSS, sem novo laço JavaScript.
- Mesma altura de ilustração dos outros cards; a imagem ocupa o quadro + 18 px, e só o reflexo do piso fica de fora.

**Limitações**
- A imagem é uma camada única: o conjunto inclina e flutua junto, mas os objetos não se movem de forma independente. Isso exigiria cada objeto em arquivo separado (logos, celular, caixa, pino).
- Celular e tablet (até 899px) não mostram ilustrações nos cards de serviço, então a composição aparece a partir de 900px. A versão estática do palco no celular continua com os três logos.
- Com movimento reduzido: sem flutuação, sem inclinação e sem transição.

## 17/11/2026 — Fase 5: acabamento final

**Resumo:** auditoria de acessibilidade, verificação de rolagem lateral em 4 tamanhos de tela e correção de três problemas de layout no tablet.

**Correções (tablet, 600–899px)**
- "Cada marca. Um universo." ficava preso à direita, com a coluna esquerda vazia; agora fica alinhado à esquerda, como no celular.
- A legenda "DO CONCEITO À CONSTRUÇÃO" do cubo da seção de processo saía cortada pela borda direita; agora fica oculta, como já acontecia no celular.
- A descrição dos cards de serviço ocupava só metade dos cards largos; agora usa a largura disponível (até 62 caracteres por linha).

**Auditoria (sem problemas encontrados)**
- Navegação por Tab passa pelos 66 elementos clicáveis em ordem lógica e todos mostram contorno de foco de 2px.
- Todas as imagens têm texto alternativo, todos os campos do formulário têm rótulo, não há IDs duplicados e o idioma da página é `pt-BR`.
- Contraste: só o "EXPERIÊNCIAS." vazado do título principal ficou abaixo do mínimo, e isso é intencional (texto só com contorno).
- Sem rolagem lateral em 1440, 1024, 768, 390 e 360px de largura.

**Observações técnicas**
- O texto escuro atrás da loja 3D (anotado na Fase 3) era um quadro capturado no meio da transição entre duas cenas de serviço. Com a cena parada ele não aparece.
- A seção branca "A conexão faz a diferença" usa fundo claro (#f6f5f8), fora da paleta oficial. Não foi alterada; depende de aprovação.

## 17/11/2026 — Fase 4: serviços e área comercial

**Resumo:** cards de serviço mais legíveis e com mais profundidade, efeito de hover consertado, mesmo destaque para quem navega pelo teclado e botão de conversão "QUERO VENDER MAIS" com mais presença. Conteúdo, links e logos dos marketplaces preservados.

**Melhorias**
- Cards de serviço: descrição de 13px para 14px, fundo com gradiente roxo bem sutil e ilustrações dos cards inativos menos apagadas (opacidade de 0,55 para 0,7).
- Teclado: quando um card recebe foco, ele sobe, a borda fica roxa e a ilustração aparece por inteiro, como no hover.
- "Seu produto está parado?": botão maior (texto de 12px para 13px, mais espaço interno), brilho roxo suave em volta e seta que se move no hover. Canais (Marketplaces, Lojas virtuais...) de 10px para 11px.

**Correções**
- O leve levantar dos cards no hover não funcionava: a animação de entrada deixava `translate: none` inline em cada card. Agora funciona e é desligado no modo de movimento reduzido.

**Observações técnicas**
- Tudo em `src/layout-refined.css` (cópia em `dist/assets/`); nenhum JavaScript alterado.
- O texto um pouco maior deixou a página 37px mais alta no desktop e 82px no celular.

## 17/11/2026 — Fase 3: refinamento 3D

**Resumo:** a cena 3D faz menos trabalho a cada quadro, reduz a resolução sozinha em computadores lentos e o carrinho do e-commerce não cobre mais o texto da loja. Nenhum modelo 3D foi criado ou trocado.

**Melhorias**
- Resolução adaptável nas duas cenas 3D (principal e serviços): se a animação ficar abaixo de cerca de 40 quadros por segundo, a resolução cai em passos de 0,25 até o mínimo de 1×. Com a animação a 60 quadros, nada muda.
- Cena principal e cena de serviços: a imagem estática de reserva é escondida uma única vez quando o 3D aparece, em vez de ser alterada a cada quadro.
- E-commerce: o carrinho ficou 10% menor e um pouco mais baixo, e "Compra segura · Entrega rápida" ficou legível.

**Observações técnicas**
- Teste com processador 8× mais lento e tela 2×: a resolução caiu de 1,75 para 1,50 e depois 1,25. Sem lentidão, ficou em 1,75 e a 60 quadros por segundo.
- Celular e modo de movimento reduzido continuam usando as imagens estáticas, sem WebGL.
- Ainda aparece um texto escuro e fraco atrás da loja 3D no card de e-commerce. A imagem de reserva está escondida, então ele vem da própria cena; fica para investigar depois.

## 17/11/2026 — Fase 2: motion design

**Resumo:** menos rolagem presa nas duas seções fixas da home e título de vendas visível desde a entrada da seção. A sequência das animações, o 3D e o visual continuam iguais.

**Melhorias**
- "Seu produto está parado?": "VENDAS ONLINE" e a primeira linha do título aparecem enquanto a seção entra na tela. Antes a área de texto ficava vazia até a seção travar no topo.
- "Seu produto está parado?": o trecho fixo caiu de 110% para 70% da altura da tela, e a sequência do produto girando foi reorganizada para caber nesse espaço.
- Manifesto "Ideias em movimento → Ideias que transformam": o trecho fixo caiu de 140% para 100% da altura da tela.
- No desktop (1440×900), a página ficou 720px mais curta (de 14.357 para 13.637px).

**Observações técnicas**
- Celular e modo de movimento reduzido não usam esses trechos fixos e não mudaram.
- A suspeita de "I" e "D" colados em "IDEIAS" (anotada na Fase 1) era efeito de captura em baixa resolução; em 2× as letras estão separadas. Nada foi alterado ali.

## 17/11/2026 — Fase 1: layout e tipografia

**Resumo:** correção de títulos cortados e redução de espaços vazios entre seções, sem mudar o design, as cores, o conteúdo ou os elementos 3D.

**Melhorias**
- Menos espaço vazio entre "O estúdio" e "O que nos guia" (cerca de 60px a menos no desktop; a faixa "Tecnologia. Criatividade. Resultados." ficou 100px mais curta no celular).
- Menos espaço no fim da seção "A conexão faz a diferença".

**Correções**
- Acentos de letras maiúsculas (Í, Ã, Õ, Ê) não são mais cortados pelas máscaras de revelação dos títulos (ex.: "CONSTRUÍ-LO.").
- "O FUTURO." em "Conexões que movem o futuro" agora aparece inteiro quando a frase chega ao meio da tela; antes só terminava de aparecer perto do topo.

**Observações técnicas**
- Os arquivos da raiz (package.json, index.html, vite.config) não estão no projeto, então não é possível gerar a build. A pasta `dist/` continua sendo a versão publicada: as mudanças foram aplicadas em `src/` e espelhadas em `dist/`, como nas fases anteriores.
- Novo arquivo `src/layout-refined.css` (cópia em `dist/assets/`), carregado depois dos outros estilos.
