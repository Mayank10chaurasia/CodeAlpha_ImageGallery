const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const buttons = document.querySelectorAll("#button button");

let allImages = Array.from(images);
let currentIndex = 0;

images.forEach((img) => {
  img.addEventListener("click", () => {
    const currentSrc = img.src;

    currentIndex = Array.from(images).findIndex(
      (item) => item.src === currentSrc
    );

    lightbox.style.display = "flex";
    lightboxImg.src = currentSrc;
  });
});

closeBtn.onclick = () => (lightbox.style.display = "none");

const updateLightboxImage = (index) => {
  currentIndex = (index + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
};

nextBtn.onclick = () => {
  updateLightboxImage(currentIndex + 1);
};

prevBtn.onclick = () => {
  updateLightboxImage(currentIndex - 1);
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    images.forEach((img) => {
      if (filter === "all" || img.classList.contains(filter)) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
});
