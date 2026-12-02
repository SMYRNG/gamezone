(function () {
  "use strict";

  const searchInput = document.getElementById("game-search");
  const cards = Array.from(document.querySelectorAll("[data-game-card]"));
  const categoryButtons = Array.from(document.querySelectorAll(".category-filter"));
  const resultCount = document.getElementById("game-results");
  const emptyMessage = document.getElementById("game-empty");

  if (!searchInput || cards.length === 0 || categoryButtons.length === 0 || !resultCount || !emptyMessage) {
    throw new Error("Game catalogue markup is incomplete.");
  }

  let activeCategory = "all";

  function filterGames() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach(function (card) {
      const title = card.dataset.title.toLocaleLowerCase();
      const matchesSearch = title.includes(query);
      const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
      const isVisible = matchesSearch && matchesCategory;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    resultCount.textContent = "Showing " + visibleCount + (visibleCount === 1 ? " game" : " games");
    emptyMessage.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", filterGames);

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.category;

      categoryButtons.forEach(function (categoryButton) {
        const isActive = categoryButton === button;
        categoryButton.classList.toggle("is-active", isActive);
        categoryButton.setAttribute("aria-pressed", String(isActive));
      });

      filterGames();
    });
  });
})();
