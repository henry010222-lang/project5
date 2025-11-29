function setup() {
  createCanvas(600, 400); // 캔버스 크기 600 x 400으로 변경
  background('#F4F6F7'); // 밝은 회색 캔버스
  noLoop();
}

function draw() {
  // --- 모든 x좌표에 +100을 하여 중앙 정렬 ---

  // 캐릭터 뒷 배경 카드
  noStroke();
  fill('#D6EAF8'); // 하늘색 배경
  rect(200, 50, 200, 300);

  // --- 디테일한 의상 ---
  // 셔츠 몸통
  fill('#2980B9'); // 파란색 셔츠
  rect(250, 280, 100, 60);
  // 셔츠 카라 (삼각형을 이용해 입체감 표현)
  fill('#FFFFFF');
  triangle(280, 280, 320, 280, 300, 300); // 안쪽 카라
  fill('#2980B9');
  triangle(250, 280, 280, 280, 270, 310); // 왼쪽 바깥 카라
  triangle(350, 280, 320, 280, 330, 310); // 오른쪽 바깥 카라

  // 목
  fill('#FADCB9'); // 피부톤
  rect(285, 250, 30, 40);

  // --- 얼굴 ---
  stroke(40);
  strokeWeight(2.5);
  fill('#FADCB9');
  ellipse(300, 185, 150, 170);


  // --- 헤어스타일 ('뽀글머리' 스타일) ---
  noStroke();
  fill(0); // 머리색 검정

  // 여러 개의 원을 겹쳐서 곱슬머리 느낌을 표현
  circle(300, 120, 80); // 중앙 상단
  circle(250, 135, 70); // 왼쪽 상단
  circle(350, 135, 70); // 오른쪽 상단
  circle(225, 170, 60); // 왼쪽 귀 위
  circle(375, 170, 60); // 오른쪽 귀 위

  // --- 안경 (동그란 모양) ---
  noFill();
  stroke(10);
  strokeWeight(5);
  circle(262, 198, 65);
  circle(338, 198, 65);
  line(295, 198, 305, 198);

  // --- 생동감 있는 눈 ---
  fill(255);
  noStroke();
  ellipse(262, 195, 30, 20);
  ellipse(338, 195, 30, 20);
  fill(10);
  circle(262, 195, 12);
  circle(338, 195, 12);
  fill(255);
  circle(265, 192, 4);
  circle(341, 192, 4);

  // --- 코와 입 ---
  stroke(40);
  strokeWeight(2);
  line(300, 210, 300, 225);
  noFill();
  arc(300, 240, 30, 15, 0, PI);
}