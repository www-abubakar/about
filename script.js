// ==============================
// Loading Screen
// ==============================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1200);
});

// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior: "smooth"
        });

    });

});

// ==============================
// Navbar Shadow
// ==============================

window.addEventListener("scroll", () => {

const navbar=document.querySelector(".navbar");

if(window.scrollY>50){

navbar.style.background="rgba(5,8,22,.90)";
navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.4)";

}

else{

navbar.style.background="rgba(255,255,255,.05)";
navbar.style.boxShadow="none";

}

});

// ==============================
// Reveal Animation
// ==============================

const cards=document.querySelectorAll(".skill-card,.project-card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(80px)";

card.style.transition=".8s";

observer.observe(card);

});

// ==============================
// Typing Effect
// ==============================

const text="Frontend Web Developer";

const title=document.querySelector(".hero-left h2");

let i=0;

title.innerHTML="";

function type(){

if(i<text.length){

title.innerHTML+=text.charAt(i);

i++;

setTimeout(type,80);

}

}

type();

// ==============================
// Active Navbar Link
// ==============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});