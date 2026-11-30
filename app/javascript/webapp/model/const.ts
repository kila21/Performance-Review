import { ValueState } from "sap/ui/core/library";

/**
 * Constants shared by several files of the app: question levels and route names.
 * Only values used in more than one place, or that must match another file, belong here.
 */

/**
 * Question levels, keyed by a readable name.
 * The values must match the `Level` enum in db/javascript/schema.cds.
 */
export const Level = {
  Elementary: "elementary",
  Basic: "basic",
  Advanced: "advanced",
  Expert: "expert"
} as const;

/** One of the level values, e.g. `"basic"`. */
export type Level = (typeof Level)[keyof typeof Level];

/** The i18n key (i18n/i18n.properties) of each level's display text. */
export const LEVEL_TEXT_KEYS: Record<Level, string> = {
  [Level.Elementary]: "levelElementary",
  [Level.Basic]: "levelBasic",
  [Level.Advanced]: "levelAdvanced",
  [Level.Expert]: "levelExpert"
};

/** The ObjectStatus state (color) of each level: green, orange or red. */
export const LEVEL_STATES: Record<Level, ValueState> = {
  [Level.Elementary]: ValueState.Success,
  [Level.Basic]: ValueState.Success,
  [Level.Advanced]: ValueState.Warning,
  [Level.Expert]: ValueState.Error
};

/**
 * The levels offered in the list's level filter, in this order.
 * These are the columns of docs/JavaScript.docx; `elementary` is not used there.
 */
export const FILTER_LEVELS: Level[] = [Level.Basic, Level.Advanced, Level.Expert];

/** Route names; must match `sap.ui5/routing/routes` in manifest.json. */
export const Route = {
  /** Pattern `""`: the full-width question list. */
  List: "list",
  /** Pattern `questions/{questionId}`: list and question side by side. */
  Detail: "detail"
} as const;
