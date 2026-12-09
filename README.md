# Performance Review

An interview-prep project: practice questions per subject, taken from the skill-matrix documents in [`docs/`](docs/). It is being rebuilt as **one SAP Fiori app per subject on our own CAP OData service**, started from a local Fiori launchpad. JavaScript is the first app; OData, SAP BTP and SAPUI5 follow. See [`steps.md`](steps.md) for the roadmap.

## Features (JavaScript app)

- **Launchpad**: a local SAP Fiori launchpad with a tile per app.
- **Question list** (Fiori elements List Report): search in the question titles, Topic and Level dropdown filters, the question count, server-side paging (20 rows per request, the next 20 load when you scroll to the end), grouped by topic (a header per topic, in the doc's order) and sorted by level inside each topic (Basic first, then Advanced, then Expert); a column sort chosen in the table settings comes first and turns the groups off. The title is bold, the level colored, and the row of the question open beside the list is highlighted.
- **Question page** (Object Page) beside the list in a flexible column layout: the short answer under the title, topic and level in the header, then
  - **Explanation**: the answer with subheadings, short paragraphs, bullet and numbered lists, bold key terms, inline code and short code blocks, plus key points as a checklist; an orange "Partly answered" strip when the official sources only cover part of the question,
  - **Examples**: syntax-highlighted, read-only code (`sap.ui.codeeditor`), the console output it prints and a short explanation,
  - **Best practices & pitfalls**: colored callouts (green best practice, orange pitfall, blue note),
  - **Sources**: links to the official pages the answer is based on.
- **Levels** come from the doc's columns: Basic, Advanced, Expert.

Answers so far: the 14 Syntax questions, all 24 Arrays questions (3 of them partly answered), all 33 Functions questions (5 partly answered), all 9 Scope & closure questions, all 10 Async behavior questions, all 21 Data types questions (1 partly answered), all 17 Expressions & operators questions (1 partly answered) and all 11 Objects questions (2 partly answered). Every answer comes from an opened official source (see `.claude/rules/content-sources.md`).

## Content

| Subject    | Topics | Questions | Levels | Where |
|------------|-------:|----------:|--------|-------|
| JavaScript | 16     | 196       | 126 basic, 45 advanced, 25 expert; answered: Syntax (14 questions, 52 examples), Arrays (24 questions, 3 partly answered, 75 examples), Functions (33 questions, 5 partly answered, 100 examples), Scope & closure (9 questions, 26 examples), Async behavior (10 questions, 33 examples), Data types (21 questions, 1 partly answered, 63 examples), Expressions & operators (17 questions, 1 partly answered, 51 examples), Objects (11 questions, 2 partly answered, 35 examples) | `db/javascript/data/` (CAP) |
| SAPUI5     | 28     | 264       | 136 elementary, 128 basic | old app, `app/performance-review/webapp/model/data/` |
| SAP BTP    | 28     | 94        | 20 elementary, 56 basic, 18 advanced (12 pending) | old app |
| OData      | 18     | 67        | 33 elementary, 34 basic | old app |

The JavaScript count is from 2026-12-01, the others from 2026-11-25. The old app (`app/performance-review`, freestyle UI5 on static JSON) is set aside; its content moves to CAP subject by subject.

## Tech stack

| Part | What is used |
|------|--------------|
| Backend | SAP CAP (`@sap/cds` 9), OData V4, SQLite (in memory) for development |
| Data model | CDS in `db/<subject>/`, initial data as JSON in `db/<subject>/data/` |
| UI | SAP Fiori elements (`sap.fe`, List Report + Object Page) on SAPUI5 1.154.0, theme `sap_horizon` |
| UI definition | CDS annotations in `app/<app>/annotations.cds`, labels in `_i18n/`; custom Object Page sections (XML fragments + TypeScript formatter) in `app/<app>/webapp/ext/` |
| Launchpad | SAP Fiori launchpad sandbox (`sap.ushell`, from the UI5 CDN) in `app/index.html` |
| Dev server | `cds watch` + `cds-plugin-ui5` (serves the service, the launchpad and every app on port 4004) |
| App tooling | UI5 Tooling (`@ui5/cli` v4), TypeScript via `ui5-tooling-transpile` |
| Checks | `tsc --noEmit`, ESLint with `typescript-eslint`, `@ui5/linter` (per app) |

## Getting started

Prerequisites: Node.js (a current LTS release) and npm.

```sh
npm install        # installs CAP, UI5 Tooling, TypeScript, linters, ... (npm workspaces: root + app/*)
npm start          # cds watch on http://localhost:4004, opens the launchpad with the JavaScript tile
```
