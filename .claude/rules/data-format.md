# Data format (CAP initial data)

Content lives in `db/<subject>/data/<namespace>-<Entity>.json` (JavaScript: `db/javascript/data/javascript-*.json`), modelled in `db/<subject>/schema.cds`. Files are JSON arrays, 2-space indented, rows sorted by question order and `position`.

## Entities per question
- `Answers`: one row. `summary`, `description`, and `pendingNote` only when the allowed sources cover the question partly: one or two sentences on what is still missing (inline markup only). The question page shows it as an orange "Partly answered" strip above the explanation.
- `KeyPoints`: short checklist items (`position`, `text`).
- `Examples`: `position`, `title`, `language`, `code`, `output`, `explanation`. `output` is the real output of running the code with Node, never written by hand.
- `Tips`: `position`, `kind_code` (`best-practice`, `pitfall`, `note`), `text`.
- `Sources`: `position`, `title` (`MDN: ...`, `javascript.info: ...`), `url`: a full URL that was opened (see `content-sources.md`).

## Text format
`summary` is shown in the Object Page header, which renders plain text only: **no markup at all** (no backticks, no stars). One or two sentences.

`description` is rendered by `app/javascript/webapp/ext/formatter.ts`. Write it for humans to read, not as one wall of text:
- Start with one short sentence that answers the question.
- Then sections, each starting with a `### Subheading` block.
- Blocks are separated by a blank line. A block whose lines all start with `- ` is a bullet list, `1. ` (any number) a numbered list; a block wrapped in ```` ``` ```` lines is a code block (no blank lines inside it); any other block is a paragraph. Keep code blocks short: runnable code belongs in `Examples`.
- Inline: `` `code` `` for code, `**bold**` for the key terms. Bold may contain code (``**returns `undefined`**``); code spans can't contain a backtick.
- Prefer short paragraphs and lists over long paragraphs. Explain in plain words what a term means before using it.

Key points, tips and example explanations are single blocks: inline `` `code` `` and `**bold**` only.
