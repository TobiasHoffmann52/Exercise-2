let farve = [];
function setup() {
  createCanvas(500, 500);
for (let x = 0; x < 30; x += 1) {
    farve[x] = random(50, 150);
  }
  
}

function draw() {
  clear();
  noStroke();
  background(100);
  fill(farve[0], farve[1], farve[2]);
  ellipse(250, 150, 150, 250);

  fill(farve[3], farve[4], farve[5]);
  ellipse(250, 150, 250, 150);

  fill(farve[6], farve[7], farve[8]);
  ellipse(250, 300, 430, 280);
  fill(farve[9], farve[10], farve[11]);
  ellipse(250, 300, 400, 250);

  fill(100);
  rect(0, 300, 300, 150);
  ellipse(250, 250, 200, 200);

  fill(farve[12], farve[13], farve[14]);
  rect(mouseX-170/2, mouseY-170/2, 170, 170, 20);
  fill(farve[15], farve[16], farve[17]);
  rect(mouseX-150/2, mouseY-150/2, 150, 150, 20);
}


function mouseClicked(){
for (let x = 0; x < 30; x += 1) {
    farve[x] = random(50, 150);
  }


}
