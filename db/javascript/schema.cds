namespace javascript;

using {sap.common.CodeList} from '@sap/cds/common';

/**
 * Question levels: the skill-matrix columns of docs/JavaScript.docx (plus elementary).
 * A code list (code + name + descr) so Fiori elements shows the name and a dropdown filter.
 * sortOrder: the order of the doc's columns (elementary 1, basic 2, advanced 3, expert 4),
 * used to sort the question list by level.
 */
entity Levels : CodeList {
  key code        : String(10);
      criticality : Integer;
      sortOrder   : Integer;
}

/** Kinds of tips shown as colored callouts on the question page. */
entity TipKinds : CodeList {
  key code        : String(20);
      criticality : Integer;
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
  key ID        : String(100);
      topic     : Association to Topics;
      level     : Association to Levels;
      title     : String(255);
      answer    : Composition of one Answers
                    on answer.question = $self;
      keyPoints : Composition of many KeyPoints
                    on keyPoints.question = $self;
      examples  : Composition of many Examples
                    on examples.question = $self;
      tips      : Composition of many Tips
                    on tips.question = $self;
      sources   : Composition of many Sources
                    on sources.question = $self;
}

/**
 * The long answer, loaded only on the detail page.
 * summary: plain text without markup (shown in the header).
 * description: small Markdown subset (### subheadings, - lists, `code`, **bold**),
 * see .claude/rules/data-format.md.
 * pendingNote: set only when the allowed sources cover the question partly; says what is
 * still missing (inline `code` and **bold** only). Shown as a warning above the explanation.
 */
entity Answers {
  key question    : Association to Questions;
      summary     : String(500);
      description : LargeString;
      pendingNote : String(1000);
}

entity KeyPoints {
  key question : Association to Questions;
  key position : Integer;
      text     : String(1000);
}

entity Examples {
  key question : Association to Questions;
  key position : Integer;
      title       : String(255);
      language    : String(20);
      code        : LargeString;
      output      : LargeString;
      explanation : LargeString;
}

/** Best practices, pitfalls and notes. */
entity Tips {
  key question : Association to Questions;
  key position : Integer;
      kind     : Association to TipKinds;
      text     : String(1000);
}

entity Sources {
  key question : Association to Questions;
  key position : Integer;
      title    : String(255);
      url      : String(1000);
}
