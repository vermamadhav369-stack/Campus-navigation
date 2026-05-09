/**
 * map.js — interactive campus map: layer filter, search highlight, click-to-open.
 */
(function () {
  "use strict";

  const CN = window.CN;
  const els = CN.els;

  CN.applyLayerToMap = function () {
    els.map.querySelectorAll(".map-cell[data-loc]").forEach((cell) => {
      const loc = CN.byId(cell.getAttribute("data-loc"));
      if (!loc) return;
      const show = CN.state.activeLayer === "all" || loc.category === CN.state.activeLayer;
      cell.classList.toggle("is-hidden-layer", !show);
    });
  };

  CN.highlightMapFor = function (loc) {
    els.map.querySelectorAll(".map-cell.is-highlight").forEach((c) => c.classList.remove("is-highlight"));
    if (!loc) return;
    const cell = els.map.querySelector(`[data-loc="${loc.id}"]`);
    if (cell) {
      cell.classList.add("is-highlight");
      cell.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  els.map.addEventListener("click", (e) => {
    const cell = e.target.closest(".map-cell[data-loc]");
    if (!cell) return;
    const loc = CN.byId(cell.getAttribute("data-loc"));
    if (loc) CN.openDetail(loc);
  });

  els.search.addEventListener("input", () => {
    const q = els.search.value;
    const fn = CN.filterText(q);
    els.map.querySelectorAll(".map-cell[data-loc]").forEach((cell) => {
      const loc = CN.byId(cell.getAttribute("data-loc"));
      const match = loc && fn(loc);
      cell.classList.toggle("is-highlight", Boolean(match && q.length >= 2));
    });
  });

  document.querySelectorAll("[data-layer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-layer]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      CN.state.activeLayer = btn.getAttribute("data-layer") || "all";
      CN.applyLayerToMap();
    });
  });
})();
