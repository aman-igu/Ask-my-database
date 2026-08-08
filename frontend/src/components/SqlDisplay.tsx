interface SqlDisplayProps {
  sql: string;
}

// A small, focused component that does ONE thing: show the SQL nicely formatted.
// Breaking UI into small pieces like this makes each piece easy to understand on its own.
export function SqlDisplay({ sql }: SqlDisplayProps) {
  return (
    <pre
      style={{
        background: "#1e1e1e",
        color: "#9cdcfe",
        padding: "12px",
        borderRadius: "8px",
        overflowX: "auto",
        fontSize: "0.9rem"
      }}
    >
      {sql}
    </pre>
  );
}
