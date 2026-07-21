/*
=========================================
 AIPL SEASON 2
 MAIN JAVASCRIPT
 VERSION 2.1
=========================================
*/


// =======================================
// MOBILE MENU
// =======================================


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");



if(menuBtn && navLinks){


menuBtn.addEventListener("click",()=>{


navLinks.classList.toggle("show");


});


}







// =======================================
// TOURNAMENT COUNTDOWN TIMER
// =======================================



const tournamentDate = new Date(
"July 25, 2026 08:00:00"
).getTime();





const countdownTimer = setInterval(()=>{


const now = new Date().getTime();


const distance = tournamentDate - now;




if(distance <= 0){


clearInterval(countdownTimer);


const elements = [

"days",
"hours",
"minutes",
"seconds"

];



elements.forEach(id=>{


const item=document.getElementById(id);


if(item){

item.innerHTML="00";

}


});


return;


}





const days = Math.floor(
distance /
(1000*60*60*24)
);



const hours = Math.floor(

(distance %
(1000*60*60*24))
/
(1000*60*60)

);





const minutes = Math.floor(

(distance %
(1000*60*60))
/
(1000*60)

);





const seconds = Math.floor(

(distance %
(1000*60))
/
1000

);





function updateTimer(id,value){


const element=document.getElementById(id);


if(element){

element.innerHTML=value;

}


}





updateTimer("days",days);

updateTimer("hours",hours);

updateTimer("minutes",minutes);

updateTimer("seconds",seconds);



},1000);

// =======================================
// SCROLL ANIMATION
// =======================================


const animatedCards = document.querySelectorAll(

".about-card, .team-card, .player-card, .fixture-card, .sponsor-card, .stat-card"

);





window.addEventListener("scroll",()=>{


animatedCards.forEach(card=>{


const position = card.getBoundingClientRect().top;


const screenHeight = window.innerHeight / 1.2;




if(position < screenHeight){


card.style.opacity="1";

card.style.transform="translateY(0)";


}



});


});








// =======================================
// HERO IMAGE SLIDER
// =======================================


const slides = document.querySelectorAll(".slide");


let currentSlide = 0;




if(slides.length > 1){



setInterval(()=>{


slides[currentSlide].classList.remove("active");



currentSlide++;



if(currentSlide >= slides.length){


currentSlide=0;


}



slides[currentSlide].classList.add("active");



},5000);



}








// =======================================
// CONTACT FORM
// =======================================


const contactForm = document.querySelector(".contact-form");





if(contactForm){


contactForm.addEventListener("submit",(e)=>{


e.preventDefault();



alert(

"Thank you for contacting AIPL Season 2. We will reply soon."

);



contactForm.reset();



});


}








// =======================================
// PAGE LOAD EFFECT
// =======================================


window.addEventListener("load",()=>{


document.body.style.opacity="1";


});








// =======================================
// CURRENT YEAR UPDATE
// =======================================


const yearElement = document.querySelector(".footer-bottom p");



if(yearElement){


const currentYear = new Date().getFullYear();


yearElement.innerHTML =

"© " + currentYear +

" Al Iqbal Premier League. All Rights Reserved.";



}