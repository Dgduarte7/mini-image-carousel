# Image Carousel

Carrossel de imagens com troca automática a cada 2 segundos e botões de anterior/próximo.

**[▶ Ver ao vivo](https://dgduarte7.github.io/mini-image-carousel/)**

## Como funciona
As imagens ficam lado a lado numa faixa. O JavaScript guarda o índice da imagem atual e desloca a faixa com `translateX`; o CSS anima o movimento. Ao chegar ao fim, volta para a primeira imagem. Clicar num botão reinicia o tempo da troca automática.

## O que pratiquei
- Timers com `setInterval` e `clearInterval`
- Movimento com `transform: translateX` e `transition`
- Controle de índice circular (volta ao início no fim da lista)
- `overflow: hidden` para mostrar uma imagem por vez

## Tecnologias
HTML5 · CSS3 · JavaScript (sem bibliotecas)

## Estrutura
```
index.html   estrutura da página
style.css    visual e animações
script.js    interação (comentado linha a linha)
```

## Como rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Créditos
Exercício feito a partir do curso **50 Projects in 50 Days** (Brad Traversy e Florin Pop), com comentários e anotações em português.

---
Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)
