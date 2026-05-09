/**
 * modal.js — detail dialog: open/close, show photo (or placeholder), render route steps.
 */
(function () {
  "use strict";

  const CN = window.CN;
  const els = CN.els;

  CN.openDetail = function (loc) {
    if (!loc) return;
    CN.state.selectedId = loc.id;
    CN.state.routeTargetId = loc.id;

    els.detailCategory.textContent = CN.categoryLabel(loc.category);
    els.detailTitle.textContent = loc.name;
    els.detailDesc.textContent = loc.description;
    els.routePanel.hidden = true;
    els.routeSteps.innerHTML = "";

    els.detailMedia.innerHTML = "";
    const url = CN.imageUrl(loc);
    if (url) {
      const img = document.createElement("img");
      img.src = url;
      img.alt = `Photo: ${loc.name}`;
      img.loading = "lazy";
      els.detailMedia.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "map-preview";
      ph.style.cssText =
        "display:flex;align-items:center;justify-content:center;min-height:200px;padding:24px;";
      ph.textContent =
        "Photo will be added later — this place is on the official campus plan; use the steps below to reach it.";
      els.detailMedia.appendChild(ph);
    }

    if (typeof els.modal.showModal === "function") els.modal.showModal();
    else els.modal.setAttribute("open", "");
  };

  CN.closeDetail = function () {
    if (typeof els.modal.close === "function") els.modal.close();
    else els.modal.removeAttribute("open");
  };

  CN.showRouteFor = function (loc) {
    const steps = CN.buildRouteSteps(loc);
    els.routeSteps.innerHTML = "";
    steps.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      els.routeSteps.appendChild(li);
    });
    els.routePanel.hidden = false;
  };

  els.detailClose.addEventListener("click", CN.closeDetail);

  els.detailRoute.addEventListener("click", () => {
    const loc = CN.byId(CN.state.selectedId);
    if (loc) CN.showRouteFor(loc);
  });

  els.detailMapFocus.addEventListener("click", () => {
    const loc = CN.byId(CN.state.selectedId);
    CN.closeDetail();
    CN.switchView("map");
    CN.highlightMapFor(loc);
  });

  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) CN.closeDetail();
  });
})();
