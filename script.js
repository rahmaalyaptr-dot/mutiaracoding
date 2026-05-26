/* ========================= */
/* FILE : script.js */
/* ========================= */
// NAVBAR EFFECT
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
if(window.scrollY > 50){
header.style.background = "#050816";
}else{
header.style.background = "rgba(0,0,0,0.3)";
}
});
// TYPING EFFECT
const texts = [
"Climber",
"student",
"singer",
"desain creative"];
let index = 0;
let charIndex = 0;
const typing = document.getElementById("typing");
function typeEffect(){
if(charIndex < texts[index].length){
typing.innerHTML += texts[index].charAt(charIndex);
charIndex++;
setTimeout(typeEffect,100);
}else{
setTimeout(eraseEffect,1500);
}
}
function eraseEffect(){
if(charIndex > 0){
typing.innerHTML = texts[index].substring(0,charIndex-1);charIndex--;
setTimeout(eraseEffect,50);
}else{
index++;
if(index >= texts.length){
index = 0;
}
setTimeout(typeEffect,300);
}
}
typeEffect();
// SCROLL REVEAL
const reveals = document.querySelectorAll(
".hero-text, .hero-image, .about-image, .about-text, .service-card, .skill, .contact-box"
);
function revealOnScroll(){
reveals.forEach(element => {const windowHeight = window.innerHeight;
const revealTop = element.getBoundingClientRect().top;
if(revealTop < windowHeight - 100){
element.classList.add("show");
}
});
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
// PARALLAX
window.addEventListener("scroll", () => {
const scroll = window.scrollY;
document.querySelector(".hero-image").style.transform =
`translateY(${scroll * 0.08}px)`;
});
console.log("Portfolio Loaded �");