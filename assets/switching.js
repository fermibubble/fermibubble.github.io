// Held-out aggregates only. Each row gives passes, total agent seconds,
// total estimated inference cents and Carbon calls in policy order.
// "both" counts joint passes in the order of the three comparisons.
const policies = ["Carbon", "Stopping", "RL", "Random", "Bandit", "Heuristic", "Supervised", "Flash-Lite"];
const comparisons = [[1, 2], [1, 0], [2, 0]];
const panels = {
  "Enterprise queues": { n: 96, both: [96, 96, 96], scores: [
    [96, 3157.914634, 297.9599, 405],
    [96, 1746.933638, 148.6956, 280],
    [96, 1992.772551, 167.19136, 304],
    [96, 1378.429685, 109.61156, 197],
    [96, 1598.858192, 102.17833, 208],
    [95, 1433.093801, 106.17637, 200],
    [96, 1587.529019, 134.31665, 255],
    [92, 382.35413, 9.9265, 0]
  ] },
  "Unfamiliar rules": { n: 60, both: [52, 56, 53], scores: [
    [60, 1695.881392, 165.0252, 241],
    [56, 1292.35872, 103.12592, 187],
    [53, 1330.493751, 114.59997, 171],
    [49, 1161.534939, 102.1369, 158],
    [47, 1358.621863, 101.44372, 170],
    [34, 654.172327, 48.07497, 73],
    [25, 464.57087, 18.62033, 27],
    [16, 267.579502, 6.08867, 0]
  ] },
  "Account changes": { n: 52, both: [52, 52, 52], scores: [
    [52, 1678.835316, 190.87748, 199],
    [52, 1274.746946, 131.02036, 157],
    [52, 961.923543, 101.4498, 126],
    [51, 982.517331, 107.72088, 133],
    [52, 1038.780786, 114.91395, 149],
    [52, 1327.282104, 115.78723, 138],
    [52, 1041.300328, 107.96505, 128],
    [33, 300.59694, 10.88522, 0]
  ] },
  "Dispatch": { n: 24, both: [24, 24, 24], scores: [
    [24, 451.419885, 44.4764, 75],
    [24, 361.57191, 28.61783, 55],
    [24, 425.932975, 34.26545, 62],
    [23, 375.568788, 24.3863, 47],
    [24, 342.515561, 28.70889, 55],
    [24, 340.916435, 26.4098, 52],
    [20, 206.941703, 13.79904, 28],
    [14, 76.505912, 1.62422, 0]
  ] },
  "Airline filings": { n: 12, both: [6, 4, 4], scores: [
    [5, 1718.960879, 190.33856, 35],
    [7, 846.232217, 97.82974, 34],
    [7, 743.039442, 49.6938, 30],
    [7, 823.904881, 67.21933, 37],
    [4, 842.146099, 107.49085, 34],
    [7, 503.925483, 47.66685, 34],
    [5, 422.469247, 50.79794, 30],
    [1, 78.50348, 2.5504, 0]
  ] },
  "IT service": { n: 4, both: [4, 4, 4], scores: [
    [4, 193.95644, 15.3152, 20],
    [4, 88.19463, 9.83389, 12],
    [4, 72.674825, 7.71462, 11],
    [4, 119.908024, 10.58855, 14],
    [4, 84.357024, 6.15191, 9],
    [4, 64.305403, 7.28757, 6],
    [4, 55.375601, 6.72577, 5],
    [4, 25.053637, 0.69459, 0]
  ] },
};

// Render the initial figures during the build. The browser uses the same
// functions with a selection index, never arbitrary reader-supplied HTML.
const workloads = ["All tasks", "Without airline filings", "Without unfamiliar rules", ...Object.keys(panels)];

export function totals(index) {
  const selected = Object.entries(panels).filter(([name]) =>
    index === 0 || (index === 1 && name !== "Airline filings") ||
    (index === 2 && name !== "Unfamiliar rules") || name === workloads[index]);
  const sum = value => selected.reduce((total, [, panel]) => total + value(panel), 0);
  return {
    n: sum(p => p.n),
    scores: policies.map((_, i) => [0, 1, 2, 3].map(j => sum(p => p.scores[i][j])))
  };
}

export function workloadCSV() {
  const rows = ["workload,policy,tasks,passes,total_agent_seconds,total_inference_us_cents,carbon_calls"];
  for (const [name, panel] of Object.entries(panels)) {
    panel.scores.forEach((row, i) => rows.push([name, policies[i], panel.n, ...row].join(",")));
  }
  return rows.join("\n") + "\n";
}

