# Performance Review: list of changes to make

## Current direction (2026-11-30)
One app per doc, built from scratch on our own CAP OData service. `app/performance-review` is set aside (it may become a quiz app later). The sections below are the original roadmap and are partly replaced by this.

**JavaScript app**
- [x] CAP initialised at the repo root (TypeScript, SQLite, `@sap/cds` 9).
- [x] `db/javascript/schema.cds` (one folder per subject under `db/`): namespace `javascript`; `Topics`, `Questions` (topic, level, title), and the answer split off into `Answers`, `Examples`, `Sources` so the list never loads it. `Levels` is a code list (elementary, basic, advanced, expert) with a criticality for the color.
- [x] `srv/javascript-service.cds`: read-only `JavaScriptService` at `/odata/v4/javascript`.
- [x] `db/javascript/data/javascript-Topics.json` + `javascript-Questions.json`: all 16 topics of `docs/JavaScript.docx` with 196 questions (126 basic, 45 advanced, 25 expert; titles and levels only, no answers yet).
- [x] Answers, examples, tips and sources for the 14 Syntax questions (sources: MDN, ECMAScript spec, TC39, javascript.info, jsdoc.app; see `.claude/rules/content-sources.md`).
- [ ] Answers for the other 15 topics, topic by topic. Arrays done (24; array-performance, array-memory-allocation and array-optimisation partly answered, see `pendingNote`). Functions done (33; pure-functions, functional-vs-prototypal-inheritance, functional-programming, oop-vs-fp and functional-inheritance partly answered). Scope & closure done (9). Async behavior done (10). Data types done (21; dynamic-typing partly answered). Expressions & operators done (17; bitwise-operators partly answered). Objects done (11; classes and es5-oop-patterns partly answered). Next: Error handling.
- [x] `app/javascript` as a Fiori elements List Report + Object Page (FlexibleColumnLayout), driven by `app/javascript/annotations.cds`: search on title, Topic and Level dropdown filters, table with colored level, sorted by doc topic order (now grouped by topic, then level, see below); object page with topic and level in the header and Answer / Examples / Sources sections. (A first freestyle version was replaced; it is in git history.)
- [x] Local launchpad (FLP sandbox) at `app/index.html` with a JavaScript tile (intent `JavaScript-display`), served by `cds watch` with `cds-plugin-ui5`.
- [x] Object page: short answer in the header; custom sections Explanation (paragraphs + key points), Examples (CodeEditor + output) and Best practices & pitfalls (MessageStrips) in `app/javascript/webapp/ext/`.
- [x] List grouped by topic (doc order), sorted by level inside each topic (Basic first): `Levels.sortOrder` (exposed as `Questions.levelSortOrder`) and a `beforeRebindTable` handler (`app/javascript/webapp/ext/controller/ListReportHandlers.ts`) instead of a PresentationVariant `SortOrder`.
- [ ] Level dropdown is sorted alphabetically (Advanced, Basic, ...); `Levels.sortOrder` now exists, so the value list can be sorted by it if the doc order is wanted.
- [ ] Data source URI is absolute (`/odata/v4/javascript/`); make it relative for the BTP approuter.

## 1. Front-end performance (current static app)
- [ ] Load `sap.ui.codeeditor` lazily: `lazy: true` in `webapp/manifest.json`, remove it from `data-sap-ui-libs` in `webapp/index.html`, background `Lib.load` in `Component.ts`. Only the question page uses it.
- [ ] List libraries once (manifest only), not in both `index.html` and `manifest.json`.
- [ ] Load UI5 from the versioned CDN (`ui5.sap.com/1.154.0/...`) instead of local resources.
- [ ] Search and "random question" download every topic file of a subject (~30 files, ~930 KB for SAPUI5, see `webapp/model/SearchIndex.ts`). Replace with one request (server-side search, see 3).
- [ ] The question page downloads the whole topic file (up to 64 KB) to show one question. Load one question plus sibling IDs/titles instead.
- [ ] Check that `Component-preload.js` from `npm run build` holds all views/controllers.

