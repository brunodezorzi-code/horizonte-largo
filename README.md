# Horizonte Largo

Site e sistema de estoque da Fazenda Horizonte Largo — https://horizontelargo.com.br

## Stack

- Next.js (App Router) + Tailwind CSS, hospedado na Vercel
- Supabase (banco + login) para a área `/estoque` — em configuração

## Rotas

- `/` — site público: HTML estático em `public/`, gerado a partir de `site-fonte/` e servido em `/` por um rewrite em `next.config.ts`
- `/estoque` — área restrita (login será ativado na próxima etapa)

## Variáveis de ambiente (Vercel)

| Variável | Quando definir | Valor |
|---|---|---|
| `DOMINIO_PRINCIPAL` | Só depois que o domínio estiver respondendo com HTTPS | `horizontelargo.com.br` |

Com `DOMINIO_PRINCIPAL` definida, `www` e o endereço `.vercel.app` de produção redirecionam para o domínio principal (ver `src/proxy.ts`).

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Mudar o site público

Não edite `public/` à mão: o conteúdo é gerado. Mexa em `site-fonte/` e gere de novo:

```bash
cd site-fonte
npm install
npx vite build --outDir ../public --base=/
```

Os nomes em `public/assets/` mudam a cada geração; apague os antigos que sobrarem.

O site anterior (dezembro de 2026) está inteiro em `arquivo/site-antigo/`. Para voltar a ele, copie o conteúdo dessa pasta para `public/`.
