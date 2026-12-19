import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { figure, totals, workloadCSV } from "../src/switching.js";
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
for (const key of ["pairs", "timing", "results"]) {
  assert(html.includes('data-switch="' + key + '"'));
}
assert.equal(figure("pairs", "", "").match(/class="marks"/g).length, 6);
assert.equal(html.match(/class="marks"/g).length, 6);
assert.equal(html.match(/class="mark m\d"/g).length, 248 + 4);
for (const label of ["Time–Cost RL", "Rescue Balance", "Calculated Patience", "5.39", "31 of 34", "All 288 happened on call 2", "model-switching.csv"]) {
  assert(html.includes(label), label);
}
assert(html.includes("241 passes"));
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
