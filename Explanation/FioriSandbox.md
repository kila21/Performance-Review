# Fiori Sandbox (local launchpad)

A local SAP Fiori launchpad, like Work Zone on BTP. It shows one tile per app and opens the app when you click its tile.

Run `npm start` (repo root) and it opens at http://localhost:4004.

## The 3 parts

| File | Job |
|------|-----|
| `app/index.html` | The launchpad page. Starts UI5 in sandbox mode. |
| `app/fioriSandboxAppConfig.json` | The list of tiles: which apps exist and where they live. |
| `app/<app>/webapp/manifest.json` | Each app's tile text and icon, and its intent (`inbound`). |

## 1. `app/index.html`

```html
<!-- 1. Sets up the sandbox before UI5 starts -->
<script src="https://ui5.sap.com/1.154.0/resources/sap/ushell/sandbox/SandboxBootTask.js"></script>

<!-- 2. Normal UI5 bootstrap -->
<script
  id="sap-ui-bootstrap"
  src="https://ui5.sap.com/1.154.0/resources/sap-ui-core.js"
  data-sap-ui-boot-manifest="sap/ushell/sandbox/sandboxManifest.json"
  data-sap-ui-resource-roots='{"javascript": "/javascript/"}'
  ...
></script>
```

- **`SandboxBootTask.js`**: prepares the sandbox configuration.
- **`data-sap-ui-boot-manifest`**: starts the launchpad shell (`sap.ushell`) instead of a single app.
- **`data-sap-ui-resource-roots`**: says where the code of each app lives. `"javascript"` is the app ID from `manifest.json`, and `/javascript/` is the URL where it's served.
- The version (`1.154.0`) is pinned, so everyone gets the same UI5.

## 2. `app/fioriSandboxAppConfig.json`

```json
{
  "tiles": [
    { "semanticObject": "JavaScript", "action": "display", "rootPath": "/javascript/" }
  ]
}
```

- **`semanticObject` + `action`**: the app's intent. Clicking the tile opens `#JavaScript-display`.
- **`rootPath`**: the URL of the app folder (where `manifest.json` is served).

## 3. The app's `manifest.json`

```json
"crossNavigation": {
  "inbounds": {
    "JavaScript-display": {
      "semanticObject": "JavaScript",
      "action": "display",
      "title": "{{appTitle}}",
      "icon": "sap-icon://syntax"
    }
  }
}
```

The `semanticObject` and `action` **must match** the tile in `fioriSandboxAppConfig.json`. The tile's title, subtitle and icon come from here.

## Who serves `/javascript`?

`cds-plugin-ui5` (root `devDependencies`). It finds every app in `app/*` (npm workspaces) and serves it inside the CAP server. So the launchpad, the apps and the OData service all run on **port 4004**, with no proxy and no CORS setup.

## How a click flows

```
Click tile → #JavaScript-display → manifest inbound matches
→ app loads from /javascript/ → app calls /odata/v4/javascript/
```

## Adding a new app (example: SAPUI5)

1. Create the app in `app/sapui5` with an inbound `SAPUI5-display` in its `manifest.json`.
2. Add a tile to `app/fioriSandboxAppConfig.json`:
   ```json
   { "semanticObject": "SAPUI5", "action": "display", "rootPath": "/sapui5/" }
   ```
3. Add the app to the resource roots in `app/index.html`:
   ```html
   data-sap-ui-resource-roots='{"javascript": "/javascript/", "sapui5": "/sapui5/"}'
   ```
