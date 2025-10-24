//Cria uma variavel chamada mario que vai guardar a imagem do mario
const mario = document.querySelector('.mario')

//a definição da função jump, utiliza-se 
//da seta para definir essa função e 
// poder utilizá-la depois
const pipe = document.querySelector('.pipe')

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

document.addEventListener('keydown', jump)

const loop = setInterval(() =>{
    const pipePosition = pipe.offsetLeft
    const marioPosition = getComputedStyle(mario).bottom.replace('px', "")

    console.log(marioPosition)

    if(pipePosition <= 120 && marioPosition < 110){
        pipe.style.animation = 'none'
        pipe.style.left = `${pipePosition}px`

        mario.style.animation = 'none'
        mario.style.bottom = `${marioPosition}px`

        mario.src = './images/game-over.png'
        mario.style.width = '75px'
        mario.style.marginLeft = '50px'

        clearInterval(loop)
    }

}, 10)