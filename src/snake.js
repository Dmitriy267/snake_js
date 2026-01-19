const snakeSpeed = 125;
const board = document.getElementById('game');
const boardWidth = 700;
const boardHeight = 500;

const squareSize = 20;
const scoreSize = 0;
let snake = [
    { x: 2, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 0 },
];
let apple = { x: 10, y: 10 };
function drawSnake() {
    for (let i = 0; i < snake.length; i++) {
        const snakePart = document.createElement('div');
        snakePart.classList.add('snake');
        snakePart.style.left = snake[i].x * squareSize + 'px';
        snakePart.style.top = snake[i].y * squareSize + 'px';
        board.appendChild(snakePart);
    }
}
function drawApple() {
    const appleEl = document.createElement('div');
    appleEl.classList.add('apple');
    appleEl.style.left = apple.x * squareSize + 'px';
    appleEl.style.top = apple.y * squareSize + 'px';
    board.appendChild(appleEl);
}
function gameLoop() {
    drawApple();
    drawSnake();
}
let direction = 'right';
document.addEventListener('keydown', function (e) {
    changeDirect(e.key);
});
function changeDirect(keyCodeArrow) {
    if (keyCodeArrow == 'ArrowLeft' && direction !== 'right') {
        direction = 'left';
    } else if (keyCodeArrow == 'ArrowUp' && direction !== 'down') {
        direction = 'up';
    } else if (keyCodeArrow == 'ArrowRight' && direction !== 'left') {
        direction = 'right';
    } else if (keyCodeArrow == 'ArrowDown' && direction !== 'up') {
        direction = 'down';
    }
}
setTimeout(gameLoop, snakeSpeed);
