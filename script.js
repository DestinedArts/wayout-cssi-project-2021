// Name any p5.js functions we use in `global` so Glitch can recognize them.
/* global
 *    colorMode, background, createCanvas, width, height, line, collideRectCircle,
 *    ellipse, circle, rect, square, triangle, mouseX, mouseY, collideLineCircle,
 *    HSB, color, strokeWeight, stroke, noFill, fill, noStroke, loadImage, image,
 *    text, textAlign, textFont, textSize, LEFT, CENTER,
 *    round, frameRate, random, floor, keyIsDown, ENTER,
 *    keyCode, UP_ARROW, DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW
 */

// Content behind double slashes is a comment. Use it for plain English notes,
// or for code that you want to temporarily disable.

let cols, rows, playerX, playerY, lives,
  monster1, monster2, monster3, monster4, monster5, t, b, r, l, i, j, w, ran, time,
  endX, endY, hit1, hit2, life1, life2, life3, easy, bd, cll, e, h, m;
var grid = [];
var current;
var neighbors = [];
var stack = [];
var xValues = [40, 80, 120, 160, 200, 240, 280, 320];
var yValues = [40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520];
var s = 40;
var scene1 = true;
var scene2 = false;
var scene3 = false;
var scene4 = false;
var isGameOver = false;

function preload() {
  life1 = loadImage(
    "https://cdn.glitch.com/2b8c969e-41ae-4b1e-994d-657490c55f16%2Ff0da2add-ad1f-4f40-a83a-8d71fcb6b401.image.png?v=1627506099309"
  );
  life2 = loadImage(
    "https://cdn.glitch.com/2b8c969e-41ae-4b1e-994d-657490c55f16%2Ff0da2add-ad1f-4f40-a83a-8d71fcb6b401.image.png?v=1627506099309"
  );
  life3 = loadImage(
    "https://cdn.glitch.com/2b8c969e-41ae-4b1e-994d-657490c55f16%2Ff0da2add-ad1f-4f40-a83a-8d71fcb6b401.image.png?v=1627506099309"
  );
  monster1 = loadImage(
    "https://cdn.glitch.com/17221a19-d927-4010-baf1-3a5a3d73fea0%2Fdepositphotos_123718914-stock-illustration-cheerful-and-kind-pixel-monster.jpg?v=1628059012341"
  );
  bd = loadImage("https://cdn.glitch.com/17221a19-d927-4010-baf1-3a5a3d73fea0%2Fmaze%20background.jpeg?v=1628126302999");
  e = loadImage("https://cdn.glitch.com/17221a19-d927-4010-baf1-3a5a3d73fea0%2Fe.png?v=1628194710056");
  m = loadImage("https://cdn.glitch.com/17221a19-d927-4010-baf1-3a5a3d73fea0%2Fm.png?v=1628194688002");
  h = loadImage("https://cdn.glitch.com/17221a19-d927-4010-baf1-3a5a3d73fea0%2Fh.png?v=1628194703323");
}
function setup() {
  // Canvas & color settings
  createCanvas(400, 600);
  colorMode(HSB, 255, 255);
  w = 40;
  cols = round(width/w);
  rows = round(height/w);
  cll = new cell(i, j);
//  cols2 = round(width/w2);
//  rows2 = round(height/w2);
  frameRate(200);
  playerX = 20;
  playerY = 20;
  isGameOver = false;
  lives = 3;
  endX = 360;
  endY = 560;
  monster1 = new Monster();
  monster2 = new Monster();
  monster3 = new Monster();
  monster4 = new Monster();
  monster5 = new Monster();
  time = 0;

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {

      var cll = new cell(i, j);
      grid.push(cll);
    }
  }

  current = grid[0];
}

