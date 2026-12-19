import { readFileSync } from "node:fs";

export const modelRouting = {
  slug: "model-routing",
  title: "When is a stronger AI model worth it?",
  titleLines: ["When is a stronger", "AI model worth it?"],
  eyebrow: "Model routing",
  showTopicOnHome: true,
  description: "Nine approaches to model routing. How do you tell whether a handoff was worth paying for?",
  readTime: "17 min",
  interactiveEssay: true,
  bodyHtml: readFileSync(new URL("./essays/model-routing.html", import.meta.url), "utf8"),
};
