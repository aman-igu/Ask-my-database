interface ResultsTableProps {
  results: Record<string, string | number>[];
}

export function ResultsTable({ results }: ResultsTableProps) {
  if (results.length === 0) {
    return <p>No results found.</p>;
  }

  // Object.keys() on the first row gives us the column names, since every
  // row in a SQL result set has the same columns.
  const columns = Object.keys(results[0]);

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
      <thead>
        <tr>
          {columns.map((col) => (
            // "key" tells React how to track each item in a list efficiently.
            // It must be unique among siblings — column names work fine here.
            <th key={col} style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left", background: "#f0f0f0" }}>
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {results.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((col) => (
              <td key={col} style={{ border: "1px solid #ddd", padding: "8px" }}>
                {row[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
