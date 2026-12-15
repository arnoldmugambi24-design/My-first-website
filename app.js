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

  const savedKey="arnoldDealsSavedProducts";
  const readSaved=()=>{try{const v=JSON.parse(localStorage.getItem(savedKey)||"[]");return Array.isArray(v)?v:[]}catch(_){return[]}};
  const writeSaved=v=>{try{localStorage.setItem(savedKey,JSON.stringify(v));return true}catch(_){return false}};
  const updateSavedCount=()=>document.querySelectorAll("[data-saved-count]").forEach(el=>{const n=readSaved().length;el.textContent=String(n);el.hidden=n===0});
  cards.forEach(card=>{const link=card.querySelector(".product-button[href]");if(!link)return;const btn=document.createElement("button");btn.type="button";btn.className="save-deal";const sync=()=>{const yes=readSaved().some(x=>x.url===link.href);btn.textContent=yes?"✓ Saved":"＋ Save deal";btn.setAttribute("aria-pressed",String(yes))};btn.addEventListener("click",()=>{const list=readSaved();const yes=list.some(x=>x.url===link.href);const next=yes?list.filter(x=>x.url!==link.href):[...list,{name:card.querySelector("h3")?.textContent.trim()||"Product",url:link.href}];if(writeSaved(next)){sync();updateSavedCount()}});link.insertAdjacentElement("beforebegin",btn);sync()});
  const savedBox=document.getElementById("savedDeals");
  if(savedBox){const list=readSaved();if(!list.length){const p=document.createElement("p");p.className="saved-empty";p.textContent="No saved deals yet. Browse the shop and tap Save deal on a product.";savedBox.append(p)}else{list.forEach((item,index)=>{const row=document.createElement("article");row.className="saved-deal-card";const h=document.createElement("h3");h.textContent=item.name;const visit=document.createElement("a");visit.href=item.url;visit.target="_blank";visit.rel="noopener noreferrer sponsored";visit.className="product-button";visit.textContent="View on Kilimall ↗";const remove=document.createElement("button");remove.type="button";remove.className="save-deal";remove.textContent="Remove";remove.addEventListener("click",()=>{const next=readSaved().filter((_,i)=>i!==index);if(writeSaved(next))location.reload()});const actions=document.createElement("div");actions.className="saved-actions";actions.append(visit,remove);row.append(h,actions);savedBox.append(row)})}}
  updateSavedCount();

})();