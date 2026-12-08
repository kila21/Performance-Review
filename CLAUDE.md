# Performance Review

Interview prep for four subjects (JavaScript, SAPUI5, SAP BTP, OData), with questions from the skill-matrix docs in `docs/*.docx`. It is being rebuilt as one SAP Fiori elements app per subject on our own CAP OData V4 service, started from a local Fiori launchpad. JavaScript is done first (`db/javascript`, `srv/javascript-service.cds`, `app/javascript`). The old freestyle app `app/performance-review` (static JSON) is set aside; its content moves to CAP subject by subject. `README.md` is the project overview, and `steps.md` is the roadmap.

## Commands
- The JavaScript app (`app/javascript`) is Fiori elements: its UI is `app/javascript/annotations.cds` (labels in `_i18n/i18n.properties`), loaded through `app/services.cds`. What annotations can't show (answer paragraphs, highlighted code, colored tips) is in custom Object Page sections in `app/javascript/webapp/ext/` (registered in `manifest.json`). In those fragments, don't use expression bindings (`{= ${...} }`) on data: the Fiori elements templating can evaluate them once before the data loads. Use a binding with a formatter from `ext/formatter.ts` instead. Put `core:require="{ fmt: 'javascript/ext/formatter' }"` on the fragment's root control, not on `core:FragmentDefinition`: Fiori elements drops the `FragmentDefinition` element, and an unresolved formatter makes UI5 show the raw parts joined by spaces. The answer text format is in `.claude/rules/data-format.md`. The list's default order (grouped by topic, then level) is not in the PresentationVariant: `ext/controller/ListReportHandlers.ts` adds it before every table request, registered as `beforeRebindTable` in the LineItem `tableSettings` of `manifest.json`. Keep `SortOrder` out of the PresentationVariant, because the handler can only append sorters.
- `npm start` (repo root) runs the CAP server (`cds watch --open index.html`, port 4004) and opens the local launchpad. It serves the local launchpad (FLP sandbox, `app/index.html`, tiles in `app/fioriSandboxAppConfig.json`) at `/`, the JavaScript app (`app/javascript`) at `/javascript`, and the JavaScript OData V4 service at `/odata/v4/javascript`. Service `@path` values must be relative (`'javascript'`): a leading `/` serves the service at `/javascript` and clashes with the app. Each subject has its own folder under `db/` (model `db/<subject>/schema.cds`, initial data `db/<subject>/data/<namespace>-<Entity>.json`) and its own service `srv/<subject>-service.cds`. JavaScript is the first: namespace `javascript`, never `performance-review`. Don't start or stop it unless asked.
- The root `package.json` only holds `start`. Each app has its own scripts in `app/<app>/package.json`: `start` (standalone `ui5 serve`), `build`, and the checks `ts-typecheck`, `lint` and `ui5lint`. Run them in the app folder or from the root with `-w`, e.g. `npm run lint -w javascript`.
- `scripts/check-links.js` and `scripts/check-examples.js` only work on the old app's JSON (`app/performance-review/webapp/model/data/`). Don't use them for the CAP data. For JavaScript examples, run each one with Node (helper in the session scratchpad) and copy the real output into `output`.

## Project layout
```
.claude/rules/     content rules: allowed sources, data format
docs/              source skill matrices (.docx), one per subject
Explanation/       short guides: FioriSandbox.md (local launchpad), TsConfig.md (TypeScript configs)
steps.md           roadmap
scripts/           link checker and example runner (old app only)
package.json       workspace root (npm workspaces: app/*) and CAP project; only `start`
tsconfig.json      TypeScript for CAP/Node code; excludes app/ (each app has its own)
db/javascript/     namespace javascript
  schema.cds       Topics, Levels (code list with sortOrder) + TipKinds (code lists), Questions, Answers, KeyPoints, Examples, Tips, Sources
  data/            initial data, javascript-<Entity>.json
srv/javascript-service.cds   read-only JavaScriptService at /odata/v4/javascript (search on title via @cds.search)
_i18n/i18n.properties        labels used in the CDS annotations ({i18n>key})
app/
  index.html                 local Fiori launchpad (sap.ushell sandbox from the UI5 CDN), served at /
  fioriSandboxAppConfig.json the launchpad tiles (one per app)
  services.cds               loads every app's annotations.cds into the CAP model
app/javascript/    Fiori elements List Report + Object Page (FlexibleColumnLayout), mounted at /javascript
  annotations.cds  filter bar, table columns, sort order, object page header, Sources section
  package.json ui5.yaml tsconfig.json eslint.config.mjs
  webapp/
    manifest.json  OData V4 model, routing, custom sections, launchpad inbound JavaScript-display
    Component.ts   extends sap.fe.core.AppComponent
    ext/           custom Object Page sections: fragment/ (Explanation, Examples, Tips), formatter.ts, css/style.css (also highlights the open row in the list);
                   controller/ListReportHandlers.ts (list grouped by topic, then level, via beforeRebindTable)
    i18n/          app texts (title, custom section titles)
app/performance-review/   old freestyle app on static JSON (webapp/model/data/), set aside
```

## Working rules
- **No git actions.** Never commit, push or open PRs, and don't put commit steps in plans. The user handles git. Leave changes uncommitted and summarize them.
- **No UI verification.** Don't launch the app or take screenshots to check UI changes. Running typecheck or lint is fine. After UI edits, tell the user what to look at.
- **Keep project knowledge in this repo.** Don't save rules, notes or memories outside the project folder, for example in `~/.claude/projects/.../memory`. Add durable rules to this file or to `.claude/rules/`. Put temporary helper files in the session scratchpad and delete them when done.
- **Keep the docs current.** When you change code, config, scripts or the data format, update the docs in the same change: `README.md` for features, content counts, tech stack and getting started, the Project layout section above when files or folders change, `.claude/rules/` when the data format or content rules change, and this file when commands or paths change. Tick finished items in `steps.md`.
- **Content must be sourced.** Every answer must come from an allowed official source that was actually opened. See the content rules below.

## Detailed rules
@.claude/rules/content-sources.md
@.claude/rules/data-format.md
