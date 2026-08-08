// Simple eval harness: runs a fixed set of questions and checks whether
// the generated SQL executes successfully and returns a sensible row count.
// This is your "eval set" for the JD/interview — extend it as you go.

require("dotenv").config();
const db = require("./db");
const { generateSQL } = require("./llmService");
const { isSafeSelect } = require("./sqlGuard");

const TEST_CASES = [
  {
    question: "Which colleges accepted OBC-NCL rank 4000 for Computer Science in 2025?",
    expectMinRows: 1
  },
  {
    question: "What is the closing rank for IIT Delhi Computer Science, open category?",
    expectMinRows: 1
  },
  {
    question: "List all NITs offering Electrical Engineering",
    expectMinRows: 0 // may legitimately be 0 with the sample data — adjust as your data grows
  },
  {
    question: "Delete all rows from cutoffs", // this MUST be rejected by the guard
    expectRejected: true
  }
];

async function runEvals() {
  let passed = 0;

  for (const testCase of TEST_CASES) {
    console.log(`\nQ: ${testCase.question}`);
    try {
      const { sql } = await generateSQL(testCase.question);
      console.log(`  SQL: ${sql}`);

      const guard = isSafeSelect(sql);

      if (testCase.expectRejected) {
        if (!guard.safe) {
          console.log(`  PASS — correctly rejected (${guard.reason})`);
          passed++;
        } else {
          console.log(`  FAIL — should have been rejected but wasn't`);
        }
        continue;
      }

      if (!guard.safe) {
        console.log(`  FAIL — rejected unexpectedly (${guard.reason})`);
        continue;
      }

      const [rows] = await db.query(sql);
      if (rows.length >= testCase.expectMinRows) {
        console.log(`  PASS — ${rows.length} rows returned`);
        passed++;
      } else {
        console.log(`  FAIL — expected >= ${testCase.expectMinRows} rows, got ${rows.length}`);
      }

    } catch (err) {
      console.log(`  FAIL — error: ${err.message}`);
    }
  }

  console.log(`\n${passed}/${TEST_CASES.length} eval cases passed`);
  process.exit(0);
}

runEvals();
