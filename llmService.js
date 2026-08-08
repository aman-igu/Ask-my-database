const Groq = require("groq-sdk");
const { SCHEMA_CONTEXT } = require("./schemaContext");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function generateSQL(userQuestion) {
  const startTime = Date.now();

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile", // fast + free tier on Groq as of writing — check console.groq.com for current model names
    messages: [
      { role: "system", content: SCHEMA_CONTEXT },
      { role: "user", content: userQuestion }
    ],
    temperature: 0 // deterministic output — we want consistent SQL, not creative SQL
  });

  const rawSQL = completion.choices[0]?.message?.content?.trim() || "";

  // Strip markdown code fences if the model adds them despite instructions
  const cleanedSQL = rawSQL
    .replace(/^```sql\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  const latencyMs = Date.now() - startTime;

  return { sql: cleanedSQL, latencyMs };
}

module.exports = { generateSQL };
