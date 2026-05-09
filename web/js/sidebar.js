/**
 * sidebar.js — quick-access list + department links + category chip filter.
 */
(function () {
  "use strict";

  const CN = window.CN;
  const els = CN.els;

  CN.renderQuick = function () {
    els.quick.innerHTML = "";
    CN.QUICK.forEach((q) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = q.name;
      btn.addEventListener("click", () => {
        const loc = CN.byId(q.id) || {
          id: q.id,
          name: q.name,
          description: "Campus landmark — follow the walking route from the Main Gate.",
          category: q.id === "student-cafe" ? "recreation" : "administration",
          routeNode: q.routeNode,
        };
        if (!loc.routeNode) loc.routeNode = "main-gate";
        CN.openDetail(loc);
        CN.showRouteFor(loc);
      });
      li.appendChild(btn);
      els.quick.appendChild(li);
    });
  };

  CN.renderDeptLinks = function () {
    els.deptLinks.innerHTML = "";
    const groups = ["Science", "Arts & Humanities", "Administration", "Facilities"];
    const seen = new Set();
    CN.LOCATIONS.filter((l) => l.sidebar && groups.includes(l.sidebar))
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((loc) => {
        if (seen.has(loc.id)) return;
        seen.add(loc.id);
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = loc.name;
        btn.dataset.sidebar = loc.sidebar;
        btn.addEventListener("click", () => CN.openDetail(loc));
        li.appendChild(btn);
        els.deptLinks.appendChild(li);
      });
    CN.syncSidebarDim();
  };

  CN.syncSidebarDim = function () {
    els.deptLinks.querySelectorAll("li").forEach((li) => {
      const btn = li.querySelector("button");
      const sb = btn && btn.dataset.sidebar;
      const f = CN.state.sidebarFilter;
      const ok =
        f === "all" ||
        (f === "Science" && sb === "Science") ||
        (f === "Arts & Humanities" && sb === "Arts & Humanities") ||
        (f === "Administration" && sb === "Administration");
      li.classList.toggle("is-dimmed", !ok);
    });
  };

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      CN.state.sidebarFilter = btn.getAttribute("data-filter") || "all";
      CN.syncSidebarDim();
    });
  });
})();
