import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import FilterType from "sap/ui/model/FilterType";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Table from "sap/m/Table";
import SearchField from "sap/m/SearchField";
import MultiComboBox from "sap/m/MultiComboBox";
import { ListItemBase$PressEvent } from "sap/m/ListItemBase";
import formatter from "../model/formatter";
import { FILTER_LEVELS, Route } from "../model/const";

/**
 * Controller of the list page (begin column): the questions table with its
 * filter bar and server-side paging.
 *
 * @namespace javascript.controller
 */
export default class List extends Controller {
  /** Formatter functions used in List.view.xml as `.formatter.<name>`. */
  public formatter = formatter;

  /**
   * Creates the `listView` model: the page title and the options of the level filter.
   * The level options come from {@link FILTER_LEVELS}, so they are not repeated in the view.
   */
  public onInit(): void {
    const levels = FILTER_LEVELS.map((key) => ({ key }));
    this.getView()?.setModel(new JSONModel({ title: "", levels }), "listView");
  }

  /**
   * Called by the table after every page load or filter change.
   * Sets the page title to "Questions (n)", with n being the `$count` the server
   * returns for the current filters, or to "Questions" while the count is unknown.
   */
  public onUpdateFinished(): void {
    const count = this.getTableBinding()?.getHeaderContext()?.getProperty("$count") as number | undefined;
    const title = count === undefined ? this.getText("listTitle") : this.getText("listTitleCount", [String(count)]);
    (this.getView()?.getModel("listView") as JSONModel).setProperty("/title", title);
  }

  /**
   * Builds one filter from the filter bar and applies it to the table binding,
   * which sends it to the server as `$filter` and reloads the first page.
   *
   * - Search: the question title contains the text, ignoring case
   *   (`contains(tolower(title),tolower('...'))`).
   * - Topic and level: any of the selected values (OR).
   * - The three filters are combined with AND. Empty filters are left out.
   */
  public onFilterChange(): void {
    const filters: Filter[] = [];

    const query = this.control<SearchField>("searchField")?.getValue().trim() ?? "";
    if (query) {
      filters.push(new Filter({ path: "title", operator: FilterOperator.Contains, value1: query, caseSensitive: false }));
    }

    const topics = this.control<MultiComboBox>("topicSelect")?.getSelectedKeys() ?? [];
    if (topics.length > 0) {
      filters.push(this.anyOf("topic_ID", topics));
    }

    const levels = this.control<MultiComboBox>("levelSelect")?.getSelectedKeys() ?? [];
    if (levels.length > 0) {
      filters.push(this.anyOf("level", levels));
    }

    this.getTableBinding()?.filter(filters.length > 0 ? new Filter({ filters, and: true }) : [], FilterType.Application);
  }

  /**
   * Handler of the "Clear filters" button: empties the search field and both
   * multi-selects, then reloads the table without filters.
   */
  public onClearFilters(): void {
    this.control<SearchField>("searchField")?.setValue("");
    this.control<MultiComboBox>("topicSelect")?.setSelectedKeys([]);
    this.control<MultiComboBox>("levelSelect")?.setSelectedKeys([]);
    this.onFilterChange();
  }

  /**
   * Handler of a table row press: opens the question in the detail column.
   *
   * @param event The press event of the pressed row; its binding context is the question.
   */
  public onQuestionPress(event: ListItemBase$PressEvent): void {
    const questionId = event.getSource().getBindingContext()?.getProperty("ID") as string;
    UIComponent.getRouterFor(this).navTo(Route.Detail, { questionId });
  }

  /**
   * Creates an OR filter that matches when `path` equals any of `keys`.
   *
   * @param path The property to filter on, e.g. `topic_ID`.
   * @param keys The accepted values; must not be empty.
   * @returns The combined filter, e.g. `(topic_ID eq 'dom' or topic_ID eq 'arrays')`.
   */
  private anyOf(path: string, keys: string[]): Filter {
    return new Filter({ filters: keys.map((key) => new Filter(path, FilterOperator.EQ, key)), and: false });
  }

  /**
   * Typed version of `byId`, which itself only returns the generic `UI5Element`.
   *
   * @param id The control ID inside List.view.xml, e.g. `searchField`.
   * @returns The control cast to `T`, or `undefined` if it doesn't exist.
   */
  private control<T>(id: string): T | undefined {
    return this.byId(id) as T | undefined;
  }

  /**
   * Returns the OData V4 list binding of the questions table.
   *
   * @returns The binding of the table's `items`, or `undefined` before the table is bound.
   */
  private getTableBinding(): ODataListBinding | undefined {
    return this.control<Table>("questionTable")?.getBinding("items") as ODataListBinding | undefined;
  }

  /**
   * Reads a text from the app's i18n bundle.
   *
   * @param key The key in i18n/i18n.properties.
   * @param args Values for the `{0}`, `{1}`, ... placeholders in the text.
   * @returns The text, or the key itself if the bundle is not available.
   */
  private getText(key: string, args?: string[]): string {
    const model = this.getOwnerComponent()?.getModel("i18n") as ResourceModel | undefined;
    const bundle = model?.getResourceBundle() as ResourceBundle | undefined;
    return bundle?.getText(key, args) ?? key;
  }
}
