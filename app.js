let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "purple", "red", "green"]

let started = false;
let level = 0;

let h2 = document.querySelector("h2");


document.addEventListener("keypress", function(){
    if(started == false){
        console.log("Game is started");
        started = true;

        levelUp();
    }
});

function btnFlash(btn){
 btn.classList.add("flash");
 setTimeout(function(){
    btn.classList.remove("flash");
 },1000);
}

function levelUp(){
  level++;
  h2.innerText = `level ${level}`;
// random btn
 
 let randomIdx = Math.floor(Math.random()*3);
 let randomColor = btns[randomIdx];
 let randBtn = document.querySelector(`.${randomColor}`)
  btnFlash(randBtn);
}