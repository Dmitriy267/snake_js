const snakeSpeed = 125;
const board = document.getElementById('game');
const boardWidth = 700;
const boardHeight = 500;

const squareSize = 20;
let scoreSize = 0;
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
    clearElements();
    moveSnake();
    drawSnake();
    drawApple();
    updateScore();
}
let direction = 'right';
document.addEventListener('keydown', function (e) {
    changeDirect(e.key);
});
function changeDirect(keyCodeArrow) {
    if (keyCodeArrow === 'ArrowLeft' && direction !== 'right') {
        direction = 'left';
    } else if (keyCodeArrow === 'ArrowUp' && direction !== 'down') {
        direction = 'up';
    } else if (keyCodeArrow === 'ArrowRight' && direction !== 'left') {
        direction = 'right';
    } else if (keyCodeArrow === 'ArrowDown' && direction !== 'up') {
        direction = 'down';
    }
}
function clearElements() {
    while (board.firstChild) {
        board.removeChild(board.firstChild);
    }
}
function moveSnake() {
    let head = { x: snake[0].x, y: snake[0].y };

    if (direction === 'right') {
        head.x++;
    } else if (direction === 'left') {
        head.x--;
    } else if (direction === 'up') {
        head.y--;
    } else if (direction === 'down') {
        head.y++;
    }

    snake.unshift(head);
    if (head.x === apple.x && head.y === apple.y) {
        generateApple();
        scoreSize = scoreSize + 1;
    } else {
        snake.pop();
    }
    if (checkCollizion()) {
        alert(`Ваш счет: ${scoreSize}`);
        resetGame();
    }
}

function generateApple() {
    apple.x = Math.floor((Math.random() * boardWidth) / squareSize);
    apple.y = Math.floor((Math.random() * boardHeight) / squareSize);
}
function checkCollizion() {
    let head = snake[0];

    if (
        head.x < 0 ||
        head.x >= boardWidth / squareSize ||
        head.y < 0 ||
        head.y >= boardHeight / squareSize
    ) {
        return true;
    }
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}
function resetGame() {
    snake = [
        { x: 2, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 0 },
    ];
    direction = 'right';
    scoreSize = 0;
}
function updateScore() {
    const scoreElements = document.getElementById('score');

    return (scoreElements.textContent = `Очки: ${scoreSize}`);
}
setInterval(gameLoop, snakeSpeed);
