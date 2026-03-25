 let slides = document.querySelectorAll(".bg-slider img");
let index = 0;

function changeSlide() {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

setInterval(changeSlide, 3000); // change every 3 seconds