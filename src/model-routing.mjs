import { readFileSync } from "node:fs";

import { figure } from "./switching.js";

export const modelRouting = {
  slug: "model-routing",
  title: "When is a stronger AI model worth it?",
  titleLines: ["When is a stronger", "AI model worth it?"],
  eyebrow: "Model routing",
  showTopicOnHome: true,
  description: "I tested nine approaches to model routing. Here’s how to tell whether a handoff was worth paying for.",
  readTime: "17 min",
  interactiveEssay: true,
  bodyHtml: readFileSync(new URL("./essays/model-routing.html", import.meta.url), "utf8")
    .replace("<!-- pairs -->", figure("pairs", "Where the grades diverged", "Each mark is one task in the 248-task comparison, grouped by outcome within each workload. The shapes show which strategy passed."))
    .replace("<!-- results -->", figure("results", "Eight strategies on the same work", "Stopping means Bayesian stopping and RL means sequential RL. Bars show the share passed. Time and estimated inference cost include failed runs. Carbon calls are totals."))
    .replace("<!-- timing -->", figure("timing", "What did Carbon inherit?", "Each bar divides the selected runs by the state at handoff. These are the 248 test runs per router. A prior write attempt takes precedence over a pending proposal.")),
};
