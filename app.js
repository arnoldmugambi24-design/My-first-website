(function () {
  "use strict";
  const search = document.getElementById("productSearch");
  const cards = Array.from(document.querySelectorAll(".product-card"));
  const filters = Array.from(document.querySelectorAll("[data-filter]"));
  const message = document.getElementById("searchMessage");
  const count = document.getElementById("listingCount");
  const empty = document.getElementById("emptyState");
  let activeFilter = "all";

  function updateProducts() {
    const term = search ? search.value.trim().toLowerCase() : "";
    let visible = 0;
    cards.forEach(function (card) {
      const matchesText = (card.textContent + " " + (card.dataset.name || "")).toLowerCase().includes(term);
      const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = visible + (visible === 1 ? " product" : " products");
    if (empty) empty.hidden = visible !== 0;
    if (message) message.textContent = term ? visible + (visible === 1 ? " matching product" : " matching products") : "";
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.dataset.filter || "all";
      filters.forEach(function (item) {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", selected ? "true" : "false");
      });
      updateProducts();
    });
  });

  document.querySelectorAll("[data-category-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      const category = link.dataset.categoryLink;
      if (category === "electronics" || category === "beauty") {
        activeFilter = category;
        filters.forEach(function (item) {
          const selected = item.dataset.filter === category;
          item.classList.toggle("active", selected);
          item.setAttribute("aria-pressed", selected ? "true" : "false");
        });
        if (search) search.value = "";
        updateProducts();
      } else {
        activeFilter = "all";
        filters.forEach(function (item) {
          const selected = item.dataset.filter === "all";
          item.classList.toggle("active", selected);
          item.setAttribute("aria-pressed", selected ? "true" : "false");
        });
        updateProducts();
      }
    });
  });

  if (search) {
    search.addEventListener("input", updateProducts);
    document.addEventListener("keydown", function (event) {
      if (event.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        event.preventDefault();
        search.focus();
      }
      if (event.key === "Escape" && document.activeElement === search) {
        search.value = "";
        updateProducts();
        search.blur();
      }
    });
  }
  updateProducts();
})();