let owlX;
let owlY;

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100, 100);

  owlX = width / 2;
  owlY = 150;
}

function draw() {
  let bgHue = (millis() / 50) % 360;
  background(bgHue, 60, 30);

  stroke(0, 0, 100);
  strokeWeight(random(1.5, 3));
  point(450, 50);
  point(480, 120);
  point(530, 150);
  point(550, 90);
  point(30, 40);
  point(80, 70);
  point(120, 20);

  noStroke();
  fill(60, 20, 100);
  let moonSize = 70 + sin(millis() * 0.002) * 5;
  circle(500, 80, moonSize);

  fill(30, 70, 50);
  
  let branchW = 400 + sin(millis() * 0.003) * 50;
  let branchH = 20 + cos(millis() * 0.003) * 10;
  let branchR = 10 + sin(millis() * 0.005) * 10;
  
  rect(300 - branchW / 2, 350 - branchH / 2, branchW, branchH, branchR);

  owlX += 2;

  if (owlX > width + 100) {
    owlX = -100;
  }

  let bobbing = sin(millis() * 0.005) * 20;

  push();
  translate(owlX, owlY + bobbing);

  pop();

  push();
  translate(owlX - 300, bobbing);

  stroke(0, 0, 20);
  strokeWeight(5);

  fill(20, 40, 60);
  rect(225, 150, 150, 180);

  fill(20, 60, 40);

  let wingFlap = sin(millis() * 0.01) * 20;

  quad(225, 160, 180, 200 - wingFlap, 180, 280 - wingFlap, 225, 270);
  quad(375, 160, 420, 200 - wingFlap, 420, 280 - wingFlap, 375, 270);

  noFill();
  strokeWeight(4);
  stroke(0);
  line(260, 320, 260, 335);
  line(280, 320, 280, 335);
  line(320, 320, 320, 335);
  line(340, 320, 340, 335);

  noStroke();
  fill(20, 20, 70);
  circle(300, 180, 120);

  fill(0, 0, 100);
  stroke(0);
  strokeWeight(2);
  circle(270, 170, 50);
  circle(330, 170, 50);

  noStroke();
  fill(0);

  if (frameCount % 120 < 10) {
    rect(250, 170, 40, 5);
    rect(310, 170, 40, 5);
  } else {
    circle(275, 175, 20);
    circle(325, 175, 20);
  }

  stroke(0, 0, 20);
  strokeWeight(5);
  fill(40, 80, 100);
  triangle(300, 190, 285, 210, 315, 210);

  pop();
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('flying_owl', 10);
  }
}