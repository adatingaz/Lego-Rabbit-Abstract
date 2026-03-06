 // Assignment 01 -ADA TİNGAZ LEGO RABBIT ABSTRACT
 // I get help from ChatGPT for adding Studs and Seams parts.

let bodyW, bodyH;
let headW, headH;
let earH;

let studs = [];
let step = 12;

let bodyColor, earColor, noseColor, studColor, eyeColor;
let seamCount;

function setup() {
  createCanvas(600,600);
  noLoop();
  generate();
}

function draw() {
  background(0);
  translate(width/2, height/2+100);

  // BODY
  fill(bodyColor);
  stroke(210);        
  rect(-bodyW/2, -bodyH, bodyW, bodyH);

  // SEAMS 
  stroke(225);
  for(let i=1; i<seamCount; i++){
    let y = -bodyH + i*(bodyH/seamCount);
    line(-bodyW/2, y, bodyW/2, y);
  }

  // HEAD
  fill(bodyColor);
  stroke(210);
  rect(-headW/2, -bodyH-headH, headW, headH);

  // EARS
  fill(earColor);
  rect(-headW/2, -bodyH-headH-earH, step*2, earH);
  rect(headW/2-step*2, -bodyH-headH-earH, step*2, earH);

  // EYES
  noStroke();
  fill(eyeColor);
  rect(-20, -bodyH-headH/2, 10, 20);
  rect(10, -bodyH-headH/2, 10, 20);

  // NOSE
  fill(noseColor);
  rect(-5, -bodyH-headH/2+30, 10, 10);

  // STUDS (grid)
  for(let i=0; i<studs.length; i++){
    let s = studs[i];

    // stud base
    fill(studColor);
    rect(s.x, s.y, s.size, s.size);

    fill(255, 80);
    rect(s.x+2, s.y+2, s.size-4, s.size-4);
  }
}

function snap(v){
  return round(v/step)*step;
}

function generate(){

  // DIMENSIONS
  bodyW = snap(random(120,160));
  bodyH = snap(random(160,200));

  headW = snap(random(90,120));
  headH = snap(random(70,100));

  earH  = snap(random(100,150));

  seamCount = floor(random(5,9));

  // COLOURS
  bodyColor = color(random(235,100), random(235,255), random(235,255));
  earColor  = color(random(240,255), random(160,220), random(180,240));
  noseColor = color(random(240,255), random(120,180), random(150,200));
  studColor = color(random(200,230));
  eyeColor  = color(random(0,50));

  // STUDS
  studs = [];

  let cols = floor(bodyW/step) - 1;
  let rows = floor(bodyH/step) - 1;

  for(let y=0; y<rows; y++){
    for(let x=0; x<cols; x++){

      if(random() < 0.25){ 
        studs.push({
          x: -bodyW/2 + step/2 + x*step,
          y: -bodyH + step/2 + y*step,
          size: step*0.6
        });
      }

    }
  }
}

function mousePressed(){
  generate();
  redraw();
}