function paired(index) {
  const [a, b] = comparisons[index];
  const labels = ["Both passed", policies[a] + " only", policies[b] + " only", "Both failed"];
  const counts = [0, 0, 0, 0];
  const rows = Object.entries(panels).map(([name, { n, scores, both }]) => {
    const shared = both[index];
    const left = scores[a][0] - shared;
    const right = scores[b][0] - shared;
    const groups = [shared, left, right, n - shared - left - right];
    const marks = groups.map((count, i) => {
      counts[i] += count;
      return ('<i class="mark m' + i + '"></i>').repeat(count);
    }).join("");
    return `<div class="pair-row"><span>${name} <small>· ${n}</small></span>
      <div class="marks" role="img" aria-label="${groups.map((c, i) => c + ' ' + labels[i]).join(', ')}">${marks}</div></div>`;
  });
  const legend = counts.map((n, i) => `<span><i class="mark m${i}"></i><b>${n}</b> ${labels[i]}</span>`).join("");
  return `<div class="sw-legend">${legend}</div>${rows.join("")}
    <div class="sw-result">${counts[1]+counts[2]} disagreements · Choosing the better outcome each time gives ${248-counts[3]} passes out of 248.</div>`;
}

function scorecard(index) {
  const { n, scores } = totals(index);
  const rows = scores.map(([passes, seconds, cents, calls], i) =>
    `<tr><th scope="row">${policies[i]}</th><td>${passes}<span class="sw-track"><i style="width:${100*passes/n}%"></i></span></td>
    <td>${(seconds/n).toFixed(2)}</td><td>${(cents/n).toFixed(3)}</td><td>${calls}</td></tr>`);
  const change = j => {
    const saved = 100 * (1 - scores[1][j]/scores[0][j]);
    return Math.abs(saved).toFixed(2) + "% " + (saved < 0 ? "more" : "less");
  };
  const delta = scores[1][0] - scores[0][0];
  const count = delta === 0 ? "equal passes" : Math.abs(delta) + (delta < 0 ? " fewer passes" : " more passes");
  return `<table><caption>${workloads[index]} · ${n} tasks per strategy</caption>
    <thead><tr><th scope="col">Strategy</th><th scope="col">Passes</th><th scope="col">Mean<br>sec</th>
    <th scope="col">Mean<br>US ¢</th><th scope="col">Carbon<br>calls</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>
    <div class="sw-result">Stopping vs. Carbon · ${count}, ${change(1)} time and ${change(2)} inference spending.</div>`;
}

// Position at first Carbon call. An earlier write attempt takes precedence.
const positions = [
  [[136, 101, 4, 7], [138, 67, 23, 20]],
  [[64, 38, 0, 0], [96, 34, 0, 0]],
  [[71, 62, 3, 0], [40, 19, 0, 0]],
  [[1, 1, 1, 0], [2, 14, 23, 0]]
];
function timing(index) {
  const labels = ["No proposal or attempt", "Proposal pending", "After a write attempt", "Never switched"];
  const values = positions[index];
  const bars = values.map((counts, i) => {
    const total = counts.reduce((a, b) => a+b);
    const segments = counts.map((v, j) => `<i class="sw-fill f${j}" style="width:${100*v/total}%"></i>`).join("");
    return `<div class="sw-bar" aria-hidden="true"><span>${policies[i+1]} · ${total}</span><div>${segments}</div></div>`;
  });
  return `${bars.join("")}<table><thead><tr><th scope="col">Position</th><th scope="col">Stopping</th><th scope="col">RL</th></tr></thead>
    <tbody>${labels.map((label, j) => `<tr><th scope="row"><i class="sw-fill f${j}"></i>${label}</th><td>${values[0][j]}</td><td>${values[1][j]}</td></tr>`).join("")}</tbody></table>`;
}

const figures = {
  pairs: [paired, "Compare", comparisons.map(([a,b]) => policies[a]+" vs. "+policies[b])],
  results: [scorecard, "Workload", workloads],
  timing: [timing, "Handoff", ["All runs", "After one fast call", "After two fast calls", "After 3+ fast calls"]]
};

export function figure(key, title, note) {
  const [draw, label, options] = figures[key];
  return `<figure class="switch-figure" data-switch="${key}">
    <figcaption>${title}</figcaption>
    <div class="sw-note">${note}</div>
    <label hidden>${label}<select>${options.map(o => '<option>'+o+'</option>').join("")}</select></label>
    <div class="sw-view">${draw(0)}</div>
    <span class="sw-status" role="status"></span>
  </figure>`;
}

if (typeof document !== "undefined") {
  for (const root of document.querySelectorAll("[data-switch]")) {
    const [draw] = figures[root.dataset.switch];
    const select = root.querySelector("select");
    const update = () => {
      const view = root.querySelector(".sw-view");
      view.innerHTML = draw(select.selectedIndex);
      const result = view.querySelector(".sw-result")?.textContent ||
        [...view.querySelectorAll(".sw-bar span")].map(el => el.textContent).join(", ");
      root.querySelector(".sw-status").textContent = result;
    };
    select.addEventListener("change", update);
    if (select.selectedIndex !== 0) update();
    root.querySelector("label").hidden = false;
  }
}
