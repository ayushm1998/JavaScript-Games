

const canvas = document.getElementById("snake")
const draw_ = canvas.getContext("2d")
const scoreElement = document.getElementById("score");

 let direction= "RIGHT"
 let box=10
 let score=0
const snake =
    [{
        x: 200,
        y: 200,
    }]

let food = {
  x: Math.floor(Math.random() * (canvas.width / box)) * box,
  y: Math.floor(Math.random() * (canvas.height / box)) * box
};


 window.addEventListener("keydown", e => {
    if (e.key ==="ArrowUp" && direction !== "DOWN") direction="UP"
    if (e.key ==="ArrowDown" && direction !== "UP") direction="DOWN"
    if (e.key ==="ArrowLeft" && direction !== "RIGHT") direction="LEFT"
    if (e.key ==="ArrowRight" && direction !== "LEFT") direction="RIGHT"
    
});   

function draw(){
    draw_.fillStyle="black"
    draw_.fillRect(0,0,canvas.width,canvas.height)

    for(let s=0;s<snake.length;s++)
    {
        draw_.fillStyle= s==0?"lime":"white"
        draw_.fillRect(snake[s].x,snake[s].y,10,10)    
    }

    draw_.fillStyle="red"
    draw_.fillRect(food.x,food.y,10,10)

   
   

 let head = { x: snake[0].x, y: snake[0].y };

  if (direction === "UP") head.y -= 10;
  if (direction === "DOWN") head.y += 10;
  if (direction === "LEFT") head.x -= 10;
  if (direction === "RIGHT") head.x += 10;

    if (head.x < 0) head.x = canvas.width - box;
    if (head.x >= canvas.width) head.x = 0;
    if (head.y < 0) head.y = canvas.height - box;
    if (head.y >= canvas.height) head.y = 0;


    for(let s=0;s<snake.length;s++)
    {
        if(head.x==snake[s].x && head.y==snake[s].y){
            alert("GameOver")
            document.location.reload(); // restart game


        }
    }
  // check food collision
  if (head.x === food.x && head.y === food.y) {
    // don't remove tail → snake grows
    food = {
      x: Math.floor(Math.random() * (canvas.width / 10)) * 10,
      y: Math.floor(Math.random() * (canvas.height / 10)) * 10
    };
    score+=10
    scoreElement.textContent= "Score:"+score
  } else {
    snake.pop(); // remove tail if no food eaten
  }

  // add new head
  snake.unshift(head);


 }


let lastTime = 0;
const speed = 100; // milliseconds per move (~10 moves/sec)

function gameLoop(timestamp) {
  if (timestamp - lastTime > speed) {
    draw();
    lastTime = timestamp;
  }
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
