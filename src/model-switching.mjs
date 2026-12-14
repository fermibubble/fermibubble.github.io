import { readFileSync } from "node:fs";
import { figure } from "./switching.js";

const body = readFileSync(new URL("./essays/model-switching.html", import.meta.url), "utf8");
export const modelSwitching = {
  slug: "when-should-an-agent-switch-to-a-stronger-model",
  title: "When Should an Agent Switch to a Stronger Model?",
  titleLines: ["When Should an Agent", "Switch to a Stronger Model?"],
  eyebrow: "Agent evaluation",
  description: "I tested six ways to hand a task from a fast model to a stronger one. Seven disagreements changed what I’d test next.",
  readTime: "19 min",
  interactiveEssay: true,
  bodyHtml: body
    .replace("<!-- pairs -->", figure("pairs", "Where the grades diverged", "Each mark is one task, grouped by outcome within each workload. The shapes show which strategy passed."))
    .replace("<!-- results -->", figure("results", "Eight strategies on the same work", "Bars show the share passed. Time and estimated inference cost include failed runs. Carbon calls are totals."))
    .replace("<!-- timing -->", figure("timing", "What did Carbon inherit?", "Each bar divides the selected runs by the state at handoff. A prior write attempt takes precedence over a pending proposal.")),
};
