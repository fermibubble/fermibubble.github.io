import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { totals, workloadCSV } from "../src/switching.js";
import { modelRouting } from "../src/model-routing.mjs";

const dist = new URL("../dist/", import.meta.url);
const read = path => readFile(new URL(path, dist), "utf8");
const url = "/writing/" + modelRouting.slug + "/";
const retired = "writing/when-should-an-agent-switch-to-a-stronger-model/";
await assert.rejects(read(retired + "index.html"), {code: "ENOENT"});
const html = await read(url.slice(1) + "index.html");
for (const file of ["search-index.json", "index.html", "writing/index.html", "start/index.html", "sitemap.xml", "feed.xml", "rss.xml", "atom.xml"]) {
  const page = await read(file);
  assert(page.includes(url), file);
  assert(!page.includes(retired), file);
}
assert(!/data-switch=|Private review draft|file:\/\/|agentic-research-lab|<details[^>]*class="switch-figure"/.test(html));
assert.equal(html.match(/<figure class="diagram"/g)?.length, 4);
assert.equal(html.match(/<svg [^>]*role="img"/g)?.length, 8);
for (const id of ["path", "bayes", "rescue", "decision", "strategies", "scorecard", "conclusion"]) {
  assert(html.includes(`id="${id}"`), id);
}
for (const label of ["Time–Cost RL", "Rescue Balance", "Calculated Patience", "5.39", "passed 31", "call 2 every time", "31 fewer Carbon calls", "When waiting paid off", "the failures it prevents"]) {
  assert(html.includes(label), label);
}
const rows = [...html.matchAll(/id="arm-([a-z0-9]+)">[^<]*<\/th><td>(\d+)<\/td>/g)];
assert.deepEqual(rows.map(row => row[1]), ["s1","s2","random","heuristic","supervised","stopping","bandit","rl"]);
assert.deepEqual(rows.map(row => Number(row[2])), [160,241,230,216,202,239,227,236]);
assert.deepEqual([...html.matchAll(/<td class="router-time"[^>]*>(\d+)µs/g)].map(row => Number(row[1])), [188,170,329,185,757,613]);
assert.equal(await read("assets/downloads/model-switching.csv"), workloadCSV());
assert.equal(workloadCSV().trim().split("\n").length, 49);
const all = totals(0);
assert.equal(all.n, 248);
assert.deepEqual(all.scores.map(r => r[0]), [241,239,236,230,227,216,202,160]);
assert.deepEqual(all.scores.map(r => r[3]), [975,725,704,586,625,503,473,0]);
assert.equal(all.scores.reduce((sum, row) => sum + row[2], 0).toFixed(5), "3495.97942");
assert.deepEqual(totals(1).scores.slice(0,3).map(r=>r[0]), [236,232,229]);
assert.deepEqual(totals(2).scores.slice(0,3).map(r=>r[0]), [181,183,183]);
console.log("Verified switching figures, workload totals, CSV and publication links.");
