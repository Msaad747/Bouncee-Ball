const box = document.getElementById("box");

let x = 100;
let y = 100;

let dx = 6;
let dy = 4;

function move() {
  x += dx;
  y += dy;

  const maxX = window.innerWidth - box.offsetWidth;
  const maxY = window.innerHeight - box.offsetHeight;

  // Hit left/right wall
  if (x <= 0 || x >= maxX) {
    dx = -dx;
  }

  // Hit top/bottom wall
  if (y <= 0 || y >= maxY) {
    dy = -dy;
  }

  box.style.transform = `translate(${x}px, ${y}px)`;

  requestAnimationFrame(move);
}

move();