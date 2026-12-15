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
