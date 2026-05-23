let clothes = [];
let draggingItem = null;

function setup() {
  createCanvas(800, 600);

  // Tank tops
  clothes.push(new Clothing("Tank Top", 80, 80, 80, 100, color(255, 100, 150), 360, 220));
  clothes.push(new Clothing("Tank Top", 180, 80, 80, 100, color(100, 255, 180), 360, 220));

  // Skirts
  clothes.push(new Clothing("Skirt", 80, 200, 130, 60, color(120, 180, 255), 355, 320));
  clothes.push(new Clothing("Skirt", 220, 200, 130, 60, color(255, 150, 200), 355, 320));

  // Hats
  clothes.push(new Clothing("Party Hat", 50, 340, 40, 60, color(255, 220, 80), 380, 85));
  clothes.push(new Clothing("Party Hat", 150, 340, 40, 60, color(100, 200, 255), 380, 85));
}

function draw() {
  background(240);
  drawDoll();

  for (let item of clothes) {
    item.show();
  }

  fill(0);
  textSize(18);
  textFont('Courier New');
  text("It's your birthday! Pick the perfect summer look.", 80, 40);
}

function drawDoll() {
  fill(255, 220, 190);
  ellipse(400, 140, 90, 90); // head
  rect(360, 190, 80, 160, 30); // body
  rect(310, 200, 45, 130, 20); // arms left
  rect(445, 200, 45, 130, 20); // arms right
  rect(365, 345, 30, 130, 20); // legs left
  rect(405, 345, 30, 130, 20); // legs right

  fill(0);
  ellipse(385, 135, 8, 8); // eyes
  ellipse(415, 135, 8, 8);
  arc(400, 155, 30, 20, 0, PI); // mouth
}

function mousePressed() {
  for (let i = clothes.length - 1; i >= 0; i--) {
    if (clothes[i].isMouseOver()) {
      draggingItem = clothes[i];
      clothes.splice(i, 1);
      clothes.push(draggingItem);
      draggingItem.offsetX = mouseX - draggingItem.x;
      draggingItem.offsetY = mouseY - draggingItem.y;
      break;
    }
  }
}

function mouseDragged() {
  if (draggingItem) {
    draggingItem.x = mouseX - draggingItem.offsetX;
    draggingItem.y = mouseY - draggingItem.offsetY;
  }
}

function mouseReleased() {
  if (draggingItem) {
    // Snap only if within 30 pixels of correct position
    let d = dist(
      draggingItem.x,
      draggingItem.y,
      draggingItem.snapX,
      draggingItem.snapY
    );
    if (d < 30) {
      draggingItem.x = draggingItem.snapX;
      draggingItem.y = draggingItem.snapY;
    }
    draggingItem = null;
  }
}

class Clothing {
  constructor(name, x, y, w, h, c, snapX, snapY) {
    this.name = name;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.c = c;
    this.snapX = snapX;
    this.snapY = snapY;
    this.offsetX = 0;
    this.offsetY = 0;
  }

  show() {
    fill(this.c);
    stroke(0);
    strokeWeight(2);

    if (this.name === "Tank Top") {
      rect(this.x, this.y, this.w, this.h, 10);
      rect(this.x + 5, this.y - 20, 15, 20, 5);
      rect(this.x + this.w - 20, this.y - 20, 15, 20, 5);
    } else if (this.name === "Skirt") {
      quad(this.x + 20, this.y, this.x + this.w - 20, this.y, this.x + this.w, this.y + this.h, this.x, this.y + this.h);
    } else if (this.name === "Party Hat") {
      triangle(this.x, this.y + this.h, this.x + this.w / 2, this.y, this.x + this.w, this.y + this.h);
    }

    noStroke();
    fill(0);
    textSize(14);
    text(this.name, this.x, this.y - 10);
  }

  isMouseOver() {
    return (
      mouseX > this.x &&
      mouseX < this.x + this.w &&
      mouseY > this.y &&
      mouseY < this.y + this.h
    );
  }
}