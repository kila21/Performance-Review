# UI apps

User decision (2026-11-30), after a freestyle app was built without asking.

- UI apps on our OData services are **Fiori elements** (`sap.fe`, OData V4). List/detail means **List Report + Object Page** in a FlexibleColumnLayout.
- Put UI behaviour in this order:
  1. CDS annotations in `app/<app>/annotations.cds` (loaded through `app/services.cds`). Texts come from the root `_i18n/i18n.properties`.
  2. `manifest.json` settings (`controlConfiguration`, table settings, page settings).
  3. Extensions (custom sections, custom columns, controller extensions) only for what annotations and settings can't do.
- Use freestyle UI5 only when the user asks for it. When a UI requirement could be built either way, ask before building.
- Enum-like values shown in the UI (levels, statuses) are code lists (`sap.common.CodeList`) with a `criticality` field, not CDS enums.
- Keep the apps' TypeScript setup (`ui5-tooling-transpile`) for extensions.
