# GX Smart 3.0 — Estado de execução

## Estado conhecido
A sessão anterior do Codex foi interrompida por limite de uso. A captura mostra que o agente informou ter localizado o Hero orbital, a seção roxa, o cubo geométrico, a linha do tempo e o conteúdo “Você é o centro”. A interface indicou **2 arquivos editados, +44/-0 linhas**. Isso **não comprova** que as seções foram restauradas ou que o site está pronto.

## Verificação pendente (R00)
- [ ] Verificar `git status --short`.
- [ ] Verificar `git diff --stat` e `git diff --name-only`.
- [ ] Identificar exatamente os arquivos modificados e o conteúdo das alterações.
- [ ] Localizar caminhos reais de componentes e assets no código/histórico.
- [ ] Registrar quais partes estão implementadas, incompletas ou ausentes.

## Caminhos de componentes confirmados
Ainda não verificados. Não inventar caminhos.

## Tarefa atual
**R00 — Recuperar estado**, antes de qualquer implementação.

## Histórico de conclusão
Nenhuma tarefa deste backlog confirmada como concluída.

## Instruções de atualização
Após cada tarefa, acrescentar somente: ID, status, arquivos modificados, teste realizado e pendência relevante. Não duplicar relatórios extensos nem registrar segredos, tokens ou dados `.env`.

## CSS-01 — Referência cinematográfica (21/11/2026)
- Status: verificação concluída; correção de código não aplicável neste repositório (`G:\Meu Drive\site-reformulando-gx\GX Smart`). Não há referência a `cinematic.css` na Home `dist/index.html`. O defeito observado anteriormente pertence ao workspace `C:\Users\admin\Documents\ChatGPT\site-gx`.
- Estilos originais: `src/style.css`, `src/premium.css` e `src/motion.css`, importados por `src/main.js`; na Home distribuída, estão no bundle `dist/assets/index-BbNzMREQ.css`.
- Arquivo modificado: somente `docs/STATE.md`, acrescentando este registro; código, componentes, animações e páginas preservados.
- Teste: seis folhas CSS vinculadas à Home retornaram HTTP 200 e `text/css` em servidor local temporário, encerrado após a verificação. Confirmados os seletores `.hero`, `.manifesto` e `.process-line` no bundle. Sem build, instalação, push ou deploy.
- Limite: não foi realizada inspeção visual no navegador nem validação da hospedagem. R00 e demais tarefas não foram auditadas nesta tarefa restrita.

## S01 — Apresentação dos serviços (21/11/2026)
- Status: ajuste de apresentação concluído. Dez cards 3D e dois complementares preservados; títulos maiores, descrições curtas, contraste, foco e links mais evidentes. Sem novos assets, páginas, interações ou alterações em outras seções.
- Arquivos: `src/data.js`, `src/render.js`, `src/layout-refined.css`; sincronização pontual em `dist/index.html`, `dist/assets/index-CBogC_Xj.js` e `dist/assets/layout-refined.css`; este registro. O bundle tinha descrições diferentes da fonte: somente os textos de serviços foram sincronizados, sem rebuild.
- Testes: 9/9 testes existentes aprovados; 12 serviços presentes; 10 links individuais HTTP 200; CSS fonte/dist idêntico; outras seções do HTML distribuído byte a byte iguais ao HEAD. Revisão visual em 1440px e 390px sem overflow horizontal; navegação para Marketplace confirmada.
- Pendência anterior preservada: Catálogos no WhatsApp e Google Meu Negócio não possuem páginas individuais neste checkout; seus cards mantêm contato com serviço preenchido, agora com CTA explícito. Sem push/deploy. A seleção/hover 3D original não foi modificada; este ajuste não conclui uma eventual ampliação dessa interação aos dois complementares.

## RD1 — Redesign editorial: Sobre + Soluções (14/12/2026)

