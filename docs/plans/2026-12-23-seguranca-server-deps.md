# Plano · fechar vulnerabilidades do backend local (`server/`)

## Objetivo
Fechar a crítica do `proxy-addr` 2.0.7 (falsificação de IP) e as altas de `body-parser`
1.20.4, `path-to-regexp` 0.1.12 e `ws` 8.18.3 em `server/`.
Fora de escopo: o lockfile da raiz (`ws`, `react-router-dom`, `postcss`, `zod`, `vite`).

## Abordagem
`npm audit fix` dentro de `server/` (sem `--force`): só sobe versões dentro das faixas do
`package.json`, então nada quebra. Também fecha o `qs` (moderada), que vem com o express.

## Arquivos
- `server/package-lock.json`

## Verificação (substitui TDD, não há código novo nem testes no projeto)
1. Antes: `npm audit --json` mostra os quatro alvos. (falhou, como esperado)
2. Depois: `npm audit` em `server/` sem nenhuma vulnerabilidade.
3. `node --check index.js` e import dos módulos (`express`, `cors`, `helmet`,
   `express-rate-limit`, `@supabase/supabase-js`) sem erro.

## Riscos e pendências
- Baixo risco: só patch/minor de dependências indiretas. Pelo `DEPLOY.md`, `server/` é o
  backend de desenvolvimento local; em produção roda `api/applications.js`, sem express.
- Pendência: `api/applications.js` usa `@supabase/supabase-js`, que traz `ws` 8.18.3 (alta)
  pelo lockfile da raiz. Fechar numa tarefa à parte.

## Pronto quando
Audit de `server/` limpo e os módulos carregam.
