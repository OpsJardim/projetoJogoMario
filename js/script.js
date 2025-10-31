// Cria uma variável chamada mario que vai guardar a imagem do Mario
const mario = document.querySelector('.mario');

// Guarda a imagem do cano em uma variável
const pipe = document.querySelector('.pipe');
const cloud = document.querySelector('.clouds');
const scoreDisplay = document.querySelector('.score');
let score = 0;
// Define o pulo do Mario
const jump = () => {
  if (!mario.classList.contains('jump')) {
    mario.classList.add('jump');

    setTimeout(() => {
      mario.classList.remove('jump');
    }, 500); // Duração do pulo
  }
};

// Faz o Mario pular quando uma tecla é pressionada
document.addEventListener('keydown', jump);

// Loop que verifica colisões
const loop = setInterval(() => {
  const pipePosition = pipe.offsetLeft;
  const marioPosition = +getComputedStyle(mario).bottom.replace('px', '');

  // Verifica se houve colisão
  if (pipePosition <= 95 && pipePosition > 0 && marioPosition < 80) {
    pipe.style.animation = 'none';
    pipe.style.left = `${pipePosition}px`;

    cloud.style.animation = 'none'
    cloud.style.left = `${pipePosition}px`;

    mario.style.animation = 'none';
    mario.style.bottom = `${marioPosition}px`;

    mario.src = './images/game-over.png'; // Caminho da imagem de game over
    mario.style.width = '75px';
    mario.style.marginLeft = '50px';

    clearInterval(loop);
  }
}, 10);