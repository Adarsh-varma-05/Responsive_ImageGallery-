// 🎯 1. FILTER BUTTON FUNCTIONALITY
const filterBtns = document.querySelectorAll(".filter-btn");
const images = document.querySelectorAll(".gallery .image");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active class from previous button
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    // Show/hide images based on filter
    images.forEach(img => {
      if (filter === "all" || img.classList.contains(filter)) {
        img.classList.remove("hide");
      } else {
        img.classList.add("hide");
      }
    });
  });
});

// 🔍 2. SEARCH FUNCTIONALITY
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  images.forEach(img => {
    const altText = img.querySelector("img").alt.toLowerCase();
    img.style.display = altText.includes(query) ? "block" : "none";
  });
});

// 💡 3. LIGHTBOX FUNCTIONALITY
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const downloadBtn = document.querySelector(".download-btn");

let currentIndex = 0;
const galleryImages = Array.from(document.querySelectorAll(".gallery img"));

// When clicking an image → open lightbox
galleryImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    openLightbox(index);
  });
});

function openLightbox(index) {
  lightbox.style.display = "flex";
  currentIndex = index;
  updateLightbox();
}

function updateLightbox() {
  const img = galleryImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxCaption.textContent = img.alt;
  downloadBtn.href = img.src; // Prepare download link
}

// Close button
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Next/Prev buttons
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  updateLightbox();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  updateLightbox();
});

// ⌨ Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % galleryImages.length;
      updateLightbox();
    } else if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      updateLightbox();
    } else if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  }
});
