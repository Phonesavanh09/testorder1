let index = 0;
const slides = document.getElementById("slides");
const total = slides.children.length;

function showSlide() {
  slides.style.transform = `translateX(${-index * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % total;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + total) % total;
  showSlide();
}

// รองรับปัดบนมือถือ
let startX = 0;
slides.addEventListener("touchstart", e => startX = e.touches[0].clientX);
slides.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextSlide();
  if (endX - startX > 50) prevSlide();
});