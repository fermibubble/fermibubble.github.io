import { readFileSync } from "node:fs";

export const modelRouting = {
  slug: "model-routing",
  title: "When is a stronger AI model worth it?",
  titleLines: ["When is a stronger", "AI model worth it?"],
  eyebrow: "Agent evaluation / Model routing",
  description: "I tested nine approaches to model routing. Here’s how to tell whether a handoff was worth paying for.",
  readTime: "8 min",
  interactiveEssay: true,
  bodyHtml: readFileSync(new URL("./essays/model-routing.html", import.meta.url), "utf8"),
};
