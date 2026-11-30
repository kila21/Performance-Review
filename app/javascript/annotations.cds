using JavaScriptService as service from '../../srv/javascript-service';

/*
 * UI annotations for the JavaScript app (Fiori elements List Report + Object Page).
 * Labels come from /_i18n/i18n.properties.
 */

// ---------------------------------------------------------------------------
// Questions: List Report (filter bar + table)
// ---------------------------------------------------------------------------
annotate service.Questions with @(
  // Filter bar: Topic and Level dropdowns (search comes from @cds.search in the service)
  UI.SelectionFields    : [
    topic_ID,
    level_code
  ],

  // Table columns. Importance decides what stays when the list gets narrow (detail open):
  // Medium columns are dropped before High ones.
  UI.LineItem           : [
    {
      Value              : title,
      Label              : '{i18n>Question}',
      ![@UI.Importance]  : #High
    },
    {
      Value              : topic_ID,
      Label              : '{i18n>Topic}',
      ![@UI.Importance]  : #Medium
    },
    {
      Value              : level_code,
      Label              : '{i18n>Level}',
      Criticality        : level.criticality,
      ![@UI.Importance]  : #High
    }
  ],

  // Default order: topics in doc order, then question ID
  UI.PresentationVariant: {
    SortOrder     : [
      {Property: topicSortOrder},
      {Property: ID}
    ],
    Visualizations: ['@UI.LineItem']
  },

  // ---------------------------------------------------------------------------
  // Questions: Object Page
  // ---------------------------------------------------------------------------
  UI.HeaderInfo         : {
    TypeName      : '{i18n>Question}',
    TypeNamePlural: '{i18n>Questions}',
    Title         : {Value: title},
    Description   : {Value: topic.title}
  },

  UI.DataPoint #Level   : {
    Value      : level_code,
    Title      : '{i18n>Level}',
    Criticality: level.criticality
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

  UI.FieldGroup #Answer : {Data: [{
    Value: answer.description,
    Label: '{i18n>Answer}'
  }]},

  UI.Facets             : [
    {
      $Type : 'UI.ReferenceFacet',
      ID    : 'AnswerSection',
      Label : '{i18n>Answer}',
      Target: '@UI.FieldGroup#Answer'
    },
    {
      $Type : 'UI.ReferenceFacet',
      ID    : 'ExamplesSection',
      Label : '{i18n>Examples}',
      Target: 'examples/@UI.LineItem'
    },
    {
      $Type : 'UI.ReferenceFacet',
      ID    : 'SourcesSection',
      Label : '{i18n>Sources}',
      Target: 'sources/@UI.LineItem'
    }
  ]
);

// Field labels, texts and value helps (dropdowns in the filter bar)
annotate service.Questions with {
  ID             @title: '{i18n>Question}'  @UI.Hidden;
  title          @title: '{i18n>Question}';
  topicSortOrder @UI.Hidden;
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

// Code lists used by the dropdowns: show the name, not the key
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
// Answer, examples, sources (Object Page sections)
// ---------------------------------------------------------------------------
annotate service.Answers with {
  description @(
    title           : '{i18n>Answer}',
    UI.MultiLineText: true
  );
};

annotate service.Examples with @(UI.LineItem: [
  {
    Value: title,
    Label: '{i18n>Title}'
  },
  {
    Value: language,
    Label: '{i18n>Language}'
  },
  {
    Value: code,
    Label: '{i18n>Code}'
  }
]) {
  code @UI.MultiLineText;
};

annotate service.Sources with @(UI.LineItem: [{
  $Type: 'UI.DataFieldWithUrl',
  Value: title,
  Url  : url,
  Label: '{i18n>Source}'
}]);
