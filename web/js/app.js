/**
 * app.js — bootstrap. All the heavy lifting lives in the per-feature modules.
 * Load order in index.html: data.js → core.js → graph.js → modal.js → map.js
 *                          → sidebar.js → directory.js → views.js → app.js
 */
(function () {
  "use strict";

  const CN = window.CN;
  CN.renderQuick();
  CN.renderDeptLinks();
  CN.renderDirectory("");
  CN.applyLayerToMap();
  CN.onHash();
})();
