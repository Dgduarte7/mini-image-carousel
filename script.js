/*
 * Image Carousel
 * As imagens ficam lado a lado numa faixa; mover a faixa com translateX
 * mostra uma imagem de cada vez. Avança sozinho a cada 2 s e também
 * pelos botões Prev/Next.
 */

const imgs = document.getElementById('imgs')       // faixa com todas as imagens
const leftBtn = document.getElementById('left')
const rightBtn = document.getElementById('right')

const img = document.querySelectorAll('#imgs img')

// Índice da imagem que está aparecendo
let idx = 0

// Troca automática a cada 2 segundos
let interval = setInterval(run, 2000)

function run() {
    idx++
    changeImage()
}

// Mantém o índice dentro dos limites (dá a volta no fim e no início)
// e desloca a faixa: cada imagem tem 500px de largura.
function changeImage() {
    if(idx > img.length - 1) {
        idx = 0
    } else if(idx < 0) {
        idx = img.length - 1
    }

    imgs.style.transform = `translateX(${-idx * 500}px)`
}

// Ao clicar num botão, o tempo da troca automática recomeça do zero,
// para a imagem não mudar logo em seguida ao clique.
function resetInterval() {
    clearInterval(interval)
    interval = setInterval(run, 2000)
}

rightBtn.addEventListener('click', () => {
    idx++
    changeImage()
    resetInterval()
})

leftBtn.addEventListener('click', () => {
    idx--
    changeImage()
    resetInterval()
})
