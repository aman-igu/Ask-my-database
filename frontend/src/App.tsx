import { useState } from "react";
import { QuestionForm } from "./components/QuestionForm";
import { SqlDisplay } from "./components/SqlDisplay";
import { ResultsTable } from "./components/ResultsTable";
import { askQuestion } from "./api";
import type { QueryResponse } from "./types";

// App.tsx is the "parent" component. It holds all the state (the data that can
// change) and passes pieces of it down to child components as props.
// This is a very common React pattern: parent owns state, children just display it.
export default function App() {
  // Each useState call manages one piece of data:
  const [response, setResponse] = useState<QueryResponse | null>(null); // the last successful answer
  const [error, setError] = useState<string | null>(null);              // the last error, if any
  const [isLoading, setIsLoading] = useState(false);                     // are we waiting on the server?

  // This function is passed down to QuestionForm as the "onAsk" prop.
  // It runs whenever the user submits a question.
  async function handleAsk(question: string) {
    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      const data = await askQuestion(question);
      setResponse(data);
    } catch (err) {
      // err is "unknown" by default in TypeScript — we narrow it before using it.
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      <h1>Ask your JEE Counselling data a question</h1>

      <QuestionForm onAsk={handleAsk} isLoading={isLoading} />

      {/* This is conditional rendering: "&&" means "only show this if the thing on the left is true" */}
      {error && <p style={{ color: "#d00" }}>{error}</p>}

      {response && (
        <>
          <SqlDisplay sql={response.sql} />
          <ResultsTable results={response.results} />
        </>
      )}
    </div>
  );
}
