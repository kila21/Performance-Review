namespace javascript;

using {sap.common.CodeList} from '@sap/cds/common';

/**
 * Question levels: the skill-matrix columns of docs/JavaScript.docx (plus elementary).
 * A code list (code + name + descr) so Fiori elements shows the name and a dropdown filter.
 */
entity Levels : CodeList {
  key code        : String(10); // 'basic'
      criticality : Integer; // UI color: 3 green, 2 orange, 1 red
}

/** A row of the skill matrix, e.g. Syntax, Arrays, Functions. */
entity Topics {
  key ID        : String(100);
      title     : String(255);
      sortOrder : Integer;
      questions : Association to many Questions
                    on questions.topic = $self;
}

/** What the list page shows: short, no answer text. */
entity Questions {
  key ID        : String(100); // 'comments-syntax'
      topic     : Association to Topics;
      level     : Association to Levels; // foreign key level_code
      title     : String(255); // the question itself
      answer    : Composition of one Answers
                    on answer.question = $self;
      examples  : Composition of many Examples
                    on examples.question = $self;
      sources   : Composition of many Sources
                    on sources.question = $self;
}

/** The long answer, loaded only on the detail page. */
entity Answers {
  key question    : Association to Questions;
      description : LargeString;
      keyPoints   : many String(1000);
}

entity Examples {
  key question : Association to Questions;
  key position : Integer;
      title    : String(255);
      language : String(20); // CodeEditor mode, e.g. 'javascript'
      code     : LargeString;
}

entity Sources {
  key question : Association to Questions;
  key position : Integer;
      title    : String(255);
      url      : String(1000);
}
