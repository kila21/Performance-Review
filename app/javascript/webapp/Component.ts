import AppComponent from "sap/fe/core/AppComponent";

/**
 * The app's component. Fiori elements' AppComponent reads manifest.json and builds the
 * List Report and Object Page from the OData service's annotations
 * (app/javascript/annotations.cds); there are no own views or controllers.
 *
 * @namespace javascript
 */
export default class Component extends AppComponent {
  public static metadata = {
    manifest: "json"
  };
}
