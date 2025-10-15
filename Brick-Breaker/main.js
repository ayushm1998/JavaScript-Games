const canvas = document.getElementById("brick")
const draw = canvas.getContext('2d')

let user = {
    x: canvas.width / 2 - 50,
    y: canvas.height - 10,
    w: 50,
    h: 10,
    speed: 5,
    vx: 0,
    score:0,
    color: "white"
}

let brick = {
    x: (canvas.width / 10) * 3,
    y: 30,
    w: 40,
    h: 10,
    padding: 10
}

let ball = {
    x: canvas.width / 2 - 20,
    y: canvas.height - 30,
    radius: 5,
    speed: 3,
    vx: 2,
    vy: -2,
    color: "green"
}

function drawRectangle(x, y, w, h, color) {
    draw.fillStyle = color
    draw.fillRect(x, y, w, h)
}

function drawBall(x, y, r, color) {
    draw.fillStyle = color
    draw.beginPath()
    draw.arc(x, y, r, 0, Math.PI * 2)
    draw.closePath()
    draw.fill();
}

let bricks = []
for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
        let x = brick.x + j * (brick.w + brick.padding)
        let y = brick.y + i * (brick.h + brick.padding)

        bricks.push({ x, y, w: brick.w, h: brick.h })
    }
}

function drawBrick() {
    for (b of bricks) {
        draw.fillStyle = "white"
        draw.fillRect(b.x, b.y, b.w, b.h)
    }
}

function drawScore(text, x, y) {
    draw.fillStyle = "white"
    draw.font = "20px Arial"
    draw.fillText(text, x, y)
}


let keys = []
window.addEventListener("keydown", e => {
    if (!keys.includes(e.key)) keys.push(e.key)

        if(e.key=='r'|| e.key=='R')
        {
            document.location.reload()
        }
})

window.addEventListener("keyup", e => {
    keys = keys.filter(k => k != e.key)
})

function updatePlayer() {

    if (keys.includes("ArrowLeft")) user.vx = -user.speed
    else if (keys.includes("ArrowRight")) user.vx = user.speed
    else user.vx = 0

    user.x += user.vx

    if (user.x < 0) {
        user.x = 0 + 10
        user.vx *= -1;

    } if (user.x + user.w >= canvas.width) {
        user.x = canvas.width - user.w - 10
        user.vx *= -1;
    }
}

function detectCollision(ball, user) {

    let userTop = user.y
    let userRight = user.x + user.w
    let userLeft = user.x
    let userDown = user.y + user.h

    let ballBottom = ball.y + ball.radius
    let ballTop = ball.y - ball.radius
    let ballLeft = ball.x - ball.radius
    let ballRight = ball.x + ball.radius

    return (userTop < ballBottom && userRight > ballLeft && userLeft < ballRight && userDown > ballTop)


}
function updateBall() {

    ball.x += ball.vx
    ball.y += ball.vy

    if (ball.y - ball.radius < 0)
        ball.vy = -ball.vy

    if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width)
        ball.vx = -ball.vx

    if (detectCollision(ball, user)) {
        ball.vy = -ball.vy - (Math.random());
    }

    if(bricks.length>0)
    {
    for (let b = 0; b < bricks.length; b++) {
        if (detectCollision(ball, bricks[b])) {
            bricks.splice(b, 1)
            user.score++
            ball.vy = -ball.vy;
            break;
        }
    }
    }else
    {
        finish("You Win" ,canvas.width/2-100,canvas.height/2-10,"green")
        return;
    }
    

    if (ball.y - ball.radius > canvas.height) {
        gameOver = true
        finish("Game Over",canvas.width/2-100,canvas.height/2-10,"red")
        console.log("GameOver")
    }
}


function finish(text, x, y, color) {
    draw.fillStyle = "black";
    draw.fillRect(0, 0, canvas.width, canvas.height, color)
    draw.fillStyle = color
    draw.font = "20px Arial"
    draw.fillText(text, x, y)
    draw.fillText("Press 'R' to restart", x, y + 30);
}


function render() {
    draw.clearRect(0, 0, canvas.width, canvas.height);
    drawRectangle(0, 0, canvas.width, canvas.height, "black")
    drawRectangle(user.x, user.y, user.w, user.h, user.color)
    drawBrick()
    drawBall(ball.x, ball.y, ball.radius, ball.color)
    drawScore(`Score: ${user.score}`, 10, 30)
}

function update() {
    updatePlayer()
    updateBall()

}

let lastTime = 0
let fps = 90
let interval = 1000 / fps
let gameOver = false
function callBack(timestamp) {

    if (!gameOver) {
        if (timestamp - lastTime >= interval) {
            lastTime = timestamp
            render()
            update()
            requestAnimationFrame(callBack)
        }
    }
}

requestAnimationFrame(callBack)