function draw() {
  background(51);
  keys();
  //mousePressed();
  //youWin();
  //keyPressed();

  
  //   Level choosing
  if (scene1 == true){
  sceneOne();
  } else if (scene2 == true || scene3 == true || scene4 == true){

  for (let a = 0; a < grid.length; a++) {
    grid[a].show();
  }

  current.visited = true;
  current.highlight();
  let neighbor = current.checkNeighbors();
  // move to a random neighbor to carve out the maze
  if (neighbor) {
    //STEP 1: Pick a random neighbor and mark it as visited
    neighbor.visited = true;

    stack.push(current);

    removeWalls(current, neighbor);
    current = neighbor;
  } else if (stack.length > 0) {
    current = stack.pop();
  }

  if (stack.length <= 5) {
    end();
    player();
  if(stack.length <= 0){
    handleTime();
  }
  if(scene2 == true){
    monster1.display();
    monster2.display();
    monster3.display();
    monster4.display();
    monster5.display();
  } else if (scene3 == true){
    monster1.display2();
    monster2.display2();

  } else if (scene4 == true){
    monster1.display3();
    monster2.display3();
    monster3.display3();
  }
    if (playerX >= endX && playerY >= endY){
      youWin();
    }
    if(scene2 == true || scene4 == true){
    if (collideRectCircle(monster1.x, monster1.y, monster1.size, monster1.size, playerX, playerY, w - 10)){
      lives -= 1;
      playerX = 20;
      playerY = 20;
   } else if (collideRectCircle(monster2.x, monster2.y, monster2.size, monster2.size, playerX, playerY, w - 10)){
     lives -= 1;
     playerX = 20;
     playerY = 20;
   } else if (collideRectCircle(monster3.x, monster3.y, monster3.size, monster3.size, playerX, playerY, w - 10)){
     lives -= 1;
     playerX = 20;
     playerY = 20;
   } else if (collideRectCircle(monster4.x, monster4.y, monster4.size, monster4.size, playerX, playerY, w - 10)){
     lives -= 1;
     playerX = 20;
     playerY = 20;
   } else if (collideRectCircle(monster5.x, monster5.y, monster5.size, monster5.size, playerX, playerY, w - 10)){
     lives -= 1;
     playerX = 20;
     playerY = 20;
   } 
    }
    if(scene3==true){
    if (collideRectCircle(monster1.x2, monster1.y2, 20, 20, playerX, playerY, w - 10)){
     lives -= 1;
     playerX = 20;
     playerY = 20;
   }else if (collideRectCircle(monster2.x2, monster2.y2, 20, 20, playerX, playerY, w - 10)){
     lives -= 1;
     playerX = 20;
     playerY = 20;
   } 
    }
  }

  //resize();
  //wallLine();

  // Player

  displayScores();
  keyPressed();


  if (lives < 0.5) {
    textFont("Lucida Console");
    isGameOver = true;
    textSize(20);
    text("Game Over!", 150, height/2);
  }
  if (lifeThree() === true) {
    image(life3, 90, 575, 20, 20);
  }
  if (lifeTwo() === true) {
    image(life2, 70, 575, 20, 20);
  }
  if (lifeOne() === true) {
    image(life1, 50, 575, 20, 20);
  }
}
}

// mouse functions
// player moving
function keys() {
  if (keyIsDown(UP_ARROW) && playerY >= 14) {
    playerY -= 2;
  } else if (keyIsDown(DOWN_ARROW) && playerY <= 586) {
    playerY += 2;
  } else if (keyIsDown(RIGHT_ARROW) && playerX <= 386) {
    playerX += 2;
  } else if (keyIsDown(LEFT_ARROW) && playerX >= 14) {
    playerX -= 2;
  }
}

