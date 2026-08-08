import type { QueryResponse, QueryError } from "./types";

// Keeping the fetch() call in its own function (instead of inside a component)
// is a common React pattern: components handle UI, this file handles talking to the server.
export async function askQuestion(question: string): Promise<QueryResponse> {
  const response = await fetch("/api/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });

  const data = await response.json();

  if (!response.ok) {
    // TypeScript lets us safely treat this as our QueryError shape
    const errorData = data as QueryError;
    throw new Error(errorData.error || "Something went wrong");
  }

  return data as QueryResponse;
}
