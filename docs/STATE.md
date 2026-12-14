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
