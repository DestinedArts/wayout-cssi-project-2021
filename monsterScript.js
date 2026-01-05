class Monster {
  constructor(x, y) {
    this.size = w;
    this.x = random(xValues);
    this.y = random(yValues);
    this.velocity = 10;
    this.x2 = 0;
    this.y2 = 0;
    this.xVelocity = 1;
    this.yVelocity = 1;
  }

  display() {
    fill(10, 20, 90);
    rect(this.x, this.y, this.size, this.size);
   // image(monster1, this.x, this.y, this.size);
  }
  
  display2(){
  
  if (this.x2 > width - w) {
    this.xVelocity = -this.xVelocity;
  } else if (this.x2 < 0) {
    this.xVelocity = this.xVelocity;
  }
  
  if (this.y2 > height - w) {
    this.yVelocity = -this.yVelocity;
  } else if (y < 0) {
    this.yVelocity = this.yVelocity;
  }
  
  
  this.x2 += xVelocity; // x = x + xVelocity
  this.y2 += yVelocity;
    
  fill(10, 20, 90);
  rect(this.x2, this.y2, this.size, this.size);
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
  isGameOver = true;
  textSize(30);
  textAlign(CENTER);
  fill('white');
  text(`You Lost!`, width/2, height/2);

  textSize(20);
  fill('white');
  text(`Press b To Restart`, width/2, height/2 + 50);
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
