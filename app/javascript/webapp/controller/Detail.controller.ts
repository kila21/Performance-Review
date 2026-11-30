import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import formatter from "../model/formatter";
import { Route } from "../model/const";

/** Arguments of the detail route `questions/{questionId}`. */
interface DetailRouteArgs {
  questionId: string;
}

/**
 * Controller of the detail page (mid column): shows one question.
 *
 * @namespace javascript.controller
 */
export default class Detail extends Controller {
  /** Formatter functions used in Detail.view.xml as `.formatter.<name>`. */
  public formatter = formatter;

  /** Listens to the detail route, so the page rebinds whenever another question is opened. */
  public onInit(): void {
    UIComponent.getRouterFor(this).getRoute(Route.Detail)?.attachPatternMatched(this.onRouteMatched, this);
  }

  /**
   * Binds the view to the question in the URL, e.g. `/Questions('arrow-functions')`.
   * Only the short fields and the topic title are requested; the answer is not loaded yet.
   * Single quotes in the ID are doubled, as OData key literals require.
   *
   * @param event The patternMatched event of the detail route; its arguments hold `questionId`.
   */
  private onRouteMatched(event: Route$PatternMatchedEvent): void {
    const { questionId } = event.getParameter("arguments") as DetailRouteArgs;
    this.getView()?.bindElement({
      path: `/Questions('${questionId.replace(/'/g, "''")}')`,
      parameters: {
        $select: "ID,title,level",
        $expand: "topic($select=ID,title)"
      }
    });
  }

  /** Handler of the close button: goes back to the list route, which shows the full-width list. */
  public onClose(): void {
    UIComponent.getRouterFor(this).navTo(Route.List);
  }
}
