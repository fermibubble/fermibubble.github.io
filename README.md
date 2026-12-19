# Oddly

A personal publication by Chaitanya. The About page introduces Chaitanya Meesala.

Personal writing on autonomous agents, data, developer tools, and evaluation.

Target: https://oddly.fyi/

The publication includes search, dark mode, reading progress, and responsive navigation. The build keeps the 16 earlier pages at their original URLs, with eight reviewed article revisions supplied by `src/legacy-revisions.mjs`. Original HTML remains in `legacy/` for history; do not edit generated root HTML.

## Build and check

Requires Node.js 24. There are no npm dependencies to install.

```sh
npm run build
npm run check
node --check src/site.js
```

The complete static website is written to `dist/`. Edit current articles and site copy in `src/content.mjs`, base styling in `src/styles.css`, the current visual system in `src/editorial.css`, and page templates in `scripts/build.mjs`. The typography system is in `src/typography.css`. IBM Plex Sans is used for all headings, prose, navigation, and examples. IBM Plex Mono handles code and compact data labels. All active fonts and their open-font licenses are served locally from `assets/fonts/`.

Reading text uses 19px on desktop and 18px on narrow screens, with generous line spacing. The same sans-serif system applies to all categories and both color themes; no serif font is loaded by publication pages.

The Writing index contains seven standalone essays and five collections in date order: How to Write and Score an Agent Eval, The Quality Flywheel, Classifiers: When Labels Become Decisions, How Intelligence Finds Its Way, and Trustworthy Autonomy. The homepage shows Recent writing from the same list. The five former short notes have been removed from source, publication dates, search, feeds, and navigation; their individual URLs return 404. The old `/notes/` index continues to redirect to `/writing/`.

The Trustworthy Autonomy collection and its nine chapters are defined in `src/principle-series.mjs`. The overview appears once in the writing index and feeds; chapters live beneath `/writing/trustworthy-autonomy/`. `src/paths.mjs` owns their canonical paths. Earlier chapter URLs and `/principles/` redirect into the collection.

The local-context and checkpoint-replay essays live in `src/systems-writing.mjs`. `scripts/render-series.mjs` renders collection navigation and the shared example panels; `src/principles.js` progressively adds example navigation, with styling in `src/principles.css`. Every example is readable without JavaScript.

“Before You Build Another Agent” is a standalone essay in `src/essays/before-you-build-another-agent.html`. `src/agent-architecture.mjs` registers it and renders its accessible SVG diagrams; `src/agent-architecture.css` uses the shared visual system. `src/agent-delegation.js` adds the scenario selector. Without JavaScript, all four delegation outcomes remain readable inside the optional contract disclosure.

“Implementing Progressive Disclosure for Agent Tools” lives in `src/essays/implementing-progressive-disclosure-for-agent-tools.html` and is registered by `src/progressive-disclosure.mjs`. Its downloadable SQL/MCP fixture is `assets/downloads/progressive-disclosure-fixture.zip`. It uses the shared article, code, and table styles.

“Building an Agent That Improves Its Own Harness” lives in `src/essays/building-an-agent-that-improves-its-own-harness.html` and is registered by `src/harness-improvement.mjs`. Its development and promotion diagram is accessible inline SVG, readable without JavaScript. The essay uses the shared article, table, code, and diagram styles; its experimental numbers are explicitly illustrative.

The five chapters of How Intelligence Finds Its Way live as Markdown in `src/essays/2026-10-agency/`. Their `manifest.json` contains titles, descriptions, and reading order; `src/agency-writing.mjs` defines their collection overview and loads the chapters. The overview appears once on the homepage, in Writing, and in feeds. Each chapter has its own search entry and navigation within the collection. Original essay URLs redirect to their new addresses.

The ten chapters of Classifiers: When Labels Become Decisions live in `src/essays/2026-10-classifiers/`. Their manifest defines the topics and reading order; `src/classifier-writing.mjs` loads the manuscripts and defines the overview and two worked example panels. Chapters use the existing collection navigation and progressive enhancement, with readable examples when JavaScript is disabled. The overview is listed in Writing and feeds; all chapters are searchable.

PostHog integration, privacy controls, activation status, and the private dashboard are documented in `analytics/README.md`. Tracking is connected to the Oddly project and loads only after reader consent. The retired “Judgment Under Uncertainty” essay and its earlier alias intentionally return 404.

“Verdicts require Epistemics” lives in `src/epistemics.mjs`. Its illustrative checkpoint data is in `src/epistemics-incident.mjs`; `scripts/render-incident.mjs` renders all six records as readable HTML, and `src/epistemics.js` adds navigation and the topology arrows. Article styling is in `src/epistemics.css`. The earlier `/writing/epistemics-how-do-we-know/` address redirects to the renamed article.

