/**
 * directory.js — searchable card grid for every location in data.js.
 */
(function () {
  "use strict";

  const CN = window.CN;
  const els = CN.els;

  CN.renderDirectory = function (query) {
    const fn = CN.filterText(query);
    els.dirGrid.innerHTML = "";
    CN.LOCATIONS.filter(fn).forEach((loc) => {
      const card = document.createElement("article");
      card.className = "card";

      const url = CN.imageUrl(loc);
      if (url) {
        const img = document.createElement("img");
        img.className = "card__thumb";
        img.src = url;
        img.alt = "";
        img.loading = "lazy";
        card.appendChild(img);
      }

      const body = document.createElement("div");
      body.className = "card__body";

      const tag = document.createElement("p");
      tag.className = "card__tag";
      tag.textContent = CN.categoryLabel(loc.category);

      const h = document.createElement("h3");
      h.className = "card__title";
      h.textContent = loc.name;

      const p = document.createElement("p");
      p.className = "card__text";
      p.textContent = loc.description;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--primary";
      btn.textContent = "Open details";
      btn.addEventListener("click", () => {
        CN.openDetail(loc);
        CN.switchView("map");
      });

      body.append(tag, h, p, btn);
      card.appendChild(body);
      els.dirGrid.appendChild(card);
    });
  };

  els.dirSearch.addEventListener("input", () => CN.renderDirectory(els.dirSearch.value));
})();
