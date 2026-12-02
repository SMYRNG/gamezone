(function () {
  "use strict";

  const filterButtons = Array.from(document.querySelectorAll("[data-stream-category]"));
  const streamCards = Array.from(document.querySelectorAll("[data-stream-card]"));
  const resultCount = document.getElementById("stream-results");
  const emptyMessage = document.getElementById("streams-empty");
  const previewDialog = document.getElementById("stream-preview-dialog");
  const previewTitle = document.getElementById("stream-preview-title");
  const previewGame = document.getElementById("stream-preview-game");
  const previewViewers = document.getElementById("stream-preview-viewers");
  const closePreview = document.querySelector("[data-preview-close]");

  if (
    filterButtons.length === 0 ||
    streamCards.length === 0 ||
    !resultCount ||
    !emptyMessage ||
    !previewDialog ||
    typeof previewDialog.showModal !== "function" ||
    !previewTitle ||
    !previewGame ||
    !previewViewers ||
    !closePreview
  ) {
    throw new Error("Streams page controls are incomplete or unsupported.");
  }

  let activeCategory = "all";

  function filterStreams() {
    let visibleCount = 0;

    streamCards.forEach(function (card) {
      const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
      card.hidden = !matchesCategory;
      if (matchesCategory) visibleCount += 1;
    });

    resultCount.textContent = "Showing " + visibleCount + " demo " + (visibleCount === 1 ? "stream" : "streams");
    emptyMessage.hidden = visibleCount !== 0;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.streamCategory;

      filterButtons.forEach(function (filterButton) {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      filterStreams();
    });
  });

  document.querySelectorAll("[data-stream-preview]").forEach(function (button) {
    button.addEventListener("click", function () {
      previewTitle.textContent = button.dataset.streamer;
      previewGame.textContent = "Sample channel · " + button.dataset.game;
      previewViewers.textContent = button.dataset.viewers + " sample viewers";
      previewDialog.showModal();
    });
  });

  closePreview.addEventListener("click", function () {
    previewDialog.close();
  });

  previewDialog.addEventListener("click", function (event) {
    if (event.target === previewDialog) {
      previewDialog.close();
    }
  });
})();