- Status: implementado localmente, aguardando aprovação (sem commit/push). Hero e manifesto ("Ideias que transformam") intactos; S01 usado como base.

- Arquivos: `src/home/secoes.js` (HTML das seções), `src/home/hx.js` + `dist/assets/home/hx.js` (motion), `scripts/aplicar-home.mjs` (aplica ao bundle, `dist/index.html`, `src/render.js`), `src/layout-refined.css` + dist, `src/render.test.js`, `assets/projetos/{mdg,samsara}.webp`.

- Teste: 9/9; sem overflow em 1440/1024/768/390/360; 18 serviços; sem erros no console.

- Pendente: Etapas 2 (Portfólio + Diferenciais) e 3 (Metodologia + Contato + Rodapé); textos de Política/Termos.
- RD1b (14/12): Soluções refeita (feedback do cliente): filtros com ícone + 18 cards com ícone próprio, clicáveis. Arquivos: `src/home/secoes.js`, `src/home/hx.js`, CSS, testes. 9/9; sem overflow 360–1440; alvos ≥56px. Sem commit.
- RD1c (14/12): Soluções v3 — índice compacto (3 colunas ícone+nome) + painel de destaque com 3D/descrição/ação; sanfona no celular (uma área por vez). Desktop: índice 466px. 9/9; sem overflow. Sem commit.
- RD1d (14/12): Soluções v4 "palco orbital" — 3 frentes como abas editoriais + palco escuro com 3D e serviços orbitando, barra de destaque com ação; celular: abas roláveis + serviços em pílulas. Teclado (setas/Home/End), toque 2 etapas, reduced-motion. 9/9; sem overflow 360–1440. Sem commit.
- RD2 (14/12): Etapa 2 — Portfólio "vitrine assimétrica" (6 projetos reais, capturas em WebP em assets/projetos/site-*.webp, página rola no hover, filtro próprio, cartões virtuais) + Diferenciais "você é o centro" (4 itens, órbita com nó ativo). Animações GSAP do portfólio antigo neutralizadas no bundle via aplicar-home.mjs; import duplicado de hx.js corrigido. 10/10; sem overflow. Sem commit.
- RD2b (14/12): Soluções — usabilidade: orientações "Selecione uma categoria…" e "Selecione um serviço…", setas nas categorias e nos serviços, seleção por clique/toque/Enter (sem hover), aria-current, celular com categorias empilhadas. Sem sobreposição 1024–1920. 10/10. Sem commit.
- RD2c (14/12): Soluções v5 "módulos por frente" — órbita, abas e painel removidos (HTML/JS/CSS). Cada frente: bloco escuro com 3D + 18 cartões sempre visíveis (ícone, título, descrição, ação escrita, 1 clique) + cartões de orientação. 10/10; sem overflow 360–1920. Sem commit.
- RD2d (14/12): Portfólio só com logos — parede de logos 3×2 (2 col. no celular), legenda nome/tipo, link para o site; capturas, filtro e rolagem removidos. Área Monitorada e VDM3D com nome (logos pendentes). 10/10. Sem commit.
- RD2e (14/12): Portfólio — novo logo MDG (fundo transparente, clients/mdg-oficial-clara.webp); Área Monitorada e VDM3D removidas da home (e do cartão virtual VDM3D); grade 4 colunas (2×2 no celular). 10/10. Sem commit.
- RD2f (14/12): Portfólio — Loja Fênix removida; 3 marcas (Samsara, Fênix Services, MDG) em uma linha; no celular, lista horizontal logo + nome. 10/10. Sem commit.
- RD2g (14/12): Portfólio — bloco "Cartões virtuais" removido. 10/10. Sem commit.
- Etapa 3 (14/12): Metodologia (trilha de 6 etapas que se acende com a rolagem), Contato (canais WhatsApp/E-mail/Estúdio + formulário em cartão branco, mesmo id/nomes do bundle) e Rodapé (navegação, serviços, contatos, endereço). Marcadores gx:metodologia/contato/rodape no aplicar-home; GSAP antigo de process/contact/footer e cena 3D do CTA neutralizados. Opção padrão do select: "Quero uma orientação". 11/11 testes, sem overflow 360–1920, formulário validado (erro + abertura do WhatsApp). Sem commit.
- RD3 (14/12): Soluções v6 "Painel de capacidades" — 3 frentes lado a lado numa superfície única (3D compacto 100px, título, lema), 18 serviços como linhas diretas (seta = página; balão = orçamento com data-service), legenda no cabeçalho, faixa escura "Não sabe por onde começar?" + Pedir orçamento. Traço roxo segue hover/foco. ~860px em 1440×900 (antes 2630); celular: grade 2×N de blocos. CSS v5 e Etapa 1 de Soluções removidos. Rodapé: <nav> → div role=navigation (evita trocar rótulo do header). 11/11. Sem commit.
- RD4 (14/12): Soluções v7 "Vitrine de serviços" — 1 card por serviço (18), card inteiro clicável; 10 com 3D próprio (compositions existentes), 8 sem página/3D com composição gráfica do ícone (placa de vidro, sem gerar imagens). Filtros Destaques (10, padrão)/Desenvolvimento/Marketing/Design + "Ver todos os 18 serviços" (sem JS: todos visíveis, filtros ocultos). 5/4/3/2 colunas; brilho + leve inclinação seguindo o ponteiro. ~860px em 1440×900. CSS/JS da v6 removidos. 11/11. Sem commit.
- RD4b (14/12): Vitrine "Ultra Clean" — sem imagens/etiquetas/botões pretos; card branco com borda fina, ícone de traço fino + ponto roxo, seta discreta (roxa no hover), título médio, descrição ≤2 linhas (18 textos encurtados). Filtros em texto com traço roxo fino; "Ver todos" como link. Tilt/brilho removidos do hx.js. ~730px em 1440×900. 11/11. Sem commit.
- RD4c (14/12): Vitrine mais leve — Destaques = 5 (Sites, E-commerce, Tráfego, Social, Landing), cards unidos numa única grade com linhas finas (sem caixas soltas). Seção ~510px em 1440. 11/11. Sem commit.
- RD4d (14/12): Vitrine — de volta a cards individuais (borda fina, sem sombra), 18 ícones autorais 32×32 (estrutura preta + um elemento roxo, GLYPH em secoes.js) no lugar do ponto roxo; 5 destaques mantidos. ~525px em 1440. 11/11. Sem commit.
- RD5 (14/12): Serviços v8 no modelo enviado pela cliente — 4×2 destaques (Sites, E-commerce, Gestão de tráfego, Landing, Social, Marketplaces, Identidade visual, Audiovisual) com imagens recortadas do próprio modelo (assets/servicos-cards/*.webp, ~360px), título, descrição do modelo e seta roxa; filtros com sublinhado roxo e "Ver todos os serviços". 10 serviços sem imagem usam ícone autoral em área clara (pendente: imagens no mesmo estilo). Celular: cards horizontais. 11/11. Sem commit.
- RD5b (14/12): Card Marketplaces com a imagem enviada pela cliente (servicos-cards/marketplaces-v2.webp, 760px, 29KB). Sem commit.
- RD5c (14/12): Card Identidade visual com a imagem enviada pela cliente (servicos-cards/marca-v2.webp, 760px). Sem commit.
- RD5d (15/12): Card Gestão de tráfego com a imagem enviada pela cliente (servicos-cards/trafego-v5.webp; v2–v4 substituídas). Sem commit.
- RD5e (15/12): Card Social media com a imagem enviada pela cliente (servicos-cards/social-v2.webp). Sem commit.
- RD5f (15/12): Card Marketplaces com nova imagem da cliente (servicos-cards/marketplaces-v3.webp; v2 substituída). Sem commit.
- RD5g (15/12): Card E-commerce com a imagem enviada pela cliente (servicos-cards/loja-v2.webp). Sem commit.
- RD5h (15/12): Card Landing pages com a imagem enviada pela cliente (servicos-cards/landing-v2.webp). Sem commit.
- RD5i (15/12): Card Identidade visual com nova imagem da cliente (servicos-cards/marca-v3.webp; v2 substituída). Sem commit.
- RD6 (15/12): Hero, a pedido da cliente: título "TECNOLOGIA / PARA O SEU / NEGÓCIO / CRESCER." e subtítulo "Criamos sites, lojas virtuais e estratégias digitais para sua empresa vender mais." (render.js, dist/index.html, bundle). Sem commit.
- RD6b (15/12): Hero — botões abaixo do subtítulo (lado a lado no desktop, empilhados no celular); CSS em layout-refined.css. Sem commit.
- RD6c (15/12): Hero — título trocado para "CRIAMOS SOLUÇÕES. / DESENVOLVEMOS / TECNOLOGIA. / IMPULSIONAMOS NEGÓCIOS." (vazado na última); fonte limitada a clamp(44px,4.3vw,84px) a partir de 900px para não invadir a arte do GX. Sem commit.
- RD6d (15/12): Hero — título final "TECNOLOGIA INTELIGENTE. / ESTRATÉGIA DIGITAL. / RESULTADOS REAIS." (3 linhas, vazado na última); fonte ≥900px clamp(46px,4.7vw,92px). Sem commit.
- RD6e (15/12): Hero — removida a linha "GX SMART — TECNOLOGIA EM MOVIMENTO" (render.js, dist/index.html, bundle) e a animação GSAP dela no bundle. Sem commit.
- RD5j (15/12): Card Sistemas e aplicações com a imagem enviada pela cliente (servicos-cards/sistemas.webp). Sem commit.
- RD5k (15/12): Card Cartões virtuais com a imagem enviada pela cliente (servicos-cards/cartao.webp). Sem commit.
- RD5l (15/12): Card Catálogos no WhatsApp com a imagem enviada pela cliente (servicos-cards/catalogo.webp). Sem commit.
- RD5m (15/12): Card Marketing digital com a imagem enviada pela cliente (servicos-cards/marketing.webp). Sem commit.
- RD5n (15/12): Card Google Ads com a imagem enviada pela cliente (servicos-cards/ads.webp). Sem commit.
- RD5o (15/12): Card SEO com a imagem enviada pela cliente (servicos-cards/seo.webp). Sem commit.
- RD5p (15/12): Card Google Meu Negócio com a imagem enviada pela cliente (servicos-cards/gmn.webp). Sem commit.
- RD5q (15/12): Card Design digital com a imagem enviada pela cliente (servicos-cards/design.webp). Sem commit.
- RD5r (15/12): Card Lives de vendas com a imagem enviada pela cliente (servicos-cards/live.webp). Sem commit.
- RD5s (15/12): Card UI/UX design com a imagem enviada pela cliente (servicos-cards/uiux.webp). Agora os 18 serviços têm imagem. Sem commit.
- RD5t (15/12): Card Gestão de tráfego com nova imagem Google + Meta (servicos-cards/trafego-v6.webp; v5 substituída). Sem commit.
- RD7 (15/12): Nova ordem da home — Hero > Serviços > Manifesto > Portfólio > Sobre (compacto, sem a mídia de projetos) > Diferenciais > Metodologia > Contato. Removida a faixa "TECNOLOGIA. CRIATIVIDADE. RESULTADOS." (repetia o Hero). Menu: Serviços, Projetos, O estúdio; trilho lateral renumerado. Serviços sobem sobre o Hero com cantos arredondados (margin-top -28px). Passo 4 em scripts/aplicar-home.mjs; teste de ordem em render.test.js (12/12). Sem commit.
- RD8 (15/12): "Sobre" saiu da home e virou /sobre/ (scripts/gerar-sobre.mjs + src/sobre/sobre.css → dist/sobre/, dist/assets/sobre/): hero, Quem somos, Propósito, Missão/Visão/Valores (textos propostos — revisar com a cliente), Diferenciais e Metodologia (mesmas seções da home) e CTA. Menu: Serviços, Projetos, Sobre (/sobre/); trilho sem "Estúdio"; rodapé "Sobre a GX" → /sobre/. Páginas de serviço regeneradas (gerar-servicos) para herdar o menu e o rodapé atuais. Pendente conhecido: links do rodapé /#servicos-dev|perf|design não têm alvo (anterior a esta etapa). Sem commit.
- RD8b (16/12): /sobre/ humanizado a pedido da cliente — novo título ("Tecnologia feita de perto…"), "Pessoas por trás de cada tela", bloco "Como atendemos" (A gente liga, Vamos até você, Entendemos a essência, Ficamos por perto), propósito/missão/visão/valores reescritos com foco em proximidade e visitas presenciais. Sem commit.
- RD8c (16/12): /sobre/ com tom mais profissional (sem "a gente"; cards "Conversa inicial", "Visita presencial", "Imersão na essência", "Acompanhamento próximo"; valores e missão/visão revisados) e título do hero em caixa alta: "TECNOLOGIA FEITA DE PERTO PARA O SEU NEGÓCIO." Sem commit.
- RD9 (16/12): faixa "Ideias conectadas" (bridgeSection em secoes.js) saiu do fim de Serviços e foi para entre Projetos e Diferenciais (aplicar-home: diferenciais = bridge + difference). Bege removido do site: --hx-paper #f6f4f0 → #f3f1f8 (lilás frio), campo do formulário idem; /sobre/ e páginas de serviço regeneradas. Fundo do logo Samsara (marca) mantido. Sem commit.
- RD10 (16/12): número (11) 98866-3489 removido do site (rodapé em secoes.js → home, /sobre/ e páginas de serviço); teste novo garante a ausência. Backups .before-* rastreados ainda contêm o número (não apagados). Sem commit.
- RD11 (16/12): 2 cards novos em Desenvolvimento — "Criação de chatbot" e "WhatsApp integrado ao seu sistema" (API do WhatsApp em linguagem simples); ícones autorais (sem foto ainda), opções no formulário. Total 20 serviços. Sem commit.
- RD11b (16/12): imagens dos cards novos — chatbot.webp e whatsapi.webp (760px). Todos os 20 serviços com foto. Sem commit.
- RD12 (16/12): hero das 10 páginas de serviço usa a foto do card da home (FOTO_CARD em gerar-servicos.mjs) em moldura com brilho roxo, selos ao redor e órbitas; og:image/preload apontam para a foto. Arte 3D antiga (assets/*/…-composition.webp) não é mais usada no hero. site.webp tem só 362px (fica levemente suave). Sem commit.
- RD12b (16/12): hero de /servicos/desenvolvimento-de-sites/ usa site-hero.webp (1280px, enviada pela cliente); o card da home segue com site.webp. Sem commit.
- RD12c (16/12): hero de /servicos/e-commerce/ usa loja-hero.webp (1280px, enviada pela cliente); card da home segue com loja-v2. Sem commit.
- RD12d (16/12): hero de /servicos/gestao-de-trafego/ usa trafego-hero.webp (1280px, enviada pela cliente); card da home segue com trafego-v6. Sem commit.
- RD12e (16/12): hero de /servicos/landing-pages/ usa landing-hero.webp (1280px, enviada pela cliente); card da home segue com landing-v2. Sem commit.
- RD12f (16/12): hero de /servicos/social-media/ usa social-hero.webp (1280px, enviada pela cliente); card da home segue com social-v2. Sem commit.
- RD12g (16/12): hero de /servicos/marketplaces/ usa marketplaces-hero.webp (1280px, enviada pela cliente); card da home segue com marketplaces-v3. Sem commit.
- RD12h (16/12): card "Identidade visual" da home trocado para marca-v4.webp (enviada pela cliente). Não existe página /servicos/ de identidade visual; marca-v3 fica local. Sem commit.
- RD12i (16/12): hero de /servicos/producao-audiovisual/ usa video-hero.webp (1280px, enviada pela cliente); card da home segue com video.webp. Sem commit.
- RD12j (16/12): hero de /servicos/marketing-digital/ usa marketing-hero.webp (1280px, enviada pela cliente); card da home segue com marketing.webp. Sem commit.
- RD12k (16/12): hero de /servicos/design-digital/ usa design-hero.webp (1280px, enviada pela cliente); card da home segue com design.webp. Sem commit.
- RD12l (16/12): hero de /servicos/lives-de-vendas/ usa live-hero.webp (1280px, enviada pela cliente). As 10 páginas de serviço agora têm imagem própria no hero. Sem commit.
- RD13 (16/12): nova página /servicos/sistemas-e-aplicacoes/ (dados.js kind systems, hero sistemas-hero.webp 1280px). Textos provisórios sem promessas — revisar com a cliente. Card "Sistemas e aplicações" da home agora leva à página. 11 páginas de serviço. Sem commit.
- RD13b (16/12): novas páginas /servicos/google-ads/, /servicos/seo/ e /servicos/google-meu-negocio/ (ads-hero, seo-hero, gmn-hero 1280px), textos provisórios a revisar; cards da home levam às páginas. 14 páginas de serviço. Sem commit.
- RD13c (16/12): nova página /servicos/ui-ux-design/ (uiux-hero.webp 1280px), textos provisórios; card da home leva à página. 15 páginas de serviço. Sem commit.
- RD13d (16/12): nova página /servicos/cartoes-virtuais/ (cartao-hero.webp 1280px), textos provisórios; card da home leva à página. 16 páginas de serviço. Sem commit.
- RD13e (16/12): novas páginas /servicos/criacao-de-chatbot/ (chatbot-hero.webp, da imagem do card) e /servicos/catalogos-no-whatsapp/ (catalogo-hero.webp), textos provisórios; cards da home levam às páginas. 18 páginas de serviço. Sem commit.
- RD13f (16/12): hero de /servicos/criacao-de-chatbot/ trocado para chatbot-hero-v2.webp (enviada pela cliente); chatbot-hero.webp fica local, sem uso. Sem commit.
- RD13g (16/12): novas páginas /servicos/whatsapp-integrado/ (whatsapi-hero.webp) e /servicos/identidade-visual/ (marca-hero.webp), textos provisórios. Agora os 20 cards da home têm página própria (20 páginas de serviço). Sem commit.
- Publicado (16/12): RD8–RD13g no GitHub; imagens substituídas (trafego-v2..v4, marketplaces, marca-v2, chatbot-hero) ficam só locais.
- RD14 (16/12): perguntas frequentes das 20 páginas de serviço reescritas (6–7 por página, respostas diretas "Sim/Não", sem preços/prazos/garantias); padrão por página: contratação individual, investimento e orçamento (faqPadrao em dados.js). Sem commit.
- Publicado (16/12): RD14 (perguntas frequentes) no GitHub.
- Deploy (16/12): commit ff084e4 publicado em https://novo.gxsmart.com.br pela API da Hostinger (125 arquivos, zip 4,1 MB); home, /sobre/ e páginas de serviço respondem 200.
- RD15 (16/12): rodapé reorganizado (A GX Smart, Nossos serviços com links reais, Atendimento em botões, Fale conosco com rótulos, Endereço com Maps/Waze, ícone do Instagram); novo cartão virtual /cartao-virtual/ (scripts/gerar-cartao.mjs, src/cartao/cartao.css, gx-smart.vcf). Só dados reais; sem horário nem CNPJ. Sem commit.
- Deploy (16/12): commit b222bef (rodapé + cartão virtual) publicado em https://novo.gxsmart.com.br; /cartao-virtual/ e gx-smart.vcf respondem 200.
- RD16 (16/12): "Trabalhe conosco" no rodapé (abre https://vagas.gxsmart.com.br/ em nova aba) e /trabalhe-conosco/ redireciona para lá. Sem commit.
- RD17 (16/12): aviso de cookies (src/consentimento → assets/consentimento; Essenciais/Análise/Marketing, escolha em localStorage por 12 meses, window.gxConsent) em todas as páginas; novas /politica-de-privacidade/ e /termos-de-uso/ (scripts/gerar-legal.mjs, src/legal/legal.css); rodapé com links legais e "Preferências de cookies". Ordem: aplicar-home → gerar-servicos → gerar-sobre → gerar-cartao → gerar-legal. Sem CNPJ; texto-base para revisão jurídica. Sem commit.
- Deploy (16/12): commit 95350bd (trabalhe conosco, cookies, páginas legais) publicado em https://novo.gxsmart.com.br; páginas novas respondem 200.
- RD18 (18/12): botão flutuante do WhatsApp (src/flutuante → assets/flutuante; home via aplicar-home, demais páginas via geradores; fora do cartão virtual). Animações no celular: bundle libera Rf/$f para todas as larguras + ScrollTrigger.refresh no load/1,5s/4s (marca gx-refresh); CSS mobile do 3D do hero e story-next. Aviso de cookies compacto (estilo AdOpt) + ícone fixo para reabrir. Menu mobile com três barrinhas que viram X. Sem commit.
- Deploy (18/12): commit c1ed210 publicado em https://novo.gxsmart.com.br; WhatsApp flutuante, cookies compacto, menu de barrinhas e animações no celular no ar.
- RD19 (18/12): "Ideias" sem animação (reduzir movimento/economia de bateria) mostra só "Ideias que transformam." em vez das duas frases empilhadas (layout-refined.css). Com animação, a troca segue igual. Sem commit.
- Deploy (18/12): commit 120dbc3 (correção "Ideias") publicado em https://novo.gxsmart.com.br.
- RD20 (18/12): menu mobile aberto redesenhado (links grandes com setinha e divisórias; "Vamos conversar" como botão roxo cheio centralizado). Só CSS em layout-refined.css. Sem commit.
- Deploy (18/12): commit 37ff2a6 (menu do celular) publicado em https://novo.gxsmart.com.br.
- RD21 (18/12): segurança no dist/.htaccess — só GET/HEAD/OPTIONS (POST bloqueado), endereços WordPress/PHP respondem 410, arquivos ocultos/backup/config bloqueados, filtro de injeção na URL, cabeçalhos (HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP). Novo dist/.well-known/security.txt. Testado com servidor local com os mesmos cabeçalhos: home (3D), Sobre, SEO, cartão e política sem bloqueios no console. Sem commit.
- Deploy (18/12): commit 623c3cc (segurança) publicado em https://novo.gxsmart.com.br. No ar: páginas 200; wp-login/wp-comments-post/xmlrpc/wp-admin/.php 410; .env/.htaccess/backups 403; POST 403; cabeçalhos ativos; sem erros no console. gxsmart.com.br segue no WordPress antigo, sem estas proteções.
- RD22 (18/12): preparado para publicar no domínio principal gxsmart.com.br (substitui o WordPress; backup .wpress conferido no Drive). publicar.ps1 agora publica em gxsmart.com.br por padrão (-Dominio novo.gxsmart.com.br para o subdomínio). .htaccess: www → sem www; /quemsomos/ e /by-gabriela-aguiar/ → /sobre/; /politica-e-privacidade/ → /politica-de-privacidade/; feeds, categorias, tags, autores e sitemaps do WordPress → 410. vCard e security.txt com gxsmart.com.br. Sem commit.
