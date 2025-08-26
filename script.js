const canetteImg = document.getElementById("canette");

const images = [
  "https://i.postimg.cc/15Gmr5V7/t-l-charger-4.jpg",
  "https://i.postimg.cc/Z5jJX7cr/t-l-charger-3.jpg",
  "https://i.postimg.cc/g0JGpVS1/t-l-charger-2.jpg",
   "https://i.postimg.cc/k4xL8DB7/t-l-charger.jpg"
];

let index = 0;

setInterval(() => {
  index = (index + 1) % images.length;
  canetteImg.style.opacity = 0;

  setTimeout(() => {
    canetteImg.src = images[index];
    canetteImg.style.opacity = 1;
  }, 500);
}, 2000); // change toutes les 2 secondes
const rainbowBtn = document.getElementById("rainbow-btn");

rainbowBtn.addEventListener("click", () => {
  document.body.classList.toggle("rainbow");
});
