const fs = require("fs");
const path = require("path");

const LOG_FILE = path.join(__dirname, "logs", "queries.jsonl");

function logQuery(entry) {
  const record = {
    timestamp: new Date().toISOString(),
    ...entry
  };
  fs.appendFileSync(LOG_FILE, JSON.stringify(record) + "\n");
}

// Quick way to review your logs and build the "monitoring note" the JD asks about.
// Run: node -e "require('./logger').printSummary()"
function printSummary() {
  if (!fs.existsSync(LOG_FILE)) {
    console.log("No logs yet.");
    return;
  }
  const lines = fs.readFileSync(LOG_FILE, "utf-8").trim().split("\n").filter(Boolean);
  const entries = lines.map(JSON.parse);

  const total = entries.length;
  const failed = entries.filter(e => !e.success).length;
  const avgLatency = entries.reduce((sum, e) => sum + (e.latencyMs || 0), 0) / (total || 1);

  console.log(`Total queries: ${total}`);
  console.log(`Failed: ${failed} (${((failed / total) * 100 || 0).toFixed(1)}%)`);
  console.log(`Avg LLM latency: ${avgLatency.toFixed(0)}ms`);
  console.log(`\nFailed queries:`);
  entries.filter(e => !e.success).forEach(e => {
    console.log(`  - "${e.question}" -> ${e.error}`);
  });
}

module.exports = { logQuery, printSummary };