// HOW TO RESTART
function keyPressed(){
  if(keyCode === 66){
    scene1 = true;
    scene2 = false;
    scene3 = false;
    scene4 = false;
    reset();
  if(isGameOver = true){
    reset();
  }
  } 
  if (keyCode === 69){
    scene1 = false;
    scene2 = true;
    scene3 = false;
    scene4 = false;
  } 
  if (keyCode === 77){
    scene1 = false;
    scene2 = false;
    scene3 = true;
    scene4 = false;
  }
  if (keyCode === 72){
    scene1 = false;
    scene2 = false;
    scene3 = false;
    scene4 = true;
  }

//if(keyCode === ENTER){
//lives = 3;
//grid = [];
//cell.show();
//current = grid[0];
//displayScores();
//current.visited = true;
//current.checkNeighbors();
//}
}

// colliding with the walls


//When Finished
function youWin() {
  //hit1 = collideRectCircle(endX, endY, w, w, playerX, playerY, w - 10);
    textFont("Lucida Console");
    textSize(30);
    textAlign(CENTER);
    fill("white");
    text(`You Win!`, width / 2, height / 2);
  
    textSize(20);
    fill("white");
    text(`Press b for Main Menu`, width / 2, height / 2 + 50);

}

function cell(i, j) {
  this.i = i;
  this.j = j;
  this.w = 40;
  this.w2 = 20;
  this.w3 = 10;
  this.x = this.i * this.w;
  this.y = this.j * this.w;
  this.walls = [true, true, true, true];
  this.visited = false;
  this.hue = random();
  

  this.checkNeighbors = function() {
    let neighbors = [];

    let top = grid[index(i, j - 1)];
    let right = grid[index(i + 1, j)];
    let bottom = grid[index(i, j + 1)];
    let left = grid[index(i - 1, j)];

    if (top && !top.visited) {
      neighbors.push(top);
    }
    if (right && !right.visited) {
      neighbors.push(right);
    }
    if (bottom && !bottom.visited) {
      neighbors.push(bottom);
    }
    if (left && !left.visited) {
      neighbors.push(left);
    }

    if (neighbors.length > 0) {
      let r = floor(random(0, neighbors.length));
      return neighbors[r];
    } else {
      return undefined;
    }
  };

  this.highlight = function() {
    let x = this.i * this.w;
    let y = this.j * this.w;
    fill(this.hue, 60, 80);
    rect(x, y, 10, 10);
  };

  
  
  this.show = function() {

    if(scene2 == true){
      this.hue = 80;
      } 
    else if (scene3 == true){
      this.hue = 250;
    } 
    
    else if (scene4 == true){
      this.hue = 30;
    }
    
    
    strokeWeight(2);
    stroke(255);
       if (this.walls[0]) {
      line(this.x, this.y, this.x + this.w, this.y);
    }
    if (this.walls[1]) {
      line(this.x + this.w, this.y, this.x + this.w, this.y + this.w);
    }
    if (this.walls[2]) {
      line(this.x + this.w, this.y + this.w, this.x, this.y + this.w);
    }
    if (this.walls[3]) {
      line(this.x, this.y + this.w, this.x, this.y);
    }
    if (this.visited) {
      noStroke();
      fill(this.hue, 60, 80);
      rect(this.x, this.y, this.w, this.w);
    }
  };
}

function index(i, j) {
  if (i < 0 || j < 0 || i > cols - 1 || j > rows - 1) {
    return -1;
  }
  return i + j * cols;
}

class Monster {
  constructor(x, y) {
    this.size = w;
    this.x = random(xValues);
    this.y = random(yValues);
    this.velocity = 10;
    this.x2 = random();
    this.y2 = random(yValues);
    this.xVelocity = .1;
    this.yVelocity = .1;
  }

  display() {
    fill(10, 20, 90);
    rect(this.x, this.y, this.size, this.size);
   // image(monster1, this.x, this.y, this.size);
  }
  
  display2(){
  fill(10, 20, 90);
  this.x2 += this.velocity;
  if (this.x2 > width){
    this.x2 = 0;
    this.y2 = random(yValues);
  }
  rect(this.x2, this.y2, 20, 20);
    
}
  
