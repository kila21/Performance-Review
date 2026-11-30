import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import UIComponent from "sap/ui/core/UIComponent";
import { LayoutType } from "sap/f/library";
import { Router$RouteMatchedEvent } from "sap/ui/core/routing/Router";

/**
 * @namespace javascript.controller
 */
export default class App extends Controller {
  public onInit(): void {
    this.getView()?.setModel(new JSONModel({ layout: LayoutType.OneColumn }), "appView");
    UIComponent.getRouterFor(this).attachRouteMatched(this.onRouteMatched, this);
  }

  /** Full-width list on the list route; list + detail side by side on the detail route. */
  private onRouteMatched(event: Router$RouteMatchedEvent): void {
    const layout = event.getParameter("name") === "detail" ? LayoutType.TwoColumnsMidExpanded : LayoutType.OneColumn;
    (this.getView()?.getModel("appView") as JSONModel).setProperty("/layout", layout);
  }
}
