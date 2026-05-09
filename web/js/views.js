/**
 * views.js — top-nav switcher, hash routing, facilities preview, secondary buttons.
 */
(function () {
  "use strict";

  const CN = window.CN;
  const els = CN.els;
  const ALLOWED_VIEWS = ["map", "directory", "facilities", "emergency"];

  CN.switchView = function (name) {
    document.querySelectorAll(".view").forEach((v) => {
      const match = v.dataset.view === name;
      v.classList.toggle("is-visible", match);
      v.hidden = !match;
    });
    document.querySelectorAll("[data-nav]").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === name);
    });
    if (name === "facilities") CN.setupFacilitiesPreview();
    if (name === "directory") CN.renderDirectory(els.dirSearch.value);
    window.location.hash = name;
  };

  CN.setupFacilitiesPreview = function () {
    const mapLoc = CN.byId("college-map");
    if (!mapLoc || els.facilitiesPreview.querySelector("img")) return;
    els.facilitiesPreview.innerHTML = "";
    const url = CN.imageUrl(mapLoc);
    if (!url) return;
    const img = document.createElement("img");
    img.src = url;
    img.alt = "Official campus map";
    img.style.width = "100%";
    img.style.height = "auto";
    els.facilitiesPreview.appendChild(img);
  };

  CN.onHash = function () {
    const h = (window.location.hash || "#map").slice(1);
    CN.switchView(ALLOWED_VIEWS.includes(h) ? h : "map");
  };

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const id = el.getAttribute("data-nav");
      if (!id) return;
      if (el.getAttribute("href")?.startsWith("#")) e.preventDefault();
      CN.switchView(id);
    });
  });

  if (els.openCampusMap) {
    els.openCampusMap.addEventListener("click", () => {
      const url = CN.imageUrl(CN.byId("college-map"));
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  if (els.btnStartRoute) {
    els.btnStartRoute.addEventListener("click", () => {
      const target = CN.byId(CN.state.routeTargetId) || CN.byId(CN.state.selectedId);
      if (target) {
        CN.openDetail(target);
        CN.showRouteFor(target);
      }
    });
  }

  window.addEventListener("hashchange", CN.onHash);
})();
