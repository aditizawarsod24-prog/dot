let dots = [];
let rows = 3;
let cols = 3;
let padding = 60; // space from edges
let dotRadius;     // computed based on canvas size

function setup() {
  createCanvas(600, 600);
  dotRadius = min((width - padding * 2) / (cols * 4), 24);
  initDots();
}

function windowResized() {
  // keep canvas responsive if you resize the window
  resizeCanvas(min(600, windowWidth - 40), min(600, windowHeight - 40));
  dotRadius = min((width - padding * 2) / (cols * 4), 24);
  initDots();
}

function initDots() {
  dots = [];
  let gridW = width - padding * 2;
  let gridH = height - padding * 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let x = padding + (c + 0.5) * (gridW / cols);
      let y = padding + (r + 0.5) * (gridH / rows);
      dots.push({
        x: x,
        y: y,
        r: dotRadius,
        on: false,        // toggled state when clicked
        baseColor: color(40, 130, 200),
        onColor: color(240, 100, 100)
      });
    }
  }
}

function draw() {
  background(30, 30, 40);
  noStroke();
  for (let d of dots) {
    // highlight when hovered
    let over = dist(mouseX, mouseY, d.x, d.y) < d.r + 6;
    push();
    if (d.on) {
      fill(d.onColor);
    } else {
      fill(d.baseColor);
    }
    if (over) {
      // slightly larger and glow effect
      ellipse(d.x, d.y, (d.r + 6) * 2);
      drawingContext.shadowBlur = 20;
      drawingContext.shadowColor = color(255, 255, 255, 40);
    } else {
      ellipse(d.x, d.y, d.r * 2);
      drawingContext.shadowBlur = 0;
    }
    pop();
  }

  for (let r = 1; r < rows; r++) {
    let y = padding + r * ( (height - padding*2) / rows );
    line(padding, y, width - padding, y);
  }
}

function mousePressed() {
  for (let d of dots) {
    if (dist(mouseX, mouseY, d.x, d.y) < d.r + 4) {
      d.on = !d.on; // toggle
      return; // only toggle one per click
    }
  }
}