## When is a stronger AI model worth it?

The manuscript lives in `src/essays/model-routing.html` with its conclusion in `src/article-practice.mjs`. The build inserts three expandable figures from `src/model-routing.mjs` and emits a workload CSV. The same renderers in `src/switching.js` power the local controls. The figures and CSV cover the 248-task comparison only. They include six disjoint workload aggregates, paired pass counts and positions at handoff. No model calls or remote data requests are needed.

## Unpublished editorial drafts

Unpublished manuscripts are registered separately through `src/editorial-drafts.mjs`
and the draft directory’s `manifest.json`. The October agency manuscripts have
been promoted to published source, leaving their draft manifest empty.

Run `npm run drafts:build` to render registered drafts alongside published writing
in `dist-drafts/` and generate a self-contained editorial reader. Run
`npm run drafts:check` to validate the preview pages. Draft previews are marked
noindex, disable analytics, and cannot use `--publish-root`.

The default build excludes unpublished drafts. To publish a manuscript, move it
into published source, register it in the writing and publication-date registries,
and remove its draft entry so the preview does not render it twice.

## Publish

This site uses GitHub Pages publishing from the root of `master`. The `.nojekyll` file makes GitHub serve the generated static pages directly. The existing publishing source does not need to change.

After changing source files, refresh the published files and commit both source and output:

```sh
npm run publish:prepare
npm run check
```

Push or merge the commit into `master` to publish. The validation workflow checks pages, JavaScript syntax, and agreement between source and the committed static output. Pull requests validate without changing the live site.

The old Markdown files remain as historical source; the build generates the live homepage from the newer site's templates. RSS links and canonical URLs use `https://oddly.fyi/`. `/feed.xml` remains available alongside `/rss.xml`, and `/atom.xml` serves an Atom feed for the links in the older pages. Earlier essay URLs redirect to their current versions through aliases declared in `src/content.mjs`.


GitHub Pages publishing reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Index examples

Index examples use an `index-example` fence followed by the illustrative file path. The article renders a readable preview and keeps the original Markdown inside an optional source disclosure. Links between displayed indexes navigate within the example; leaf references show their file paths.

### Quality Flywheel collection

`src/quality-writing.mjs` loads five HTML chapters from `src/essays/2026-10-quality/`. HTML preserves worked examples, inline research links, and the scoring experiment. The shared diagram system lives in `src/diagrams.mjs` and `src/diagram.css`; its vectors use the site typeface and color themes. Earlier Quality Flywheel chapter URLs redirect to the corresponding merged chapters. Edit those source files, then run `npm run publish:prepare` and `npm run check`. Collection-specific styling and the scoring interaction live in `src/quality.css` and `src/quality.js`.

### How to Write and Score an Agent Eval

The evaluation guide is a collection of three installments containing nine chapters. `src/eval-writing.mjs` loads the approved HTML manuscripts and manifest from `src/essays/2026-10-evals/`. The collection appears once in the Writing index and feeds; all three parts are searchable and have previous/next navigation.

Part 2 includes a progressive-enhancement scoring example. Its original values are readable without JavaScript; `src/eval-scores.js` enables the controls and updates correctness, completion, and authority independently. It uses no host APIs or external requests. `src/eval-writing.css` follows both existing color themes. `scripts/check-eval-scores.mjs` verifies the interactive states and their rendered controls. The runnable Python companion is `assets/downloads/eval-authoring-companion.zip`; its judgments are illustrative, not measured model results.


## Publication review, October 2026

Reading routes and glossary: `src/reading-paths.mjs`. Article-specific practical
extensions: `src/article-practice.mjs`. Search ranking: `src/search.js`.
`scripts/enhance-publication.mjs` adds heading IDs, contents, revision metadata,
Article/CollectionPage JSON-LD, full-text search, and the canonical sitemap after
rendering. It estimates reading time at 200 words/minute and sums chapter durations
for collection labels. Redirect aliases are excluded from search and sitemap.

The workbench source and expected report live in `examples/workbench/`. Run its
Python tests and Java source-file program before changing the downloadable ZIP.
Fixtures demonstrate contracts; they do not establish model performance.
Social PNG cards are committed assets. After changing page titles, build, run
`python scripts/render-social.py` (Pillow/lxml), then build again. Deployment does
not require Python image dependencies. Run `npm run check` and
`node scripts/check-publication.mjs` before publishing.
