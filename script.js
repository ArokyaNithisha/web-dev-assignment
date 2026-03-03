// Sticky header
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
if (window.scrollY > 120) {
header.classList.add("sticky");
} else {
header.classList.remove("sticky");
}
});


// Carousel
const carousel = document.querySelector(".carousel");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

nextBtn.onclick = () => {
if (index < slides.length - 1) {
index++;
updateCarousel();
}
};

prevBtn.onclick = () => {
if (index > 0) {
index--;
updateCarousel();
}
};

function updateCarousel() {
const width = slides[0].clientWidth + 20;
carousel.style.transform = `translateX(-${index * width}px)`;
}


// Zoom preview
const zoomPreview = document.getElementById("zoomPreview");

slides.forEach(slide => {
slide.addEventListener("mouseenter", () => {
zoomPreview.style.display = "block";
zoomPreview.style.backgroundImage = `url(${slide.src})`;
});

slide.addEventListener("mouseleave", () => {
zoomPreview.style.display = "none";
});
});