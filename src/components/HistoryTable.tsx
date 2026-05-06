import type { QuizHistory } from "../types/history";

interface HistoryTableProps {
  history: QuizHistory[];
}

export default function HistoryTable({ history }: HistoryTableProps) { 
 
  return (
    <div style={{ marginTop: "2rem" }}>
      <h1>Quiz History</h1>
      
      {history.length === 0 ? (
        <p>No Quiz History found.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "1rem",
          }}
        >
          <thead>
            <tr>
              <th style={headerCellStyle}>Quiz Title</th>
              
              <th style={headerCellStyle}>Username</th>
              <th style={headerCellStyle}>Score (Out of 4)</th>
              <th style={headerCellStyle}>Attempts</th> 
            </tr>
          </thead>

          <tbody>
            {history.map((h) => (
              <tr key={h.id}>
                {/*<td style={bodyCellStyle}>{h.id}</td>*/}
                <td style={bodyCellStyle}>{h.title}</td>
                
                <td style={bodyCellStyle}>{h.username}</td>
                <td style={bodyCellStyle}>{h.score}</td>
                <td style={bodyCellStyle}>{h.attempts}</td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const headerCellStyle = {
  border: "1px solid #ccc",
  padding: "0.75rem",
  textAlign: "left" as const,
  backgroundColor: "#f4f4f4",
};

const bodyCellStyle = {
  border: "1px solid #ccc",
  padding: "0.75rem",
  textAlign: "left" as const,
};