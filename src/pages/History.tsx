// dependent on auth/role again
//show table of quiz history and scores bassed on id for students
//show table of quiz history and scores for ALL student

const History = () => {
    return(
        <div>
            <h1>History Page</h1>
        </div>
    );
};


export default History;

/* chatgpt bs
import { useEffect, useState } from "react";

const History = () => {
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("attempts") || "[]");
    setAttempts(stored);
  }, []);

  return (
    <div>
      <h1>History</h1>

      {attempts.map((a, i) => (
        <div key={i}>
          <h3>{a.quizTitle}</h3>
          <p>
            Score: {a.score} / {a.total}
          </p>
          <p>{new Date(a.date).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default History;*/
