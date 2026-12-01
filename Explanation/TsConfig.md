# TypeScript configuration

The project has **two kinds** of `tsconfig.json`, because the code runs in two places:

| File | For | Runs in |
|------|-----|---------|
| `tsconfig.json` (root) | CAP server code (`srv/`, scripts) | Node.js |
| `app/<app>/tsconfig.json` | the UI5 app (`webapp/`) | the browser |

## Root `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true,
    "sourceMap": true,
    "allowJs": true,
    "paths": { "#cds-models/*": ["./@cds-models/*"] }
  },
  "exclude": ["app", "node_modules"]
}
```

| Setting | What it means |
|---------|---------------|
| `target: ESNext` | Output modern JavaScript. Node can run it. |
| `module` / `moduleResolution: NodeNext` | Find and load modules the way Node does. |
| `esModuleInterop` | Allows `import cds from '@sap/cds'` for older (CommonJS) packages. |
| `forceConsistentCasingInFileNames` | Error on `./Foo` vs `./foo`. Windows ignores the difference, Linux doesn't. |
| `strict` | Turns on all strict type checks. |
| `skipLibCheck` | Skip checking types inside `node_modules`. Faster, and fewer errors that aren't ours. |
| `sourceMap` | The debugger shows the `.ts` lines, not the compiled JS. |
| `allowJs` | `.js` and `.ts` files can be mixed. |
| `paths: #cds-models/*` | Short import for the types that `cds-typer` generates from our CDS models (folder `@cds-models/`). |
| `exclude: app, node_modules` | Don't check the UI apps with this config. They have their own. |

### `#cds-models` in short

`cds-typer` reads our CDS and writes TypeScript types to `@cds-models/`. Then server code can do:

```ts
import { Questions } from '#cds-models/javascript';
```

It works in two places:
- **Editor / `tsc`**: through `paths` in `tsconfig.json`.
- **Runtime (Node)**: through `"imports"` in the root `package.json`.

### Why `exclude: ["app"]`?

Without `include`, a tsconfig covers **every** `.ts` file below it. The UI5 files in `app/` would then be checked with Node settings and without UI5 types, which gives false errors like `Cannot find module 'sap/fe/core/AppComponent'`. Excluding `app` leaves those files to the app's own tsconfig.

## App `tsconfig.json` (`app/javascript/tsconfig.json`)

| Setting | What it means |
|---------|---------------|
| `target: es2023`, `module: es2022` | Modern browser JavaScript. |
| `moduleResolution: bundler` | Resolve imports like a build tool does. UI5 Tooling handles loading. |
| `types: ["@sapui5/types"]` | Adds the UI5 types (`sap/m/...`, `sap/fe/...`). |
| `paths: javascript/*` | `javascript/...` (the app ID) points to `./webapp/...`. |
| `rootDir` / `include: ./webapp` | Only the app's own code is checked. |
| `strictPropertyInitialization: false` | Class fields don't need a value in the constructor (common in UI5 controllers). |
| `composite` | Allows incremental builds (`tsconfig.tsbuildinfo`). |

The `.ts` files are compiled to JS by `ui5-tooling-transpile` when the app is served or built. `tsc` is only used for checking:

```sh
npm run ts-typecheck -w javascript
```
