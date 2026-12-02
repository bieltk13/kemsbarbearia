# KEMS Barbearia — demonstração local

Site one-page responsivo, feito em HTML, CSS e JavaScript puro. Não requer npm install, build ou backend.

## Rodar no computador

1. Extraia o ZIP e abra a pasta `kems-barbearia` no VS Code.
2. No terminal da pasta execute `python -m http.server 8000` (Windows), ou `python3 -m http.server 8000` (Linux/macOS).
3. Abra http://localhost:8000 no navegador. Para encerrar, Ctrl+C.

Alternativa: use a extensão Live Server do VS Code ou abra o `index.html` diretamente.

## Arquivos

- `index.html`: estrutura, textos, SEO e componentes.
- `style.css`: design, responsividade e estados interativos.
- `config.js`: contato, endereço, horários, avaliação, links e fotografias.
- `script.js`: agendamento, menu mobile, FAQ, navegação ativa e carregamento do mapa.
- `assets/`: ícone e imagens locais provisórias.

## Antes de publicar

- Confirme endereço: Rua Europa, 2015 foi usado no modelo; há também registro de Rua Ipanema, 763 em diretório comercial. Confirme os horários, a nota e a contagem de avaliações, e confira os trechos das avaliações antes de publicar.
- Insira o link oficial do aplicativo em `bookingUrl` no arquivo `config.js`. Até lá, os CTAs abrem o WhatsApp comercial com mensagem inicial.
- Substitua as fotos ilustrativas pelas fotografias autorizadas da KEMS, incluindo o fallback local, e confirme a identidade/logotipo. Após isso, ajuste `photosConfirmed` para true.
- Confirme o endereço e ajuste `addressConfirmed` para true.
- O Google Maps usa a ficha da empresa e carregamento mediante clique; necessita internet. WhatsApp também necessita internet. Nenhuma reserva é criada pelo site em si.
- A página está com `noindex,nofollow` e indicação de prévia. Remova ambos apenas após aprovação. Para a publicação definitiva, inclua domínio, canonical, imagem OG e dados estruturados com os dados comerciais confirmados.

## Imagens

O projeto inclui recortes ilustrativos do mockup conceitual como fallback offline. Duas fotos reais de referência do Unsplash são tentadas via URLs externas (não foi possível baixá-las no ambiente de criação). Nenhuma imagem é apresentada como fotografia real da KEMS. Se a rede falhar, os fallbacks locais aparecem.

- František Čaník: https://unsplash.com/photos/a-salon-with-a-brick-wall-and-lots-of-chairs-P2NMRNV6HjM
- Redd Francisco: https://unsplash.com/photos/a-barber-shop-with-a-chair-and-a-mirror-BBGyxhtPpC0
- Licença: https://unsplash.com/license
