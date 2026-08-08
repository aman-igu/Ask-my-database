// TypeScript "types" describe the SHAPE of data ahead of time.
// This means your editor will warn you immediately if you try to use
// data that doesn't match — before you even run the code.

// This describes what a successful response from our backend looks like.
export interface QueryResponse {
  question: string;
  sql: string;
  rowCount: number;
  results: Record<string, string | number>[]; // an array of rows; each row is column-name -> value
}

// This describes what an error response looks like.
export interface QueryError {
  error: string;
  generatedSql?: string; // the "?" means this field is optional
}
