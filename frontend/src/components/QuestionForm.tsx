import { useState } from "react";

// PROPS: this is how a parent component passes data/functions DOWN to a child.
// Here, App.tsx will pass in "onAsk" (a function) and "isLoading" (a boolean).
interface QuestionFormProps {
  onAsk: (question: string) => void;
  isLoading: boolean;
}

export function QuestionForm({ onAsk, isLoading }: QuestionFormProps) {
  // useState is React's way of storing a value that, when changed, re-renders the UI.
  // "question" is the current value, "setQuestion" is the function you call to update it.
  const [question, setQuestion] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // stops the page from doing a full reload on submit
    if (question.trim() === "") return;
    onAsk(question); // calls the function passed down from App.tsx
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="e.g. Which college can I get with rank 5000 in Computer Science, OPEN category?"
        rows={2}
        style={{ width: "100%", padding: "10px", fontSize: "1rem", boxSizing: "border-box" }}
      />
      <button type="submit" disabled={isLoading} style={{ marginTop: "10px", padding: "10px 20px" }}>
        {isLoading ? "Thinking..." : "Ask"}
      </button>
    </form>
  );
}
