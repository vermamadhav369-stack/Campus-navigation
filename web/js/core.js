/**
 * core.js — shared namespace, DOM references, mutable UI state, and tiny helpers.
 * All other modules attach themselves to `window.CN` so the load order in index.html stays simple.
 */
(function () {
  "use strict";

  const CN = (window.CN = window.CN || {});

  CN.LOCATIONS = window.CAMPUS_LOCATIONS || [];
  CN.QUICK = window.CAMPUS_QUICK || [];

  CN.state = {
    activeLayer: "all",
    sidebarFilter: "all",
    selectedId: null,
    routeTargetId: null,
  };

  CN.els = {
    search: document.getElementById("global-search"),
    dirSearch: document.getElementById("directory-search"),
    map: document.getElementById("campus-map"),
    quick: document.getElementById("quick-access"),
    deptLinks: document.getElementById("dept-links"),
    dirGrid: document.getElementById("directory-grid"),
    facilitiesPreview: document.getElementById("facilities-map-preview"),
    modal: document.getElementById("detail-modal"),
    detailMedia: document.getElementById("detail-media"),
    detailCategory: document.getElementById("detail-category"),
    detailTitle: document.getElementById("detail-title"),
    detailDesc: document.getElementById("detail-desc"),
    detailClose: document.getElementById("detail-close"),
    detailRoute: document.getElementById("detail-route"),
    detailMapFocus: document.getElementById("detail-map-focus"),
    routePanel: document.getElementById("route-panel"),
    routeSteps: document.getElementById("route-steps"),
    btnStartRoute: document.getElementById("btn-start-route"),
    openCampusMap: document.getElementById("open-campus-map"),
  };

  CN.imageUrl = function (loc) {
    if (!loc || !loc.folder || !loc.file) return null;
    return encodeURI(["..", "Campus Photos", loc.folder, loc.file].join("/"));
  };

  CN.byId = function (id) {
    return CN.LOCATIONS.find((l) => l.id === id);
  };

  CN.categoryLabel = function (cat) {
    if (cat === "academic") return "Core academic";
    if (cat === "administration") return "Administration";
    if (cat === "recreation") return "Recreation & facilities";
    return cat;
  };

  CN.filterText = function (q) {
    const s = (q || "").trim().toLowerCase();
    return function (loc) {
      if (!s) return true;
      return (
        loc.name.toLowerCase().includes(s) ||
        (loc.shortLabel && loc.shortLabel.toLowerCase().includes(s)) ||
        (loc.description && loc.description.toLowerCase().includes(s))
      );
    };
  };
})();
