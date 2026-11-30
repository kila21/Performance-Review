import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Controller from "sap/ui/core/mvc/Controller";
import { ValueState } from "sap/ui/core/library";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import { Level, LEVEL_STATES, LEVEL_TEXT_KEYS } from "./const";

/**
 * Formatter functions for the views. A controller exposes them as its `formatter`
 * property, and the views call them as `.formatter.<name>`.
 * UI5 calls formatters with the controller as `this`.
 */
export default {
  /**
   * Returns the display text of a level from the i18n bundle, e.g. `"basic"` → "Basic".
   *
   * @param level The level value from the OData service, or `null` while not loaded.
   * @returns The translated text; the raw value if the bundle is not available; "" for no level.
   */
  levelText(this: Controller, level: Level | null): string {
    if (!level) {
      return "";
    }
    const model = this.getOwnerComponent()?.getModel("i18n") as ResourceModel | undefined;
    const bundle = model?.getResourceBundle() as ResourceBundle | undefined;
    return bundle?.getText(LEVEL_TEXT_KEYS[level]) ?? level;
  },

  /**
   * Returns the ObjectStatus state (color) of a level, see {@link LEVEL_STATES}.
   *
   * @param level The level value from the OData service, or `null` while not loaded.
   * @returns `Success`, `Warning` or `Error`; `None` for no or an unknown level.
   */
  levelState(level: Level | null): ValueState {
    return (level && LEVEL_STATES[level]) || ValueState.None;
  }
};
