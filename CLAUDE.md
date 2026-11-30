# Performance Review

An interview-prep app built with SAPUI5 (TypeScript). It shows subjects (JavaScript, SAPUI5, SAP BTP, OData), each split into groups, topics and questions with answers. Content comes from the skill-matrix docs in `docs/*.docx`. The app is data-driven: a new subject is new JSON under `app/performance-review/webapp/model/data/`, with no code changes. `README.md` is the project overview, and `steps.md` is the roadmap (move to CAP, own OData service, login, BTP deployment).

## Commands
- The JavaScript app (`app/javascript`) is Fiori elements: its UI is `app/javascript/annotations.cds` (labels in `_i18n/i18n.properties`), loaded through `app/services.cds`. See `.claude/rules/ui-apps.md`.
- `npm start` (repo root) runs the CAP server (`cds watch --open index.html`, port 4004) and opens the local launchpad. It serves the local launchpad (FLP sandbox, `app/index.html`, tiles in `app/fioriSandboxAppConfig.json`) at `/`, the JavaScript app (`app/javascript`) at `/javascript`, and the JavaScript OData V4 service at `/odata/v4/javascript`. Service `@path` values must be relative (`'javascript'`): a leading `/` serves the service at `/javascript` and clashes with the app. Each subject has its own folder under `db/` (model `db/<subject>/schema.cds`, initial data `db/<subject>/data/<namespace>-<Entity>.json`) and its own service `srv/<subject>-service.cds`. JavaScript is the first: namespace `javascript`, never `performance-review`. Don't start or stop it unless asked.
- The root `package.json` only holds `start`. Each app has its own scripts in `app/<app>/package.json`: `start` (standalone `ui5 serve`), `build`, and the checks `ts-typecheck`, `lint` and `ui5lint`. Run them in the app folder or from the root with `-w`, e.g. `npm run lint -w javascript`.
- `node scripts/check-links.js app/performance-review/webapp/model/data/<subject>` checks every URL in a subject's data. Run it after editing data.
- `node scripts/check-examples.js <path-to-topic.json>` runs the JavaScript examples of a topic file.

## Working rules
- **No git actions.** Never commit, push or open PRs, and don't put commit steps in plans. The user handles git. Leave changes uncommitted and summarize them.
- **No UI verification.** Don't launch the app or take screenshots to check UI changes. Running typecheck or lint is fine. After UI edits, tell the user what to look at.
- **Keep project knowledge in this repo.** Don't save rules, notes or memories outside the project folder, for example in `~/.claude/projects/.../memory`. Add durable rules to this file or to `.claude/rules/`. Put temporary helper files in the session scratchpad and delete them when done.
- **Keep the docs current.** When you change code, config, scripts or the data format, update the docs in the same change: `README.md` for features, commands, project layout and content counts, `.claude/rules/` when the data format or content rules change, and this file when commands or paths change. Tick finished items in `steps.md`.
- **Content must be sourced.** Every answer must come from an allowed official source that was actually opened. See the content rules below.

## Detailed rules
@.claude/rules/content-sources.md
@.claude/rules/data-format.md
@.claude/rules/ui-apps.md
