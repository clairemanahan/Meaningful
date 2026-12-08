let skeletonYValue = 85;
let owlClicked = false;
const skeleton = document.getElementById("skeleton");
const owls = document.querySelectorAll('.owls');
const signs = document.querySelectorAll('.signs');
const quotes = document.querySelectorAll('.quotes');
const gateOwl = document.getElementById("gate-owl");
const shroomsOwl = document.getElementById("shrooms-owl");
const angelsOwl = document.getElementById("angels-owl");
const graveyardOwl = document.getElementById("graveyard-owl");
const willowsOwl = document.getElementById("willows-owl");
const fountainOwl = document.getElementById("fountain-owl");
const farmOwl = document.getElementById("farm-owl");
const bridgeOwl = document.getElementById("bridge-owl");

// How do I add embed the p5??

window.addEventListener("keydown", (event) => {
    switch (event.key) {
        case 'ArrowDown':
            console.log(skeleton.style.bottom);
            skeletonYValue += 5;
            skeleton.style.top = skeletonYValue + "vh";
            document.getElementById("directionsBox").style.opacity = 0;
            document.getElementById("directions1").style.opacity = 0;
            document.getElementById("directions2").style.opacity = 0;
            console.log(skeletonYValue);
            break;
        case 'ArrowUp':
            console.log(skeleton.style.bottom);
            skeletonYValue -= 5;
            skeleton.style.top = skeletonYValue + "vh";
            document.getElementById("directionsBox").style.opacity = 0;
            document.getElementById("directions1").style.opacity = 0;
            document.getElementById("directions2").style.opacity = 0;
            console.log(skeletonYValue);
            if (skeletonYValue < 0) {
                toGate();
            }
            break;
    }});

owls.forEach((element) => {
    element.addEventListener('click', (event) => {
    console.log('owl clicked:', event.currentTarget);
    let owlClicked = true;
        if (owlClicked == true){
            document.querySelectorAll(".quotes").forEach((quote) => {
            quote.style.opacity = 1;
        });
       
        }})});

