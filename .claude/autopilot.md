# .claude/autopilot.md · padrão deste projeto

## Projeto
- Nome: fnb-landing (landing de aplicação da FNB Founders, veio do Lovable)
- Frente: Paralelo (FNB Founders)
- Branch base: main
- Estratégia de merge: squash (repo ligado ao Lovable: nunca reescrever histórico publicado)

## Comandos
- Instalar: `npm ci` (raiz) e `npm ci` em `server/`
- Lint: `npm run lint`
- Typecheck: `npx tsc --noEmit -p tsconfig.app.json`
- Testes: não há
- Build: `npm run build`

## Testes
- Framework: nenhum ainda; verificação é lint + tipos + build
- `server/` é o backend de desenvolvimento local (ver DEPLOY.md); em produção roda `api/applications.js` na Vercel
- Banco de teste: não há; nunca gravar no Supabase de produção sem ok do Ives

## Deploy
- Vercel (`vercel.json`). Confirmar se o merge na main publica sozinho antes do primeiro merge.
- O Ives revisa o diff antes do merge.

## Ganchos pós-merge
- Conferir o deploy da Vercel

## Convenções do projeto
- Vite + React + TypeScript + Tailwind + shadcn
