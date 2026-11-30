using javascript from '../db/javascript/schema';

/** Read-only OData V4 service for the JavaScript app: /odata/v4/javascript */
@readonly
service JavaScriptService @(path: 'javascript') { // relative: served at /odata/v4/javascript
  entity Topics    as projection on javascript.Topics;
  entity Questions as projection on javascript.Questions;
  entity Answers   as projection on javascript.Answers;
  entity Examples  as projection on javascript.Examples;
  entity Sources   as projection on javascript.Sources;
}
