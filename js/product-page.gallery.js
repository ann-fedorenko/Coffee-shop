const productGallery = document.querySelector(".product-gallery");
const productGalleryMainImage = document.querySelector(".product-gallery__main-image");
const productGalleryThumbnails = document.querySelectorAll(".product-gallery__thumbnail");
const prevGalleryButton = document.querySelector(".product-gallery__nav-button--prev");
const nextGalleryButton = document.querySelector(".product-gallery__nav-button:not(.product-gallery__nav-button--prev)");

const recommendedSlider = document.querySelector(".products-ymal");
const recommendedTrack = recommendedSlider?.querySelector(".products-ymal__list");
const recommendedItems = recommendedSlider ? Array.from(recommendedSlider.querySelectorAll(".products-ymal__item")) : [];
const recommendedPrevButton = recommendedSlider?.querySelector(".products-ymal__nav-button--prev");
const recommendedNextButton = recommendedSlider?.querySelector(".products-ymal__nav-button--next");
const recommendedDots = recommendedSlider?.querySelector(".products-ymal__dots");

const galleryImages = [
  {
    src: "img/ethiopian-sunrise-pack.jpg",
    alt: "Ethiopian Sunrise Pack",
  },
  {
    src: "img/guatemalan-mist-pack.jpg",
    alt: "Guatemalan Mist Pack",
  },
  {
    src: "img/colambian-gold-pack.jpg",
    alt: "Colombian Gold Pack",
  },
  {
    src: "img/brazilia-velvet-pack.jpg",
    alt: "Brazilian Velvet Pack",
  },
];

let galleryIndex = 0;
let recommendedPage = 0;
let recommendedPages = 1;

function updateGalleryImage() {
  if (!productGalleryMainImage) return;
  const image = galleryImages[galleryIndex] || galleryImages[0];
  productGalleryMainImage.src = image.src;
  productGalleryMainImage.alt = image.alt;

  productGalleryThumbnails.forEach((thumbnail, index) => {
    thumbnail.classList.toggle("product-gallery__thumbnail--selected", index === galleryIndex);
  });
}

function initGalleryNavigation() {
  if (!productGallery) return;

  if (productGalleryThumbnails.length) {
    productGalleryThumbnails.forEach((thumbnail, index) => {
      thumbnail.addEventListener("click", () => {
        galleryIndex = index % galleryImages.length;
        updateGalleryImage();
      });
    });
  }

  prevGalleryButton?.addEventListener("click", () => {
    galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
    updateGalleryImage();
  });

  nextGalleryButton?.addEventListener("click", () => {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    updateGalleryImage();
  });

  updateGalleryImage();
}

function updateRecommendedSlider() {
  if (!recommendedTrack || !recommendedSlider) return;

  const width = window.innerWidth;
  const isDesktop = width >= 1000;

  if (isDesktop) {
    recommendedTrack.style.transform = "translateX(0)";
    if (recommendedPrevButton) recommendedPrevButton.style.display = "none";
    if (recommendedNextButton) recommendedNextButton.style.display = "none";
    if (recommendedDots) recommendedDots.style.display = "none";
    return;
  }

  if (recommendedPrevButton) recommendedPrevButton.style.display = "inline-flex";
  if (recommendedNextButton) recommendedNextButton.style.display = "inline-flex";
  if (recommendedDots) recommendedDots.style.display = "flex";

  if (recommendedPages <= 1) {
    recommendedTrack.style.transform = "translateX(0)";
    if (recommendedPrevButton) recommendedPrevButton.disabled = true;
    if (recommendedNextButton) recommendedNextButton.disabled = true;
    return;
  }

  recommendedTrack.style.transform = `translateX(-${recommendedPage * 100}%)`;

  recommendedSlider.querySelectorAll(".products-ymal__pagination-dot").forEach((dot, index) => {
    dot.classList.toggle("pagination-dot--active", index === recommendedPage);
  });

  if (recommendedPrevButton) recommendedPrevButton.disabled = recommendedPage === 0;
  if (recommendedNextButton) recommendedNextButton.disabled = recommendedPage === recommendedPages - 1;
}

function buildRecommendedDots() {
  if (!recommendedDots) return;
  recommendedDots.innerHTML = "";
  for (let i = 0; i < recommendedPages; i += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "pagination-dot products-ymal__pagination-dot";
    dot.setAttribute("aria-label", `Перейти до сторінки ${i + 1}`);
    dot.addEventListener("click", () => {
      recommendedPage = i;
      updateRecommendedSlider();
    });
    recommendedDots.append(dot);
  }
}

function calculateRecommendedPages() {
  if (!recommendedSlider || !recommendedItems.length || !recommendedTrack || !recommendedDots) return;

  const width = window.innerWidth;
  const itemsPerPage = width >= 1000 ? 4 : width >= 480 ? 2 : 1;
  recommendedPages = Math.max(1, Math.ceil(recommendedItems.length / itemsPerPage));
  recommendedPage = Math.min(recommendedPage, recommendedPages - 1);

  buildRecommendedDots();
  updateRecommendedSlider();
}

function initRecommendedSlider() {
  if (!recommendedSlider || !recommendedTrack || !recommendedItems.length) return;
  if (!recommendedPrevButton || !recommendedNextButton || !recommendedDots) return;

  recommendedPrevButton.addEventListener("click", () => {
    recommendedPage = Math.max(0, recommendedPage - 1);
    updateRecommendedSlider();
  });

  recommendedNextButton.addEventListener("click", () => {
    recommendedPage = Math.min(recommendedPages - 1, recommendedPage + 1);
    updateRecommendedSlider();
  });

  calculateRecommendedPages();
  window.addEventListener("resize", calculateRecommendedPages);
}

if (document.readyState !== "loading") {
  initGalleryNavigation();
  initRecommendedSlider();
} else {
  document.addEventListener("DOMContentLoaded", () => {
    initGalleryNavigation();
    initRecommendedSlider();
  });
}
