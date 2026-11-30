import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import UIComponent from "sap/ui/core/UIComponent";
import { LayoutType } from "sap/f/library";
import { Router$RouteMatchedEvent } from "sap/ui/core/routing/Router";
import { Route } from "../model/const";

/**
 * Controller of the root view: owns the `FlexibleColumnLayout` and decides
 * how many columns are shown for the current route.
 *
 * @namespace javascript.controller
 */
export default class App extends Controller {
  /**
   * Creates the `appView` model with the current column layout (starting with the
   * list only) and listens to every route match to update it.
   */
  public onInit(): void {
    this.getView()?.setModel(new JSONModel({ layout: LayoutType.OneColumn }), "appView");
    UIComponent.getRouterFor(this).attachRouteMatched(this.onRouteMatched, this);
  }

  /**
   * Sets the column layout for the matched route: list and detail side by side
   * on the detail route, the full-width list on every other route.
   *
   * @param event The router's routeMatched event; its `name` parameter is the matched route.
   */
  private onRouteMatched(event: Router$RouteMatchedEvent): void {
    const layout = event.getParameter("name") === Route.Detail ? LayoutType.TwoColumnsMidExpanded : LayoutType.OneColumn;
    (this.getView()?.getModel("appView") as JSONModel).setProperty("/layout", layout);
  }
}
