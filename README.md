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
| Data | Static JSON files in `webapp/model/data/` (no backend) |

## Getting started

Prerequisites: Node.js (a current LTS release) and npm.

```sh
npm install        # installs UI5 Tooling, TypeScript, linters, ...
npm start          # dev server on http://localhost:8080, opens index.html
```

## Commands

| Command | What it does |
|---------|--------------|
| `npm start` | `ui5 serve --port 8080 -o index.html`: dev server with on-the-fly TypeScript transpiling and live reload |
| `npm run build` | `ui5 build --clean-dest`: production build into `dist/` |
| `npm run ts-typecheck` | `tsc --noEmit`: type check only |
| `npm run lint` | `eslint webapp` |
| `npm run ui5lint` | UI5 linter (deprecated APIs, manifest and view issues) |
| `node scripts/check-links.js webapp/model/data/<subject>` | checks every URL in a subject's data |
| `node scripts/check-examples.js <topic.json>` | runs the JavaScript examples of a topic file and prints their output |

## Project layout

```
.claude/rules/     rules for writing content (sources, data format)
docs/              source skill matrices (.docx), one per subject
guide/             how the project was built and how it works  ← start here
scripts/           link checker and example runner
webapp/            the UI5 app
  controller/      page controllers (TypeScript)
  view/            XML views
  model/           data loading, search, formatters
    data/          all content as JSON, one folder per subject
  control/         one custom control (search suggestion row)
  css/ i18n/       styles and UI texts
```

## Guide

The [`guide/`](guide/) folder explains the whole project, from the first command to the finished app. Read it in this order:

1. [Init project](guide/01-init-project.md): the commands that create the project from an empty folder, and what each one creates.
2. [Tooling and config](guide/02-tooling-and-config.md): `package.json`, `ui5.yaml`, `tsconfig.json`, ESLint, `manifest.json` and `index.html`, key by key.
3. [Folder structure](guide/03-folder-structure.md): every folder and file, with what it is for.
4. [Architecture](guide/04-architecture.md): how the app starts, routing, models and data flow.
5. [Code walkthrough](guide/05-code-walkthrough.md): every controller, view, model file and control explained.
6. [Content data](guide/06-content-data.md): how subjects, topics and questions are stored as JSON, and how to add a subject.
7. [Content workflow](guide/07-content-workflow.md): how answers are sourced and checked, and the two scripts.
8. [History](guide/08-history.md): the commits from the first one to now, grouped into phases.

## Glossary

- **UI5 Tooling**: SAP's CLI (`ui5`) that serves, builds and links the UI5 framework libraries. It is configured in `ui5.yaml`.
- **Component**: the entry class of a UI5 app (`webapp/Component.ts`). It reads `manifest.json` and starts the router.
- **manifest.json** (app descriptor): declares the app ID, libraries, models, routes and CSS.
- **XML view**: the declarative UI of a page (`webapp/view/*.view.xml`). Each view has a controller.
- **JSONModel**: a UI5 model that holds plain JSON. Views bind to it with `{modelName>/path}`.
- **Router**: maps the URL hash (`#/odata/v2-batch/what-is-batch`) to views (targets).
- **i18n**: the UI texts in `webapp/i18n/i18n.properties`, used in views as `{i18n>key}`.
