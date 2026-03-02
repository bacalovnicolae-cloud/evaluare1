const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

canvas.width = 600;
canvas.height = 400;

// 5. Importarea graficii (Folosim un obiect Image)
const playerImg = new Image();
playerImg.src = 'https://cdn-icons-png.flaticon.com/512/2026/2026462.png'; 

let score = 0;
let gameRunning = false;

// 2. Utilizarea obiectelor învățate
const player = {
    x: 50,
    y: 200,
    width: 40,
    height: 40,
    speed: 5,
    draw() {
        ctx.drawImage(playerImg, this.x, this.y, this.width, this.height);
    }
};

const enemies = [];
class Enemy {
    constructor() {
        this.x = canvas.width;
        this.y = Math.random() * (canvas.height - 30);
        this.size = Math.random() * 20 + 10;
        this.speed = Math.random() * 3 + 2;
    }
    update() {
        this.x -= this.speed;
    }
    draw() {
        ctx.fillStyle = "#ff4444";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 3. Utilizarea metodelor setTimeout/setInterval
function spawnEnemies() {
    if (gameRunning) {
        enemies.push(new Enemy());
        setTimeout(spawnEnemies, 1000); // Rata de apariție
    }
}

function update() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    player.draw();

    enemies.forEach((enemy, index) => {
        enemy.update();
        enemy.draw();

        // Detecție coliziune
        if (player.x < enemy.x + enemy.size &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.size &&
            player.y + player.height > enemy.y) {
            gameOver();
        }

        // Ștergere inamici ieșiți din ecran
        if (enemy.x + enemy.size < 0) {
            enemies.splice(index, 1);
            score++;
            scoreElement.innerText = score;
        }
    });

    requestAnimationFrame(update); // Rata cadrelor animației (60 FPS optim)
}

function startGame() {
    if (!gameRunning) {
        gameRunning = true;
        score = 0;
        enemies.length = 0;
        spawnEnemies();
        update();
    }
}

function gameOver() {
    gameRunning = false;
    alert("Game Over! Scor final: " + score);
}

// Control player
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && player.y > 0) player.y -= player.speed * 2;
    if (e.key === 'ArrowDown' && player.y < canvas.height - player.height) player.y += player.speed * 2;
});