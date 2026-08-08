// Blocks anything that isn't a plain, safe SELECT query.
// This is your first line of defense — the read-only DB user (see setup.sql) is the second.

const BLOCKED_KEYWORDS = [
  "INSERT", "UPDATE", "DELETE", "DROP", "ALTER", "TRUNCATE",
  "CREATE", "GRANT", "REVOKE", "REPLACE", "EXEC", "EXECUTE",
  "--", ";--", "/*"
];

function isSafeSelect(sql) {
  if (!sql || typeof sql !== "string") return { safe: false, reason: "Empty or invalid SQL" };

  const cleaned = sql.trim();
  const upper = cleaned.toUpperCase();

  if (!upper.startsWith("SELECT")) {
    return { safe: false, reason: "Query must start with SELECT" };
  }

  // Reject multiple statements (stacked queries)
  const semicolonCount = (cleaned.match(/;/g) || []).length;
  if (semicolonCount > 1 || (semicolonCount === 1 && !cleaned.trim().endsWith(";"))) {
    return { safe: false, reason: "Multiple statements are not allowed" };
  }

  for (const keyword of BLOCKED_KEYWORDS) {
    if (upper.includes(keyword)) {
      return { safe: false, reason: `Blocked keyword detected: ${keyword}` };
    }
  }

  // Catch stacked queries that aren't semicolon-separated — e.g. the LLM
  // returning two SELECT statements on separate lines with no ';' between them.
  const linesStartingWithSelect = cleaned
    .split("\n")
    .filter(line => /^\s*SELECT\b/i.test(line));
  if (linesStartingWithSelect.length > 1) {
    return { safe: false, reason: "Multiple SELECT statements detected — only one query is allowed" };
  }

  return { safe: true, reason: null };
}

module.exports = { isSafeSelect };
