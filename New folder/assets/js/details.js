(function () {
  "use strict";

  const galleryItems = Array.from(document.querySelectorAll("[data-gallery-image]"));
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = document.querySelector("[data-lightbox-close]");
  const previousButton = document.querySelector("[data-lightbox-previous]");
  const nextButton = document.querySelector("[data-lightbox-next]");

  if (
    galleryItems.length === 0 ||
    !lightbox ||
    typeof lightbox.showModal !== "function" ||
    !lightboxImage ||
    !lightboxCaption ||
    !closeButton ||
    !previousButton ||
    !nextButton
  ) {
    throw new Error("Details gallery markup is incomplete or unsupported.");
  }

  let activeIndex = 0;

  function showImage(index) {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    lightboxImage.src = item.dataset.galleryImage;
    lightboxImage.alt = item.dataset.galleryAlt;
    lightboxCaption.textContent = item.dataset.galleryCaption;
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function () {
      showImage(index);
      lightbox.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    lightbox.close();
  });

  previousButton.addEventListener("click", function () {
    showImage(activeIndex - 1);
  });

  nextButton.addEventListener("click", function () {
    showImage(activeIndex + 1);
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      showImage(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      showImage(activeIndex + 1);
    }
  });
})();
