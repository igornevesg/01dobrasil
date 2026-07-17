# 01 do Brasil — catálogo com checkout no WhatsApp

## Publicar na Vercel
1. Extraia o ZIP.
2. Importe a pasta/repositório na Vercel.
3. Framework: Next.js (detectado automaticamente).
4. Build command: `npm run build`.

Não há banco de dados, pagamentos, chaves secretas ou variáveis obrigatórias. O carrinho fica no localStorage e a finalização abre o WhatsApp (38) 98423-9405.

## Atualização de produtos
Os produtos estão em `lib/products.json`, gerados do CSV Shopify enviado.

## Segurança
Headers de CSP, anti-iframe, nosniff, referrer policy e permissions policy configurados em `next.config.ts`. Nenhum HTML do CSV é renderizado diretamente; descrições foram convertidas para texto.
# 01dobrasil
