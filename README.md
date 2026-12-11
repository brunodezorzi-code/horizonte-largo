# Horizonte Largo

Site e sistema de estoque da Fazenda Horizonte Largo — https://horizontelargo.com.br

## Stack

- Next.js (App Router) + Tailwind CSS, hospedado na Vercel
- Supabase (banco + login) para a área `/estoque` — em configuração

## Rotas

- `/` — site público: HTML estático em `public/` (`index.html`, `css/`, `js/`, `img/`), servido em `/` por um rewrite em `next.config.ts`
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
