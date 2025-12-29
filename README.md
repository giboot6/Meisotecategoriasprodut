# Comparador Inteligente — Site estático (deploy rápido)

Este repositório contém um site estático simples de comparação para uso com links de afiliado.

## Conteúdo
- index.html — página inicial
- compare-card-credit.html — página de comparação de cartões
- compare-banks.html — comparação de bancos digitais
- top5-vpns.html — ranking rápido
- review-ergonomic-chair.html — review objetivo
- about.html — sobre o site
- contact.html — contato e suporte (WhatsApp: +55 12 98859-0174)
- 404.html — página 404 personalizada
- assets/ — CSS e JS mínimos
- sitemap.xml, robots.txt

## Como publicar (passo a passo)
1. Substitua os links de exemplo (https://example-affiliate.com/...) pelos seus links de afiliado reais.
2. Faça commit dos arquivos em um repositório Git ou envie para seu host.
3. Deploy:
   - GitHub Pages: crie um repo e publique a branch `main` ou a pasta `docs/`.
   - Netlify/Vercel: arraste a pasta para o painel ou conecte o repositório.
4. Verifique:
   - Acesse `https://seusite.com/index.html` e navegue por todos os links.
   - Teste o WhatsApp: o link abre no app/WhatsApp Web.
   - Acesse uma URL inexistente para confirmar que `404.html` aparece.

## Evitando 404s
- Use links relativos (como feito aqui) para garantir que, ao colocar os arquivos na mesma raiz, não haja rotas quebradas.
- Se hospedar em subdiretório (ex: GitHub Pages em `https://usuario.github.io/repositorio/`), mantenha a mesma estrutura de arquivos. Se preferir URLs sem `.html`, configure o host para reescrever rotas ou use `_redirects` no Netlify.

## SEO e conformidade
- Os arquivos têm meta description, canonical e sitemap.
- Links de afiliado possuem `rel="sponsored nofollow"` como recomendação.

## Observações finais
- Substitua os placeholders (e-mail, links de afiliado, domínio) pelos seus dados.
- Se quiser, posso gerar versões com templates para WordPress, ou integrar captura de e-mail (Mailchimp) e scripts de analytics.

Suporte/WhatsApp: +55 12 98859-0174