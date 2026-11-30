import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import formatter from "../model/formatter";

interface DetailRouteArgs {
  questionId: string;
}

/**
 * @namespace javascript.controller
 */
export default class Detail extends Controller {
  public formatter = formatter;

  public onInit(): void {
    UIComponent.getRouterFor(this).getRoute("detail")?.attachPatternMatched(this.onRouteMatched, this);
  }

  private onRouteMatched(event: Route$PatternMatchedEvent): void {
    const { questionId } = event.getParameter("arguments") as DetailRouteArgs;
    // Only the question's short fields and its topic title; the answer is loaded later, here only.
    this.getView()?.bindElement({
      path: `/Questions('${questionId.replace(/'/g, "''")}')`,
      parameters: {
        $select: "ID,title,level",
        $expand: "topic($select=ID,title)"
      }
    });
  }

  public onClose(): void {
    UIComponent.getRouterFor(this).navTo("list");
  }
}