  display3(){
    noStroke();
    fill(30, 60, 80);
    rect(this.x, this.y, this.size, this.size);
  }

  /*
  collision() {
    if (collideRectCircle(this.x, this.y, this.size, this.size,
        monster1.x, monster1.y, monster1.size, monster1.size)) {
      lives -= 1;
      if (lives <= 0) {
        youLose();?
      }
    }
  }
  */
}

function youLose() {
  if(isGameOver = true){
  textSize(30);
  textFont("Lucida Console");
  textAlign(CENTER);
  fill('white');
  text(`You Lost!`, width/2, height/2);

  textSize(20);
  fill('white');
  text(`Press b To Restart`, width/2, height/2 + 50);
  }
}

function removeWalls(a, b) {
  var x = a.i - b.i;
  if (x === 1) {
    a.walls[3] = false;
    b.walls[1] = false;
  } else if (x === -1) {
    a.walls[1] = false;
    b.walls[3] = false;
  }

  var y = a.j - b.j;
  if (y === 1) {
    a.walls[0] = false;
    b.walls[0] = false;
  } else if (y === -1) {
    a.walls[2] = false;
    b.walls[0] = false;
  }
}


function move() {
  let x = 0;
  let y = 0;
  let xVelocity = 1;
  let yVelocity = 1;
  
  if (x > width - w) {
    xVelocity = -xVelocity;
  } else if (x < 0) {
    xVelocity = xVelocity;
  }
  
  if (y > height - h) {
    yVelocity = -yVelocity;
  } else if (y < 0) {
    yVelocity = yVelocity;
  }
  
  
  x += xVelocity; // x = x + xVelocity
  y += yVelocity;
}

function displayScores() {
  textSize(12);
  fill(255);
  textAlign(LEFT);
  // Display Lives
  textFont("Lucida Console");
  text(`Lives: `, 10, height - 10);
  // Display Score
  //text(`Score: ${score}`, 10, 40);
  /*if (gameIsOver) {
    textSize(20);
    textAlign(CENTER);
    text(`GAME OVER`, width/2, height/2);
    frogY = pfrogY;
  }*/
}

function lifeOne() {
  if (lives >= 1) {
    return true;
  } else if (lives < 1) {
    return false;
  }
}

function lifeTwo() {
  if (lives >= 2) {
    return true;
  } else if (lives < 2) {
    return false;
  }
}

function lifeThree() {
  if (lives >= 3) {
    return true;
  } else if (lives < 3) {
    return false;
  }
}

function player() {
  fill(198, 81, 100);
  stroke(3);
  circle(playerX, playerY, 25);
}

function end() {
  fill(0, 80, 80);
  rect(endX, endY, s, s);
}


function sceneOne() {
  background("black");
  fill("white");
  textSize(25);
  text("WayOut", 160, 200);
  text("Choose your level.", 100, 300);
  textSize(15);
  text("EASY", 60, 400);
  text("MEDIUM", 170, 400);
  text("HARD", 300, 400);
  image(e, 55, 410, 50, 50);
  image(m, 175, 410, 50, 50);
  image(h, 296, 410, 50, 50);
}

function reset() {
 grid=[];
    background("black");
  fill("white");
  textFont("Lucida Console");
  textSize(25);
  text("WayOut", 160, 200);
  text("Choose your level.", 85, 300);
  textSize(15);
  text("EASY", 60, 400);
  text("MEDIUM", 170, 400);
  text("HARD", 300, 400);
  image(e, 55, 410, 50, 50);
  image(m, 175, 410, 50, 50);
  image(h, 296, 410, 50, 50);
  playerX = 20;
  playerY = 20;
  lives = 3;
  time = 0;
    for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {

      var cll = new cell(i, j);
      grid.push(cll);
    }
  }
}

function handleTime(){
  time++;
  fill("white");
  textSize(15);
  text(`Time: ${time}`, 330, 20);
  if(isGameOver){
    time == time;
  }
}

