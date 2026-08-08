const express = require("express");
const router = express.Router();

const db = require("../db");
const { generateSQL } = require("../llmService");
const { isSafeSelect } = require("../sqlGuard");
const { logQuery } = require("../logger");

router.post("/query", async (req, res) => {
  const { question } = req.body;

  if (!question || typeof question !== "string" || question.trim().length === 0) {
    return res.status(400).json({ error: "Missing 'question' in request body" });
  }

  let sql = "";
  let latencyMs = 0;

  try {
    // Step 1: ask the LLM to turn the question into SQL
    const result = await generateSQL(question);
    sql = result.sql;
    latencyMs = result.latencyMs;

    // Step 2: safety check before running anything
    const guardResult = isSafeSelect(sql);
    if (!guardResult.safe) {
      logQuery({ question, sql, success: false, error: guardResult.reason, latencyMs });
      return res.status(400).json({
        error: `Query rejected by safety guard: ${guardResult.reason}`,
        generatedSql: sql
      });
    }

    // Step 3: execute against the read-only DB user
    const [rows] = await db.query(sql);

    logQuery({ question, sql, success: true, rowCount: rows.length, latencyMs });

    res.json({ question, sql, rowCount: rows.length, results: rows });

  } catch (err) {
    logQuery({ question, sql, success: false, error: err.message, latencyMs });
    res.status(500).json({
      error: "Failed to process query",
      details: err.message,
      generatedSql: sql || null
    });
  }
});

module.exports = router;
