// script.js

// ================= MENU =================



window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = "5";
  setTimeout(() => loader.style.display = "none", 500);
});

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.onclick = () => {
  navbar.classList.toggle("active");
};

// ================= POPUP ANIMATION =================

const popups = document.querySelectorAll(".popup");

window.addEventListener("scroll", () => {

  popups.forEach(popup => {

    const popupTop = popup.getBoundingClientRect().top;

    if(popupTop < window.innerHeight - 100){
      popup.classList.add("show");
    }

  });

});

// ================= COUNTER =================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText = `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter, 20);

    }else{
      counter.innerText = target;
    }

  };

  updateCounter();

});

// ================= CLOCK =================

function updateClock(){

  const now = new Date();

  const time = now.toLocaleTimeString();

  document.getElementById("clock").innerHTML = time;

}

setInterval(updateClock,1000);

// ================= AUTO CLOSE MENU =================

document.querySelectorAll(".navbar a").forEach(link => {

  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });

});

