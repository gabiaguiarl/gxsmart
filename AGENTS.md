# GX Smart 3.0 — Instruções para agentes

## Missão
Evoluir o site existente sem reconstruí-lo do zero. Preservar identidade premium, Hero orbital 3D, animações, transições cinematográficas, páginas de serviços e projetos.

## Antes de editar
1. Verificar `git status --short` e alterações não commitadas; nunca sobrescrevê-las.
2. Consultar `docs/STATE.md` e a tarefa específica em `docs/TASKS.md`.
3. Ler `docs/PROJECT.md` ou `docs/DESIGN.md` apenas se necessários para a tarefa.
4. Inspecionar somente arquivos relacionados; usar caminhos já registrados em STATE.md.
5. Se o componente original não estiver no estado atual, consultar o histórico Git sem reset destrutivo.

## Execução econômica
- Uma tarefa identificada por vez; não iniciar outras sem solicitação.
- Reutilizar componentes e assets existentes; não gerar imagens ou 3D por padrão.
- Não instalar dependências, reestruturar rotas ou alterar integrações sem necessidade.
- Não remover páginas, motion ou funcionalidades para simplificar o design.
- Manter conteúdo essencial acessível sem animação ou hover.
- Testar de forma proporcional ao escopo; não executar build completo a cada ajuste mínimo.
- Atualizar `docs/STATE.md` de forma sucinta ao terminar uma tarefa; evitar relatórios novos.
- Não executar push, deploy ou mudanças de produção sem autorização.

## Comunicação
Responder em até 80 palavras: arquivos alterados, verificação realizada, pendências. Não colar arquivos completos. Se houver bloqueio, descrever o motivo sem improvisar conteúdo comercial.
