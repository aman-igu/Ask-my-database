// This describes your database structure to the LLM so it can write valid SQL.

const SCHEMA_CONTEXT = `
You are working with a MySQL database called jossa with one table: \`2024_data0\`

IMPORTANT: this table name starts with a digit, so it MUST always be wrapped in
backticks in every query, like this: \`2024_data0\`. Never write it without backticks.

TABLE: \`2024_data0\`
  - Institute (TEXT)              -- college name
  - AcademicProgramName (TEXT)    -- branch, e.g. 'Computer Science and Engineering'
  - Quota (TEXT)                  -- e.g. 'AI' (All India), 'HS' (Home State)
  - SeatType (TEXT)               -- category, e.g. 'OPEN', 'OBC-NCL', 'SC', 'ST', 'EWS'
  - Gender (TEXT)                 -- e.g. 'Gender-Neutral', 'Female-only'
  - Round1OpeningRank (DOUBLE)
  - Round1ClosingRank (DOUBLE)
  - Round2OpeningRank (DOUBLE)
  - Round2ClosingRank (DOUBLE)
  - Round3OpeningRank (DOUBLE)
  - Round3ClosingRank (DOUBLE)
  - Round4OpeningRank (DOUBLE)
  - Round4ClosingRank (DOUBLE)
  - Round5OpeningRank (DOUBLE)
  - Round5ClosingRank (DOUBLE)
  - OpeningRank (DOUBLE)          -- overall opening rank across all rounds
  - ClosingRank (DOUBLE)          -- overall closing rank across all rounds (use this for "what rank can I get in" questions unless a specific round is named)
  - State (TEXT)                  -- state where the institute is located
  - StateId (INT)
  - InstituteId (INT)
  - Type (TEXT)                   -- e.g. 'IIT', 'NIT', 'IIIT', 'GFTI'
  - Id (TEXT)

Notes:
- This dataset only covers year 2024 — there is no "year" column, and there is no data for other years. If a user asks about a different year, answer using this 2024 data and do not invent a year filter.
- If a user asks about a specific round (e.g. "round 2"), use that round's OpeningRank/ClosingRank columns (e.g. Round2OpeningRank, Round2ClosingRank). If no round is specified, use the overall OpeningRank and ClosingRank columns.
- "Which college can I get with rank X" means: ClosingRank >= X (the student's rank must be within the closing rank to be admitted).

Rules for generated SQL:
- Only SELECT statements are allowed. Never write INSERT, UPDATE, DELETE, DROP, or ALTER.
- Always wrap the table name in backticks: \`2024_data0\`
- Return EXACTLY ONE SQL query, never more than one. If the question seems to ask for two pieces of information (e.g. "which college and which branch"), combine them into a single query that selects multiple columns — do NOT return two separate SELECT statements.
- Return ONLY the raw SQL query. No explanation, no markdown code fences, no comments, no second query.
`;

module.exports = { SCHEMA_CONTEXT };