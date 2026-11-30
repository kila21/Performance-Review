import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import Context from "sap/ui/model/odata/v4/Context";
import { ListItemBase$PressEvent } from "sap/m/ListItemBase";
import formatter from "../model/formatter";

/**
 * @namespace javascript.controller
 */
export default class List extends Controller {
  public formatter = formatter;

  /** Group header per topic; the list is sorted by topic/sortOrder, so each topic forms one block. */
  public groupByTopic(context: Context): { key: string; text: string } {
    return {
      key: context.getProperty("topic/ID") as string,
      text: context.getProperty("topic/title") as string
    };
  }

  public onQuestionPress(event: ListItemBase$PressEvent): void {
    const questionId = event.getSource().getBindingContext()?.getProperty("ID") as string;
    UIComponent.getRouterFor(this).navTo("detail", { questionId });
  }
}
