# Performance Review

An interview-prep app built with **SAPUI5 and TypeScript**. It shows practice questions with answers for four subjects: **JavaScript, SAPUI5, SAP BTP and OData**. Each subject is split into groups, topics and questions. The content comes from the skill-matrix documents in [`docs/`](docs/), and every answer is written from official, linked sources.

## Features

- **Subject tabs** at the top switch between JavaScript, SAPUI5, SAP BTP and OData.
- **Topics overview** per subject, grouped, with the number of questions in each topic.
- **Search** across all questions of a subject, covering titles, descriptions, key points, examples and assignments, with live suggestions.
- **Question page** with a description, key points, code examples, "What the service returns" panels, OData V2 vs V4 tables, glossary cards, assignments with a solution, and the sources.
- **Level badges**: Elementary, Basic and Advanced.
- **Self-test mode** hides the answer until you click "Show answer". The setting is remembered in the browser.
- **Previous / Next** buttons and the Left / Right arrow keys move through the questions of a topic.
- **Random question** picks any question of the current subject.

## Content

| Subject    | Groups | Topics | Questions | Levels |
|------------|-------:|-------:|----------:|--------|
| JavaScript | 2      | 16     | 121       | no level set |
| SAPUI5     | 6      | 28     | 264       | 136 elementary, 128 basic |
| SAP BTP    | 7      | 28     | 94        | 20 elementary, 56 basic, 18 advanced (12 pending) |
| OData      | 7      | 18     | 67        | 33 elementary, 34 basic |

The counts are from 2026-11-25. A *pending* question has no verified public source yet, so it shows only links to resources.

## Tech stack

| Part | What is used |
|------|--------------|
| UI framework | SAPUI5 1.154.0 (`sap.m`, `sap.tnt`, `sap.ui.codeeditor`, theme `sap_horizon`) |
| Language | TypeScript 6, typed through `@sapui5/types` |
| Build / dev server | UI5 Tooling (`@ui5/cli` v4) |
| TS → JS | `ui5-tooling-transpile` (Babel, on the fly) |
| Live reload | `ui5-middleware-livereload` |
| Checks | `tsc --noEmit`, ESLint with `typescript-eslint`, `@ui5/linter` |
| Data | Static JSON files in `app/performance-review/webapp/model/data/` (no backend) |

## Getting started

Prerequisites: Node.js (a current LTS release) and npm.

```sh
npm install        # installs CAP, UI5 Tooling, TypeScript, linters, ... (npm workspaces: root + app/*)
npm start          # cds watch on http://localhost:4004, opens the launchpad with the JavaScript tile
```

## Commands

The root `package.json` only starts the whole project. Each app keeps its own scripts in `app/<app>/package.json`; run them in the app folder or from the root with `-w <app>` (e.g. `npm run lint -w javascript`).

| Command | What it does |
|---------|--------------|
| `npm start` (root) | `cds watch --open index.html` on http://localhost:4004: launchpad sandbox at `/`, JavaScript app at `/javascript`, OData V4 service at `/odata/v4/javascript` (apps are served through `cds-plugin-ui5`) |
| `npm start -w javascript` | the JavaScript app alone with `ui5 serve` (no OData service behind it) |
| `npm run build -w javascript` | `ui5 build --clean-dest` into `app/javascript/dist/` |
| `npm run ts-typecheck -w javascript` | `tsc --noEmit` |
| `npm run lint -w javascript` | `eslint webapp` |
| `npm run ui5lint -w javascript` | UI5 linter (deprecated APIs, manifest and view issues) |
| `node scripts/check-links.js app/performance-review/webapp/model/data/<subject>` | checks every URL in a subject's data |
| `node scripts/check-examples.js <topic.json>` | runs the JavaScript examples of a topic file and prints their output |

## Project layout

```
.claude/rules/     rules for writing content (sources, data format)
docs/              source skill matrices (.docx), one per subject
steps.md           roadmap: move to CAP, own OData service, login, BTP deployment
scripts/           link checker and example runner
package.json       workspace root and CAP project; `npm start` runs everything
db/                CAP data models, one folder per subject
  javascript/      namespace javascript
    schema.cds     Topics, Levels (code list), Questions, Answers, Examples, Sources
    data/          initial data: javascript-Topics.json, javascript-Levels.json, javascript-Questions.json
srv/               CAP services
  javascript-service.cds   read-only JavaScriptService at /odata/v4/javascript (search on title via @cds.search)
_i18n/i18n.properties     labels used in the CDS annotations ({i18n>key})
app/
  index.html       local Fiori launchpad (sap.ushell sandbox from the UI5 CDN), served at /
  fioriSandboxAppConfig.json   the launchpad tiles (one per app)
  services.cds     loads every app's annotations.cds into the CAP model
app/javascript/    JavaScript app: Fiori elements List Report + Object Page, mounted at /javascript
  annotations.cds  the UI: filter bar, table columns, sort order, object page header and sections
  package.json ui5.yaml tsconfig.json eslint.config.mjs
  webapp/
    manifest.json  OData V4 model, Fiori elements routing in a FlexibleColumnLayout, launchpad inbound JavaScript-display
    Component.ts   extends sap.fe.core.AppComponent (no own views or controllers)
    i18n/          app title and description
app/performance-review/   old app, set aside
  package.json     UI5 app scripts and dev dependencies
  ui5.yaml tsconfig.json eslint.config.mjs
  webapp/          the UI5 app
    controller/    page controllers (TypeScript)
    view/          XML views
    model/         data loading, search, formatters
      data/        all content as JSON, one folder per subject
    control/       one custom control (search suggestion row)
    css/ i18n/     styles and UI texts
```

## Glossary

- **UI5 Tooling**: SAP's CLI (`ui5`) that serves, builds and links the UI5 framework libraries. It is configured in `ui5.yaml`.
- **Fiori elements** (`sap.fe`): SAP's UI templates that build whole pages (List Report, Object Page) from OData metadata and annotations. The JavaScript app is built this way.
- **Annotations**: `@UI.*` / `@Common.*` terms in CDS (`app/javascript/annotations.cds`) that tell Fiori elements what to show: `UI.LineItem` = table columns, `UI.SelectionFields` = filters, `UI.HeaderInfo` / `UI.Facets` = object page.
- **Code list**: a small entity with `code` + `name` (`sap.common.CodeList`), used for values like the level, so the UI shows a name, a dropdown and a color (`criticality`).
- **Component**: the entry class of a UI5 app. It reads `manifest.json` and starts the router.
- **manifest.json** (app descriptor): declares the app ID, libraries, models, routes and CSS.
- **XML view**: the declarative UI of a page (`app/performance-review/webapp/view/*.view.xml`). Each view has a controller.
- **JSONModel**: a UI5 model that holds plain JSON. Views bind to it with `{modelName>/path}`.
- **Router**: maps the URL hash (`#/odata/v2-batch/what-is-batch`) to views (targets).
- **i18n**: the UI texts in `app/performance-review/webapp/i18n/i18n.properties`, used in views as `{i18n>key}`.
