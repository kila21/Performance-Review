# Content sources

The app is interview prep the user must be able to trust, so every answer is based on official sources only.

## Allowed sources
- **All SAP subjects (SAPUI5, BTP, OData and future ones):** help.sap.com, SAP-docs on GitHub, developers.sap.com, cap.cloud.sap, the SAPUI5 SDK (sapui5.hana.ondemand.com / ui5.sap.com), SAP GitHub repos and npm READMEs, SAP-authored blogs on community.sap.com, and the SAP Architecture Center.
- **JavaScript:** MDN Web Docs (developer.mozilla.org, also its Markdown source on github.com/mdn/content), the ECMAScript spec (tc39.es/ecma262), the TC39 proposals repo (github.com/tc39/proposals, for the ES year of a feature), javascript.info, and jsdoc.app for JSDoc only (user decisions, 2026-12-01). If none of them covers a topic, ask the user before searching anywhere else.
- **OData only:** the official spec sites odata.org and docs.oasis-open.org are allowed as well (user decision, 2026-11-19).
- Never cite SAP-internal links (sap.sharepoint.com, wiki.wdf.sap.corp, pages.github.tools.sap) or retired ones (wiki.scn.sap.com), even when a `docs/*.docx` lists them.

## Rules
- Every URL in `sources` or `resources` must be a full URL that was actually opened in the session. Never build URLs from short IDs, and never claim a page says something it couldn't be opened to confirm.
- Write answers from the opened pages, not from memory. Re-check details such as status codes, attribute names and version-specific features against the source.
- help.sap.com pages are rendered by JavaScript, so a plain fetch proves nothing. Read and verify them through the portal content API:
  1. `https://help.sap.com/http.svc/deliverableMetadata?product_url=<product>&deliverable_url=<deliverable>&topic_url=<topic>.html&language=en-US&version=<v>` (try `Cloud`, `Latest` or empty for `<v>`; a 404 reply names the right version in `latestVersion`)
  2. `https://help.sap.com/http.svc/pagecontent?deliverable_id=<id>&buildNo=<buildNo>&file_path=<topic>.html&language=en-US&state=PRODUCTION`
  3. To find pages, use the search endpoint `https://help.sap.com/http.svc/elasticsearch?q=<terms>&product=<product>&area=content&language=en-US&state=PRODUCTION`.
  If the API fails, fall back to the SAP-docs GitHub file.
- If the allowed sources cover a question only partly, answer the covered part and set `Answers.pendingNote` to what is still missing (user decision, 2026-12-07; see `data-format.md`). Never fill the gap from memory or from a source that isn't allowed.
- Old app only: run `node scripts/check-links.js app/performance-review/webapp/model/data/<subject>` after every data change there. It must report 0 broken. It doesn't work on the CAP data.
