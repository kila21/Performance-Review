import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Controller from "sap/ui/core/mvc/Controller";
import ResourceModel from "sap/ui/model/resource/ResourceModel";

type Level = "elementary" | "basic" | "advanced" | "expert";

const LEVEL_TEXT_KEYS: Record<Level, string> = {
  elementary: "levelElementary",
  basic: "levelBasic",
  advanced: "levelAdvanced",
  expert: "levelExpert"
};

/** Formatters are called with the controller as `this`. */
export default {
  levelText(this: Controller, level: Level | null): string {
    if (!level) {
      return "";
    }
    const model = this.getOwnerComponent()?.getModel("i18n") as ResourceModel | undefined;
    const bundle = model?.getResourceBundle() as ResourceBundle | undefined;
    return bundle?.getText(LEVEL_TEXT_KEYS[level]) ?? level;
  },

  levelState(level: Level | null): string {
    switch (level) {
      case "expert":
        return "Error";
      case "advanced":
        return "Warning";
      case "basic":
      case "elementary":
        return "Success";
      default:
        return "None";
    }
  }
};
