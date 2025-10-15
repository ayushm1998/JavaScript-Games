
const canvas = document.getElementById("canvas")
const draw_ = canvas.getContext("2d")

let gameOver = false;


const user = {
    x: canvas.width / 2-30,
    y: canvas.height - 10,
    w: 30,
    h: 10,
    color: "green",
    score: 0,
    speed:5,
    vx:0
}

//Metoers
const blocks = [];
let BLOCK_INTERVAL = 1000; // spawn every 1000ms (1 second)
let lastFall = 0;
let lastIncrease = 0

function addBlock() {
    blocks.push({
        x: Math.random() * (canvas.width-10),
        y: -20,
        color: "red",
        speed: 2 + Math.random() * 3,
        size: 10
    })
}



function updateBlocks() {
    let now = performance.now()

    if (now - lastFall > BLOCK_INTERVAL) {
        addBlock()
        lastFall = now
    }

    if (now - lastIncrease > 10000) {
        BLOCK_INTERVAL = Math.max(200, BLOCK_INTERVAL - 200)
        lastIncrease = now
        console.log("Increased density, new interval", BLOCK_INTERVAL)

    }

    for (let b of blocks) {
        b.y += b.speed
    }

    for (let i = blocks.length - 1; i >= 0; i--) {
        if (blocks[i].y > canvas.height) {
            blocks.splice(i, 1)
            user.score++
        }
    }
}


function detectCollision() {
    for (let b of blocks) {
        const pTop = user.y;
        const pBottom = user.y + user.h;
        const pLeft = user.x;
        const pRight = user.x + user.w;


        const bTop = b.y;
        const bBottom = b.y + b.size;
        const bLeft = b.x
        const bRight = b.x + b.size;

        if (pLeft < bRight && pTop < bBottom &&
            pBottom > bTop && pRight > bLeft) {

            console.log("Game Over!");
            gameOver = true;
            return;
        }


    }
}

function drawBlocks() {
    for (let b of blocks) {
        draw_.fillStyle = b.color;
        draw_.fillRect(b.x, b.y, b.size, b.size);
    }
}
//Drawing The Game BG
function drawRectangle(x, y, w, h, color) {
    draw_.fillStyle = color
    draw_.fillRect(x, y, w, h)
}


//Drawing the UserBar
function userBar(x, y, w, h, color) {
    draw_.fillStyle = color
    draw_.fillRect(x, y, w, h)
}

canvas.addEventListener('mousemove', getMousePos)


let lastMouseX = null;
let velocityX = 0;

function getMousePos(evt) {

    let relativeX = evt.clientX - canvas.offsetLeft;
     user.x = relativeX - user.w / 2;

       if (lastMouseX !== null) {
        velocityX = relativeX - lastMouseX;
    }
    lastMouseX = relativeX;

    let relativeY = evt.clientY - canvas.offsetTop;
   user.y = relativeY - user.h / 2;

    if (user.x < 0) { user.x = 0;
        velocityX*=-1
        user.x+=velocityX
    }
    if (user.x + user.w >= canvas.width) {user.x = canvas.width - user.w;
        velocityX*=-1
        user.x+=velocityX
    }


   if (user.y < 0) user.y = 0;
   if (user.y > canvas.height - user.h) user.y = canvas.height - user.h;
   
}


// let keys = [];

// window.addEventListener("keydown", e => {
//   if (!keys.includes(e.key)) keys.push(e.key);
// });

// window.addEventListener("keyup", e => {
//   keys = keys.filter(k => k !== e.key);
// });

function updatePlayer() {
  if (keys.includes("ArrowRight")) user.vx = user.speed;
  else if (keys.includes("ArrowLeft")) user.vx = -user.speed;
  else user.vx =0

  user.x += user.vx;

  if (user.x < 0) {
    user.x = 0+10;
    user.vx *= -1; 
  }
  if (user.x + user.w > canvas.width) {
    user.x = canvas.width - user.w-10;
    user.vx *= -1; 
  }
}



function helper() {

    drawRectangle(0, 0, canvas.width, canvas.height, "black")
    updatePlayer();

    updateBlocks();
    detectCollision();
    drawBlocks();
    userBar(user.x, user.y, user.w, user.h, user.color)
    drawScore(user.score, (canvas.width / 2) - user.w, canvas.height / 5)
}

function drawScore(text, x, y) {
    draw_.fillStyle = "white"
    draw_.font = "60px Arial"
    draw_.fillText(text, x, y)
}

function drawGameOver() {
    drawRectangle(0, 0, canvas.width, canvas.height, "black")
    draw_.fillStyle = "White";
    draw_.font = "60px Arial";
    draw_.fillText("GAME OVER", canvas.width / 2 - 190, canvas.height / 2+10);
    toggle=false
}

let fps = 90; // target FPS
let interval = 1000 / fps; // ms per frame
let lastTime = 0;
let toggle=true;

reset.addEventListener("click", () => {
    toggle=true
    gameOver=false
    user.score=0
    requestAnimationFrame(callBack);
})

function callBack(timestamp) {
    if (!gameOver && toggle) {
        if (timestamp - lastTime >= interval) {
            lastTime = timestamp;
            helper(); // your game update + draw
        }
        requestAnimationFrame(callBack);
    } else { drawGameOver() }
}
requestAnimationFrame(callBack);

