/**
 * Formatters for the custom Object Page sections (`ext/fragment/*.fragment.xml`).
 *
 * Answer texts use a small Markdown subset (see `.claude/rules/data-format.md`):
 * - blocks are separated by a blank line;
 * - a block starting with `### ` is a subheading;
 * - a block wrapped in ``` lines is a code block (no blank lines inside);
 * - a block whose lines all start with `- ` is a bullet list, `1. ` a numbered list;
 * - any other block is a paragraph;
 * - inline: `backticks` mark code, `**double stars**` mark bold text.
 * These functions turn that into the HTML subset that `sap.m.FormattedText` and
 * `sap.m.MessageStrip` (with `enableFormattedText`) render.
 */

/**
 * Escapes the characters that have a meaning in HTML.
 *
 * @param text - Plain text.
 * @returns The text with `&`, `<`, `>` and `"` replaced by HTML entities.
 */
const escapeHtml = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Escapes a text and formats its inline markup: each `backtick` span becomes a `<code>`
 * element, and each `**double star**` span outside code becomes `<strong>`.
 *
 * @param text - Plain text that may contain `backtick` and `**bold**` spans.
 * @returns Safe HTML with `<code>` and `<strong>` elements.
 */
const inlineHtml = (text: string): string => {
  // Code spans are swapped for placeholders first, so `**` inside code is never treated
  // as bold, while a bold span may still contain code (**returns `undefined`**).
  const codes: string[] = [];
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, (_match, code: string) => `\u0000${codes.push(code) - 1}\u0000`)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\u0000(\d+)\u0000/g, (_match, i: string) => `<code>${codes[Number(i)]}</code>`);
};

/**
 * Formats one block of an answer text: a code block, a subheading, a list or a paragraph.
 *
 * @param block - The block's text, without the surrounding blank lines.
 * @returns `<pre>`, `<h4>`, `<ul>`, `<ol>` or `<p>` HTML.
 */
const blockHtml = (block: string): string => {
  if (block.startsWith("```") && block.endsWith("```")) {
    const code = block.slice(3, -3).replace(/^[^\n]*\n/, "").replace(/\n$/, "");
    return `<pre><code>${escapeHtml(code)}</code></pre>`;
  }
  if (block.startsWith("### ")) {
    return `<h4>${inlineHtml(block.slice(4))}</h4>`;
  }
  const lines = block.split("\n");
  if (lines.every((line) => line.startsWith("- "))) {
    return `<ul>${lines.map((line) => `<li>${inlineHtml(line.slice(2))}</li>`).join("")}</ul>`;
  }
  if (lines.every((line) => /^\d+\. /.test(line))) {
    return `<ol>${lines.map((line) => `<li>${inlineHtml(line.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
  }
  return `<p>${inlineHtml(block)}</p>`;
};

/**
 * Turns a multi-block answer text into HTML.
 *
 * @param text - Answer text; a blank line separates blocks.
 * @returns The blocks as `<h4>`, `<ul>` and `<p>` elements.
 */
const paragraphsHtml = (text: string): string =>
  text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map(blockHtml)
    .join("");

// UI5 calls formatters with `this` set to the control, so the functions below must not
// use `this`; shared logic lives in the helpers above.
export default {
  /**
   * Formats a multi-paragraph answer text for `sap.m.FormattedText`.
   *
   * @param text - Plain text; a blank line separates paragraphs.
   * @returns One `<p>` per paragraph with inline `<code>`, or `""` if there is no text.
   */
  paragraphs(text?: string | null): string {
    return text ? paragraphsHtml(text) : "";
  },

  /**
   * Formats one short text, such as a key point, a tip or an example explanation.
   *
   * @param text - Plain text that may contain `backtick` spans.
   * @returns Safe HTML with inline `<code>`, or `""` if there is no text.
   */
  inline(text?: string | null): string {
    return text ? inlineHtml(text) : "";
  },

  /**
   * Tells whether a value has text, for `visible` bindings.
   * Used instead of expression bindings (`{= ... }`), which the Fiori elements templating
   * can evaluate once before the data is loaded.
   *
   * @param text - The bound value.
   * @returns `true` if the value is a non-empty string, otherwise `false`.
   */
  hasText(text?: string | null): boolean {
    return !!text;
  },

  /**
   * Formats the answer text, or a placeholder when the question has no answer yet.
   * One binding decides what is shown, so no `visible` toggle is needed.
   *
   * @param text - The answer description (plain text; a blank line separates paragraphs).
   * @param placeholder - The text to show when there is no answer, such as "No answer yet".
   * @returns The answer as `<p>` paragraphs, or the placeholder in an `<em>` paragraph.
   */
  answerHtml(text?: string | null, placeholder?: string | null): string {
    if (text) {
      return paragraphsHtml(text);
    }
    return placeholder ? `<p><em>${escapeHtml(placeholder)}</em></p>` : "";
  },

  /**
   * Formats the "partly answered" warning: a bold label followed by the pending note.
   *
   * @param label - The label, such as "Partly answered:".
   * @param note - What the allowed sources don't cover yet (inline markup allowed).
   * @returns Safe HTML for a `sap.m.MessageStrip` with `enableFormattedText`, or `""`.
   */
  pendingHtml(label?: string | null, note?: string | null): string {
    return note ? `<strong>${escapeHtml(label ?? "")}</strong> ${inlineHtml(note)}` : "";
  },

  /**
   * Returns a label only when a value exists, for example the "Key points" heading only
   * for questions that have an answer.
   *
   * @param value - The value the label depends on.
   * @param label - The label text.
   * @returns The label if `value` is set, otherwise `""`.
   */
  textIf(value?: string | null, label?: string | null): string {
    return value ? label ?? "" : "";
  },

  /**
   * Picks the `sap.ui.codeeditor.CodeEditor` mode for an example.
   *
   * @param language - The example's language, such as `javascript` or `json`.
   * @returns The language, or `"javascript"` if none is set.
   */
  codeType(language?: string | null): string {
    return language || "javascript";
  },

  /**
   * Maps a tip kind to the `sap.m.MessageStrip` type, which sets the color and icon.
   *
   * @param kind - The `TipKinds` code: `best-practice`, `pitfall` or `note`.
   * @returns `"Success"` (green) for a best practice, `"Warning"` (orange) for a pitfall,
   *   and `"Information"` (blue) for a note or an unknown kind.
   */
  tipType(kind?: string | null): string {
    switch (kind) {
      case "best-practice":
        return "Success";
      case "pitfall":
        return "Warning";
      default:
        return "Information";
    }
  },

  /**
   * Builds the numbered heading of an example.
   *
   * @param position - The example's position (1, 2, ...).
   * @param title - The example's title.
   * @returns `"<position>. <title>"`, or just the title if there is no position.
   */
  exampleTitle(position?: number | null, title?: string | null): string {
    return position ? `${position}. ${title ?? ""}` : title ?? "";
  }
};
