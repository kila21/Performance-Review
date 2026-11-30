namespace javascript;

/** The skill-matrix columns of docs/JavaScript.docx. */
type Level : String(10) enum {
  elementary;
  basic;
  advanced;
  expert;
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
      level     : Level;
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
