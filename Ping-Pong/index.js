
const canvas = document.getElementById("table")
const draw_ = canvas.getContext("2d")


const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    vel_in_x_dir: 5,
    vel_in_y_dir: 5,
    speed: 7,
    color: "green"
}

const Separator = {
    x: (canvas.width - 2) / 2,
    y: 0,
    height: 10,
    width: 2,
    color: "white"
}

const userBar = {
    x: 0,
    y: (canvas.height - 100) / 2,
    width: 10,
    height: 100,
    score: 0,
    color: "white"
}

const cpuBar = {
    x: canvas.width - 10,
    y: (canvas.height - 100) / 2,
    width: 10,
    height: 100,
    score: 0,
    color: "white"
}

//Rect
function drawRectangle(x, y, w, h, color) {
    draw_.fillStyle = color
    draw_.fillRect(x, y, w, h)
}


//Circle
function drawCircle(x, y, r, color) {
    draw_.fillStyle = color
    draw_.beginPath();
    draw_.arc(x, y, r, 0, Math.PI * 2);
    draw_.closePath();
    draw_.fill();
}

//Scpre
function drawScore(text, x, y) {
    draw_.fillStyle = "white"
    draw_.font = "60px Arial"
    draw_.fillText(text, x, y)

}
//Line Dotted
function drawSeparator() {
    for (let i = 0; i <= canvas.height; i += 20) {
        drawRectangle(Separator.x, Separator.y + i, Separator.width, Separator.height, Separator.color)
    }
}



function helper() {
    drawRectangle(0, 0, canvas.width, canvas.height, "black")
    drawScore(userBar.score, canvas.width / 4, canvas.height / 5)
    drawScore(cpuBar.score, 3 * canvas.width / 4, canvas.height / 5)
    drawSeparator()
    drawRectangle(userBar.x, userBar.y, userBar.width, userBar.height, userBar.color)
    drawRectangle(cpuBar.x, cpuBar.y, cpuBar.width, cpuBar.height, cpuBar.color)
    drawCircle(ball.x, ball.y, ball.radius, ball.color)

}


function restart() {
    ball.x = canvas.width / 2
    ball.y = canvas.height / 2
    ball.vel_in_x_dir = -ball.vel_in_x_dir
    ball.vel_in_y_dir = 5 * (Math.random() > 0.5 ? 1 : -1)
    ball.speed = 7
}

canvas.addEventListener('mousemove', getMousePos)


function getMousePos(evt){
    let rect= canvas.getBoundingClientRect()
    userBar.y=evt.clientY-rect.top-userBar.height/2

}

function cpu_movement() {
    const center = cpuBar.y + cpuBar.height / 2;
    if (center < ball.y - 10) cpuBar.y += 5;
    else if (center > ball.y + 10) cpuBar.y -= 5;
}


function detectCollision(ball, player) {
    const pTop = player.y;
    const pBottom = player.y + player.height;
    const pLeft = player.x;
    const pRight = player.x + player.width;

    const bTop = ball.y - ball.radius;
    const bBottom = ball.y + ball.radius;
    const bLeft = ball.x - ball.radius;
    const bRight = ball.x + ball.radius;

    return pLeft < bRight && pTop < bBottom &&
        pBottom > bTop && pRight > bLeft;
}

function updates() {
    if (ball.x - ball.radius < 0) {
        cpuBar.score++;
        restart();

    } else if (ball.x + ball.radius > canvas.width) {
        userBar.score++
        restart();
    }
    ball.x += ball.vel_in_x_dir
    ball.y += ball.vel_in_y_dir

    cpu_movement()

    if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height)
        ball.vel_in_y_dir = -ball.vel_in_y_dir

    let player = (ball.x < canvas.width / 2) ? userBar : cpuBar

    if (detectCollision(ball, player)) {
        let collidePoint = ball.y - (player.y + player.height / 2)
        collidePoint /= (player.height / 2)
        let angleRad = (Math.PI / 4) * collidePoint
        let direction = (ball.x < canvas.width / 2) ? 1 : -1;
        ball.speed += 0.5;
        ball.vel_in_x_dir = direction * ball.speed * Math.cos(angleRad);
        ball.vel_in_y_dir = ball.speed * Math.sin(angleRad);
    }

}


function callBack() {
    updates()
    helper()
    requestAnimationFrame(callBack);

}

requestAnimationFrame(callBack);
