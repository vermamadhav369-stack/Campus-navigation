/**
 * graph.js — campus walking graph + step-by-step route generator.
 *
 * Walking graph aligned with the official floor plan:
 * MAIN GATE (bottom centre) → central spine (between Basketball Court & Garden) →
 * central hub (Political Science / Proctorial / four-way) → wings (Physics, Math & CS,
 * Library–Kalangan–Chemistry, Commerce–Dean, admin stack via Gate 2),
 * plus Gate 3 / west perimeter.
 */
(function () {
  "use strict";

  const CN = (window.CN = window.CN || {});

  CN.ROUTING_GRAPH = {
    "main-gate": ["spine-south", "south-academic-row", "west-perimeter"],
    "spine-south": ["main-gate", "spine-center", "south-academic-row"],
    "spine-center": ["spine-south", "spine-north", "basketball-arena", "garden-east"],
    "spine-north": ["spine-center", "central-hub"],
    "central-hub": [
      "spine-north",
      "physics-wing",
      "math-cs",
      "commerce-dean-block",
      "admin-stack",
      "library-plaza",
      "proctorial-nexus",
    ],
    "proctorial-nexus": ["central-hub"],
    "physics-wing": ["central-hub", "gate-3-path", "physics-dept", "gate-2-vestibule"],
    "physics-dept": ["physics-wing"],
    "gate-3-path": ["physics-wing", "west-perimeter"],
    "west-perimeter": ["main-gate", "gate-3-path"],
    "south-academic-row": ["main-gate", "spine-south"],
    "library-plaza": ["central-hub", "main-library", "kalangan-hall", "chemistry-north", "top-west"],
    "top-west": ["library-plaza", "home-science"],
    "home-science": ["top-west"],
    "main-library": ["library-plaza"],
    "kalangan-hall": ["library-plaza"],
    "chemistry-north": ["library-plaza", "gate-2-vestibule"],
    "chemistry-office": ["chemistry-north"],
    "gate-2-vestibule": ["chemistry-north", "admin-stack", "physics-wing"],
    "math-cs": ["central-hub"],
    "commerce-dean-block": ["central-hub", "dean"],
    dean: ["commerce-dean-block"],
    "admin-stack": ["central-hub", "gate-2-vestibule", "accounts", "examination"],
    accounts: ["admin-stack"],
    examination: ["admin-stack"],
    "basketball-arena": ["spine-center"],
    "garden-east": ["spine-center"],
  };

  CN.NODE_LABELS = {
    "main-gate": "Main Gate (centre, main entry)",
    "spine-south": "Central path — south (toward Main Gate)",
    "spine-center": "Central path — beside Basketball Court & Garden",
    "spine-north": "Central path — north (toward departments)",
    "central-hub": "Central intersection (Political Science / Proctorial area)",
    "proctorial-nexus": "Proctorial / Political Science junction",
    "physics-wing": "Physics wing (BSc & MSc Physics labs, Department of Physics)",
    "physics-dept": "Department of Physics (main block)",
    "gate-3-path": "Approach from Gate No. 3 (west)",
    "west-perimeter": "West perimeter (Temple, rooms 54–56, Boys’ Common Room side)",
    "south-academic-row": "South row (English / Sanskrit, Career cell, CS labs, SF faculty room)",
    "library-plaza": "North corridor — Library & Kalangan Hall",
    "top-west": "Top west strip (Home Science, IQAC, Conference room)",
    "home-science": "Faculty of Home Science (north-west)",
    "main-library": "Library",
    "kalangan-hall": "Kalangan Hall",
    "chemistry-north": "Department of Chemistry (north-east)",
    "chemistry-office": "Chemistry office / enquiries",
    "gate-2-vestibule": "Approach from Gate No. 2 (east, near Accounts)",
    "math-cs": "Department of Mathematics & Computer Science",
    "commerce-dean-block": "Faculty of Commerce (above Dean Office)",
    dean: "Dean Office",
    "admin-stack": "Administrative column (Accounts, Salary/Pension, Principal, Examination, Office Management)",
    accounts: "Accounts Office",
    examination: "Examination Cell",
    "basketball-arena": "Basketball court (west of central spine)",
    "garden-east": "Garden (east of central spine)",
  };

  // Breadth-first shortest path on the routing graph.
  CN.bfsPath = function (start, end) {
    if (start === end) return [start];
    const queue = [[start]];
    const seen = new Set([start]);
    while (queue.length) {
      const path = queue.shift();
      const node = path[path.length - 1];
      const next = CN.ROUTING_GRAPH[node] || [];
      for (const n of next) {
        if (seen.has(n)) continue;
        seen.add(n);
        const np = path.concat(n);
        if (n === end) return np;
        queue.push(np);
      }
    }
    return null;
  };

  CN.buildRouteSteps = function (destLoc) {
    const path = CN.bfsPath("main-gate", destLoc.routeNode);
    if (!path) return ["No graph path is defined for this destination (demo data)."];
    const lines = [];
    for (let i = 0; i < path.length; i++) {
      const label = CN.NODE_LABELS[path[i]] || path[i];
      lines.push(i === 0 ? `Start at ${label}.` : `Continue to ${label}.`);
    }
    lines.push(`Arrive at your destination: ${destLoc.name}.`);
    return lines;
  };
})();