//     if (owlClicked == true){
//         document.getElementById("gate-quote").style.opacity = 1;
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 1){
//         document.getElementById("shrooms-quote").style.opacity = 1;
//         console.log("shrooms quote");
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 2){
//         document.getElementById("angels-quote").style.opacity = 1;
//         console.log("angels quote");
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 3){
//         document.getElementById("graveyard-quote").style.opacity = 1;
//         console.log("graveyard quote");
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 4){
//         document.getElementById("willows-quote").style.opacity = 1;
//         console.log("willows quote");
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 5){
//         document.getElementById("fountain-quote").style.opacity = 1;
//         console.log("fountain quote");
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 6){
//         document.getElementById("farm-quote").style.opacity = 1;
//         console.log("farm quote");
//     }
//     else if (owlClicked == true && Math.floor(Math.random() * 7) + 1 == 7){
//         document.getElementById("bridge-quote").style.opacity = 1;
//         console.log("bridge quote");
//     }
// });
// });



signs.forEach((element) => {
  element.addEventListener('click', (event) => {
    console.log('Clicked sign:', event.currentTarget);
    Math.floor(Math.random() * 7) + 1;
    transition();
    document.querySelectorAll(".quotes").forEach((quote) => {
        quote.style.opacity = 0;
    });
    if (Math.floor(Math.random() * 7) + 1 == 1){
        toShrooms();
    }
    else if (Math.floor(Math.random() * 7) + 1 == 2){
        toAngels();
    }
    else if (Math.floor(Math.random() * 7) + 1 == 3){
        toGraveyard();
    }
    else if (Math.floor(Math.random() * 7) + 1 == 4){
        toWillows();
    }
    else if (Math.floor(Math.random() * 7) + 1 == 5){
        toFountain();
    }
    else if (Math.floor(Math.random() * 7) + 1 == 6){
       toFarm();
    }
    else if (Math.floor(Math.random() * 7) + 1 == 7){
        toBridge();
    }
  });
});




// FUNCTIONS
function toGate(){
    document.getElementById("gate").style.left = "0vw";
    document.getElementById("dirt").style.left = "-100vw";
    console.log("gate");
};
function toShrooms(){
    document.getElementById("shrooms").style.left = "0vw";
    document.getElementById("angels").style.left = "-100vw";
    document.getElementById("graveyard").style.left = "-100vw";
    document.getElementById("willows").style.left = "-100vw";
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "-100vw";
    console.log("shrooms");
}
function toAngels(){
    document.getElementById("shrooms").style.left = "-100vw";
    document.getElementById("angels").style.left = "0vw";
    document.getElementById("graveyard").style.left = "-100vw";
    document.getElementById("willows").style.left = "-100vw";
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "-100vw";
    console.log("angels");
}
function toGraveyard(){
    document.getElementById("shrooms").style.left = "-100vw";
    document.getElementById("angels").style.left = "-100vw";
    document.getElementById("graveyard").style.left = "0vw";
    document.getElementById("willows").style.left = "-100vw";
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "-100vw";
    console.log("graveyard");
}
function toWillows(){
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "-100vw";
    document.getElementById("willows").style.left = "0vw";
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "-100vw";
    console.log("willows");
}
function toFountain(){
    document.getElementById("shrooms").style.left = "-100vw";
    document.getElementById("angels").style.left = "-100vw";
    document.getElementById("graveyard").style.left = "-100vw";
    document.getElementById("willows").style.left = "-100vw";
    document.getElementById("fountain").style.left = "0vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "-100vw";
    console.log("fountain");
}
function toFarm(){
    document.getElementById("shrooms").style.left = "-100vw";
    document.getElementById("angels").style.left = "-100vw";
    document.getElementById("graveyard").style.left = "-100vw";
    document.getElementById("willows").style.left = "-100vw";
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "0vw";
    document.getElementById("bridge").style.left = "-100vw";
    console.log("farm");
}
function toBridge(){
    document.getElementById("shrooms").style.left = "-100vw";
    document.getElementById("angels").style.left = "-100vw";
    document.getElementById("graveyard").style.left = "-100vw";
    document.getElementById("willows").style.left = "-100vw";
    document.getElementById("fountain").style.left = "-100vw";
    document.getElementById("farm").style.left = "-100vw";
    document.getElementById("bridge").style.left = "0vw";
    console.log("bridge");
}

function transition(){
    let gap=10;
    let cirNum = 40;
    let cirSize = 20;
    let angle=0;
    let ptNum=100;
    rectSize=600;
    BPM = 138;
    fpb = (60*60)/BPM;
    function setup() {
        createCanvas(windowWidth, windowHeight);
        angleMode(DEGREES);
      }
    fpsSum = 0;
    function draw() {
        background(0);
  
  noCursor();
  noStroke();
  fill('white');
  circle(mouseX,mouseY,5);
  
  push();
  translate(width/2,height/2);
  

  rotate(angle);
  angle = angle + map(mouseX, 0, width, -1,1);
  noFill();
  stroke('white');
  strokeWeight(1);
  
  div = map(mouseY,0,height,1,10);
  spacing = 10;
  rad = 30;
  for(let i=0; i<10;i++){
    rotate(angle);
    cirNum = map(mouseY,0,height,5,25);
    for(let i=0; i<cirNum; i++){
      c = map(i,0,cirNum,0,255);
      //console.log(c);
      G = map(sin(frameCount),-1,1,0,255);
      R = map(cos(frameCount/5),-1,1,0,255);
      if(i%2==0)
        stroke(c,G,R,c);
      else
        stroke(G,c,R,c);
      m=1;
      
      
      r1 = 1;
      r2 = fpb-1;
      count = frameCount%fpb;
      if (count>=r1 && count<r2){
        m = count/r2;
      } else
        m = 1;
      
      circle(spacing*i,spacing*i,rad+i*15*m);
      circle(-spacing*i,-spacing*i,rad+i*15*m);
    }
  }
   pop();
}};
// https://editor.p5js.org/colette-lee/sketches/BPd4L0HzD