using JavaScriptService as service from '../../srv/javascript-service';

/*
 * UI annotations for the JavaScript app (Fiori elements List Report + Object Page).
 * Labels come from /_i18n/i18n.properties.
 */

// ---------------------------------------------------------------------------
// Questions: List Report (filter bar + table)
// ---------------------------------------------------------------------------
annotate service.Questions with @(
  Common.SemanticKey    : [title],

  UI.SelectionFields    : [
    topic_ID,
    level_code
  ],

  UI.LineItem           : [
    {
      Value                 : title,
      Label                 : '{i18n>Question}',
      ![@UI.Importance]     : #High,
      ![@HTML5.CssDefaults] : {width: 'auto'}
    },
    {
      Value                 : topic_ID,
      Label                 : '{i18n>Topic}',
      ![@UI.Importance]     : #Medium,
      ![@HTML5.CssDefaults] : {width: '14rem'}
    },
    {
      Value                    : level_code,
      Label                    : '{i18n>Level}',
      Criticality              : level.criticality,
      CriticalityRepresentation: #WithoutIcon,
      ![@UI.Importance]        : #High,
      ![@HTML5.CssDefaults] : {width: '8rem'}
    }
  ],

  // No SortOrder here: the default order (topic groups, then level, then ID) is added before every
  // table request by webapp/ext/controller/ListReportHandlers.ts (manifest: beforeRebindTable).
  // A SortOrder here would come first, because the handler can only append sorters.
  UI.PresentationVariant: {
    MaxItems      : 20,
    Visualizations: ['@UI.LineItem']
  },

  UI.HeaderInfo         : {
    TypeName      : '{i18n>Question}',
    TypeNamePlural: '{i18n>Questions}',
    Title         : {Value: title},
    Description   : {Value: answer.summary}
  },

  UI.DataPoint #Level   : {
    Value                    : level_code,
    Title                    : '{i18n>Level}',
    Criticality              : level.criticality,
    CriticalityRepresentation: #WithoutIcon
  },

  UI.FieldGroup #Topic  : {Data: [{
    Value: topic_ID,
    Label: '{i18n>Topic}'
  }]},

  UI.HeaderFacets       : [
    {
      $Type : 'UI.ReferenceFacet',
      ID    : 'TopicHeader',
      Target: '@UI.FieldGroup#Topic'
    },
    {
      $Type : 'UI.ReferenceFacet',
      ID    : 'LevelHeader',
      Target: '@UI.DataPoint#Level'
    }
  ],

  // Explanation, Examples and Best practices & pitfalls are custom sections
  // (webapp/ext/fragment, placed before SourcesSection in manifest.json): annotations
  // can't render paragraphs with inline code, highlighted code or colored callouts.
  UI.Facets             : [{
    $Type : 'UI.ReferenceFacet',
    ID    : 'SourcesSection',
    Label : '{i18n>Sources}',
    Target: 'sources/@UI.LineItem'
  }]
);

annotate service.Questions with {
  ID             @title: '{i18n>Question}'  @UI.Hidden;
  title          @title: '{i18n>Question}';
  topicSortOrder @UI.Hidden;
  levelSortOrder @UI.Hidden;
  topic          @(
    title                          : '{i18n>Topic}',
    Common.Text                    : topic.title,
    Common.TextArrangement         : #TextOnly,
    Common.ValueListWithFixedValues: true,
    Common.ValueList               : {
      CollectionPath: 'Topics',
      Parameters    : [
        {
          $Type            : 'Common.ValueListParameterInOut',
          LocalDataProperty: topic_ID,
          ValueListProperty: 'ID'
        },
        {
          $Type            : 'Common.ValueListParameterDisplayOnly',
          ValueListProperty: 'title'
        }
      ]
    }
  );
  level          @(
    title                          : '{i18n>Level}',
    Common.Text                    : level.name,
    Common.TextArrangement         : #TextOnly,
    Common.ValueListWithFixedValues: true,
    Common.ValueList               : {
      CollectionPath: 'Levels',
      Parameters    : [
        {
          $Type            : 'Common.ValueListParameterInOut',
          LocalDataProperty: level_code,
          ValueListProperty: 'code'
        },
        {
          $Type            : 'Common.ValueListParameterDisplayOnly',
          ValueListProperty: 'name'
        }
      ]
    }
  );
};

annotate service.Topics with {
  ID @(
    title                 : '{i18n>Topic}',
    Common.Text           : title,
    Common.TextArrangement: #TextOnly
  );
};

annotate service.Levels with {
  code @(
    title                 : '{i18n>Level}',
    Common.Text           : name,
    Common.TextArrangement: #TextOnly
  );
};

// ---------------------------------------------------------------------------
// Answer parts (shown by the custom sections) and sources (annotation section)
// ---------------------------------------------------------------------------
annotate service.Answers with {
  summary     @title: '{i18n>ShortAnswer}';
  description @(
    title           : '{i18n>Answer}',
    UI.MultiLineText: true
  );
};

annotate service.Tips with {
  kind @(
    title                 : '{i18n>TipKind}',
    Common.Text           : kind.name,
    Common.TextArrangement: #TextOnly
  );
};

annotate service.TipKinds with {
  code @(
    title                 : '{i18n>TipKind}',
    Common.Text           : name,
    Common.TextArrangement: #TextOnly
  );
};

annotate service.Sources with @(UI.LineItem: [{
  $Type: 'UI.DataFieldWithUrl',
  Value: title,
  Url  : url,
  Label: '{i18n>Source}',
  ![@HTML5.CssDefaults]: {width: 'auto'}
}]);