## 2. Move the project into CAP
- [ ] CAP at the repo root: `db/`, `srv/`, `app/performance-review/` (current `webapp/`, `ui5.yaml`, tsconfig, eslint).
- [ ] TypeScript for CAP (`cds add typescript`).
- [ ] Keep the JSON files as the authoring source, moved to `content/<subject>/`, so the content rules and `check-links.js` / `check-examples.js` keep working.
- [ ] New script `scripts/build-db-data.js`: `content/*.json` → CAP initial data in `db/data/`.
- [x] `npm start` → `cds watch` serving the launchpad, the UI5 apps (`cds-plugin-ui5`) and the services on one port.

## 3. Our own OData service (replace the JSON files with OData)
- [ ] CDS model in `db/schema.cds`: `Subjects` → `Groups` → `Topics` → `Questions` as compositions; rich answer parts (`keyPoints`, `examples`, `notes`, `termLists`, `responses`, `versionDiff`, `assignment`, `sources`, `resources`) as CDS arrayed/structured types, matching today's JSON.
- [ ] `questionCount` computed by the service, not stored, so it can't drift.
- [ ] `ContentService` (OData V4, read-only) with projections of those entities.
- [ ] Custom operations on our service:
  - `search(subject, query)`: reuses `webapp/model/Search.ts` (already UI5-free) on the server, cached per subject.
  - `randomQuestion(subject, exclude)`.
  - Later: `nextQuestion` / `previousQuestion`, `stats(subject)` (counts per level).
- [ ] Annotations on the service (`@title`, `@description`, value lists for `level`) so it is a good, self-describing OData service.
- [ ] Front end talks to our service: `webapp/model/DataRepository.ts` stays the only data seam; its functions call our OData URLs (from a `dataSources` entry in `manifest.json`). Later, optionally switch views to `ODataModel` V4 bindings as a learning step.
- [ ] Optional: an "examples" service in our CAP app (for example Products/Orders) that the OData questions can use for live examples next to `services.odata.org`. Content rules apply: examples must still match the spec and official sources.
- [ ] Optional: an admin service (`@requires: 'admin'`) to edit content, possibly with a Fiori elements UI.

## 4. Login and per-user progress
- [ ] `Progress` entity (user, question, status `known` / `review`, timestamps via `managed`).
- [ ] `ProgressService @requires: 'authenticated-user'`, `@restrict` with `where: 'user = $user'`, handler sets `user` from `req.user.id`.
- [ ] Mocked users for local dev.
- [ ] UI: "I know this" / "Review again" on the question page, "known x / y" counters on lists, a "Review" filter.
- [ ] CSRF token handling for writes (the approuter requires it).
- [ ] Self-test mode stays in localStorage.

## 5. Deploy to BTP Cloud Foundry (trial / free tier)
- [ ] `cds add hana,xsuaa,approuter,html5-repo,mta` (check current names in capire), review `mta.yaml`, `xs-security.json`, `xs-app.json`.
- [ ] HANA Cloud for production (on trial it stops every night and must be restarted); SQLite stays for local dev.
- [ ] `mta.yaml` build runs `build-db-data.js` and `cds build --production`.
- [ ] `mbt build` locally; the user runs `cf login` / `cf deploy`.

## 6. Docs and rules to update with these changes
- [ ] `CLAUDE.md`: commands (`cds watch`), data folder (`content/`).
- [ ] `.claude/rules/data-format.md`: new folder, `questionCount` computed.
- [ ] `README.md` and `guide/01`–`07`, plus a new guide page on deploying.

## Checks (when implemented)
- `npm run ts-typecheck`, `npm run lint`, `npm run ui5lint`.
- `curl` the service (`$metadata`, entity sets, `search`, one question); counts must match the old JSON.
- `check-links.js` (0 broken) and `check-examples.js` after data moves.
- Progress: each mocked user sees only their own rows; anonymous gets 401.
