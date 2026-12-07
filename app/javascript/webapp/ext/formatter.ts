/**
 * Formatters for the custom Object Page sections (`ext/fragment/*.fragment.xml`).
 *
 * Answer texts are plain text: a blank line starts a new paragraph, and `backticks`
 * mark inline code. These functions turn that into the small HTML subset that
 * `sap.m.FormattedText` and `sap.m.MessageStrip` (with `enableFormattedText`) render.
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
 * Escapes a text and turns each `backtick` span into a `<code>` element.
 *
 * @param text - Plain text that may contain `backtick` spans.
 * @returns Safe HTML with `<code>` elements.
 */
const inlineHtml = (text: string): string =>
  escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");

/**
 * Turns a multi-paragraph text into `<p>` elements with inline `<code>`.
 *
 * @param text - Plain text; a blank line separates paragraphs.
 * @returns One `<p>` per paragraph.
 */
const paragraphsHtml = (text: string): string =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${inlineHtml(paragraph.trim())}</p>`)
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
