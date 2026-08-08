# NL-to-SQL Agent for JEE Counselling Data

Ask plain-English questions about college cutoffs and get back live SQL results —
no need to write SQL or manually filter a spreadsheet.

## Why this exists

Built on top of the JEE Counselling Platform dataset (35,000+ cutoff records,
150+ institutes). Instead of using dropdown filters, users can just ask:
*"Which colleges accepted OBC-NCL rank 4000 for Computer Science in 2025?"*

## How it works

1. User submits a question via the web UI or `/api/query`.
2. The question + database schema are sent to an LLM (Groq, Llama 3.3 70B),
   which returns a SQL `SELECT` statement.
3. A safety guard rejects anything that isn't a plain, single SELECT statement
   (blocks INSERT/UPDATE/DELETE/DROP/etc.) before it ever reaches the database.
4. The query runs against a **read-only** MySQL user as a second layer of defense.
5. Every question, generated SQL, success/failure, and latency is logged to
   `logs/queries.jsonl` for monitoring.

## Setup

```bash
npm install
cp .env.example .env
# fill in .env: GROQ_API_KEY (free at console.groq.com/keys) and your DB credentials

mysql -u root -p < setup.sql   # creates schema, sample data, and read-only user

npm start
# visit http://localhost:3001
```

## Running evals

```bash
node eval.js
```

This runs a fixed set of test questions (including a deliberately malicious one)
and checks that the agent behaves correctly — both for accuracy and for safety.

## Reviewing logs / monitoring

```bash
node -e "require('./logger').printSummary()"
```

Prints total queries, failure rate, average latency, and lists any failed
questions — this is the raw material for a "monitoring note."

## What I'd improve next

- Add query result caching for repeated questions
- Add a confidence/ambiguity check: if the LLM is unsure, ask a clarifying
  question instead of guessing
- Expand the eval set as real usage surfaces new failure patterns
- Add rate limiting per user to control API cost

## Tech stack

Node.js, Express, MySQL, Groq API (Llama 3.3 70B), vanilla JS frontend.
