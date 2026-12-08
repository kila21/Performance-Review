import Sorter from "sap/ui/model/Sorter";
import type Context from "sap/ui/model/Context";
import type { Table$BeforeRebindTableEvent } from "sap/fe/macros/Table";

/**
 * Handlers for the question list (List Report table), registered in `manifest.json` under
 * `controlConfiguration` → `@com.sap.vocabularies.UI.v1.LineItem` → `tableSettings`.
 * Fiori elements loads this module and calls the handlers with `this` set to the page's
 * ExtensionAPI.
 */

/**
 * The list's default order: topic in the doc's order (the groups), then level (Basic first,
 * from `Levels.sortOrder`), then ID so the order is stable for paging.
 */
const DEFAULT_ORDER = ["topicSortOrder", "levelSortOrder", "ID"];

/**
 * Group function of the topic sorter: one group header per topic.
 *
 * @param context - The row's binding context.
 * @returns The group key (topic ID) and the header text (topic title, the ID as fallback).
 */
const groupByTopic = (context: Context): { key: string; text: string } => {
  const key = String(context.getProperty("topic_ID") ?? "");
  const title = context.getProperty("topic/title") as string | undefined;
  return { key, text: title ?? key };
};

export default {
  /**
   * Runs before every table request (initial load, filter change, search, sort), so the
   * order is applied before the data is shown, together with the Level and Topic filters.
   *
   * - No sort chosen by the user: the rows are grouped by topic (a header per topic, in the
   *   doc's order) and sorted by level inside each topic, Basic first.
   * - A column sort chosen by the user comes first; the default order is only added after it
   *   as tie-breaker, without groups (a topic would otherwise appear in several groups).
   *
   * Sorting is done by the OData service, so paging keeps the order.
   *
   * @param event - The table's `beforeRebindTable` event.
   */
  onBeforeRebindTable(event: Table$BeforeRebindTableEvent): void {
    const bindingInfo = event.getParameter("collectionBindingInfo");
    if (!bindingInfo) {
      return;
    }
    const userSorters = bindingInfo.getSorters() ?? [];
    const sortedPaths = new Set(userSorters.map((sorter) => sorter.getPath()));
    for (const path of DEFAULT_ORDER) {
      if (sortedPaths.has(path)) {
        continue;
      }
      // The first sorter decides the groups (sap.ui.model.ListBinding#isGrouped).
      const group = path === "topicSortOrder" && userSorters.length === 0 ? groupByTopic : undefined;
      bindingInfo.addSorter(new Sorter(path, false, group));
    }
  }
};
