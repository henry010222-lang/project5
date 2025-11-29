let charX, charY;
let shirtColor;
let isHeartEyes = false;

function setup() {
  createCanvas(600, 400);

  charX = width / 2;
  charY = height / 2;

  shirtColor = color(41, 128, 185);
}

function draw() {
  background('#F4F6F7');

  if (keyIsPressed) {
    if (keyCode === LEFT_ARROW) {
      charX -= 3;
    } else if (keyCode === RIGHT_ARROW) {
      charX += 3;
    } else if (keyCode === UP_ARROW) {
      charY -= 3;
    } else if (keyCode === DOWN_ARROW) {
      charY += 3;
    }
  }

  charX = constrain(charX, 100, width - 100);
  charY = constrain(charY, 150, height - 100);

  noStroke();
  fill('#D6EAF8');
  rect(charX - 100, charY - 135, 200, 300);

  fill(shirtColor);
  rect(charX - 50, charY + 95, 100, 60);
  fill('#FFFFFF');
  triangle(charX - 20, charY + 95, charX + 20, charY + 95, charX, charY + 115);
  fill(shirtColor);
  triangle(charX - 50, charY + 95, charX - 20, charY + 95, charX - 30, charY + 125);
  triangle(charX + 50, charY + 95, charX + 20, charY + 95, charX + 30, charY + 125);

  fill('#FADCB9');
  rect(charX - 15, charY + 65, 30, 40);

  stroke(40);
  strokeWeight(2.5);
  fill('#FADCB9');
  ellipse(charX, charY, 150, 170);

  noStroke();
  fill(0);
  circle(charX, charY - 65, 80);
  circle(charX - 50, charY - 50, 70);
  circle(charX + 50, charY - 50, 70);
  circle(charX - 75, charY - 15, 60);
  circle(charX + 75, charY - 15, 60);

  noFill();
  stroke(10);
  strokeWeight(5);
  circle(charX - 38, charY + 13, 65);
  circle(charX + 38, charY + 13, 65);

  if (mouseIsPressed) {
    noFill();
    stroke(10);
    strokeWeight(2.5);
    arc(charX + 38, charY + 10, 30, 20, 0, PI);

    fill(255);
    noStroke();
    ellipse(charX - 38, charY + 10, 30, 20);
    fill(10);
    circle(charX - 38, charY + 10, 12);
    fill(255);
    circle(charX - 35, charY + 7, 4);

  } else {
    if (isHeartEyes) {
      noStroke();
      fill(255, 0, 0);
      triangle(charX - 38, charY + 20, charX - 53, charY + 5, charX - 23, charY + 5);
      circle(charX - 45.5, charY + 5, 15);
      circle(charX - 30.5, charY + 5, 15);
      triangle(charX + 38, charY + 20, charX + 23, charY + 5, charX + 53, charY + 5);
      circle(charX + 30.5, charY + 5, 15);
      circle(charX + 45.5, charY + 5, 15);
    } else {
      fill(255);
      noStroke();
      ellipse(charX - 38, charY + 10, 30, 20);
      ellipse(charX + 38, charY + 10, 30, 20);

      let pupilX1 = map(mouseX, 0, width, charX - 43, charX - 33);
      let pupilY1 = map(mouseY, 0, height, charY + 5, charY + 15);
      let pupilX2 = map(mouseX, 0, width, charX + 33, charX + 43);
      let pupilY2 = map(mouseY, 0, height, charY + 5, charY + 15);

      fill(10);
      circle(pupilX1, pupilY1, 12);
      circle(pupilX2, pupilY2, 12);

      fill(255);
      circle(pupilX1 + 3, pupilY1 - 3, 4);
      circle(pupilX2 + 3, pupilY2 - 3, 4);
    }
  }

  stroke(40);
  strokeWeight(2);
  line(charX, charY + 25, charX, charY + 40);
  noFill();
  arc(charX, charY + 55, 30, 15, 0, PI);
}

function keyPressed() {
  if (key === 'c' || key === 'C') {
    shirtColor = color(random(255), random(255), random(255));
  }

  if (key === ' ') {
    isHeartEyes = !isHeartEyes;
  }

  if (key === 's' || key === 'S') {
    saveGif('myInteractiveCaricature', 10);
  }
}