import {gsap} from "gsap";

let count = 0;

const loaderCounter = document.querySelector(".loader h1");

const ani = setInterval(() => {
  count++;
  loaderCounter.textContent = `${count}%`;
  if(count == 100){
    clearInterval(ani);
    maskingEff();
  }
}, .04);


function maskingEff(){
  let tl = gsap.timeline();

  tl.to(".loader",{
    y:"-100%",
    duration:1,
    ease:"Power2.inOut",
  }).from("#mainHead",{
    yPercent: 100,
    opacity:0,
    duration:1,
    ease:"Power2.inOut",
    
  })
    
}