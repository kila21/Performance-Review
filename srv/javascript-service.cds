using javascript from '../db/javascript/schema';

/** Read-only OData V4 service for the JavaScript app: /odata/v4/javascript */
@readonly
service JavaScriptService @(path: 'javascript') { // relative: served at /odata/v4/javascript
  entity Topics    as projection on javascript.Topics;
  entity Levels    as projection on javascript.Levels;

  /** The filter bar's search ($search) looks in the question title only. */
  @cds.search: {title}
  entity Questions as projection on javascript.Questions {
    *,
    topic.sortOrder as topicSortOrder // lets the table sort by the doc's topic order
  };

  entity Answers   as projection on javascript.Answers;
  entity Examples  as projection on javascript.Examples;
  entity Sources   as projection on javascript.Sources;
}
