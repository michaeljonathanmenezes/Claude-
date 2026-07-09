# Programa de Afiliados TikTok

Sistema de cadastro e gestão de afiliados do TikTok, construído com Next.js
(App Router), TypeScript, Prisma e NextAuth.

## Funcionalidades

- Formulário público de cadastro de afiliados (`/cadastro`)
- Login de afiliados com autenticação por sessão (`/login`)
- Painel do afiliado com status do cadastro: pendente, aprovado ou rejeitado (`/dashboard`)
- Painel administrativo para aprovar/rejeitar cadastros (`/admin`)

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- [Prisma](https://www.prisma.io/) + SQLite (troque `DATABASE_URL` para usar Postgres/MySQL em produção)
- [NextAuth.js](https://next-auth.js.org/) (Credentials Provider)
- Tailwind CSS
- Zod para validação

## Como rodar localmente

```bash
npm install
cp .env.example .env
# gere um valor para NEXTAUTH_SECRET, por exemplo:
openssl rand -base64 32

npx prisma migrate dev --name init
npm run db:seed   # cria o usuário admin (admin@example.com / admin12345 por padrão)

npm run dev
```

Acesse `http://localhost:3000`.

- Cadastro público: `/cadastro`
- Login (afiliados e admin): `/login`
- Painel do afiliado: `/dashboard`
- Painel administrativo: `/admin` (apenas usuários com role `ADMIN`)

## Modelo de dados

- **User**: dados de conta (nome, e-mail, senha com hash, role `ADMIN`/`AFFILIATE`)
- **AffiliateProfile**: dados específicos do afiliado (@ do TikTok, seguidores,
  nicho, telefone) e status do cadastro (`PENDING`, `APPROVED`, `REJECTED`)

## Próximos passos sugeridos

- Geração de link/código de afiliado único após aprovação
- Envio de e-mail transacional na aprovação/rejeição
- Dashboard de métricas de indicações/comissões
