// dependent on auth/role again
//show table of quiz history and scores bassed on id for students
//show table of quiz history and scores for ALL student

import { useEffect, useState } from "react";
import type { QuizHistory } from "../types/history";
import { useAuth } from "../context/AuthContext";
import { getAllHistory, getHistorybyStudent } from "../api/quiz";
import HistoryTable from "../components/HistoryTable";

const History = () => {
  const [history, setHistory] = useState<QuizHistory[]>([]);
  const {user} = useAuth();
  useEffect(() =>{
    const fetchHistory = async()=>{
      let data;
        if(user!.role === "student"){
          data = await getHistorybyStudent();
        }else{
          data = await getAllHistory();
        }
        console.log("history", data.data)
        setHistory(data.data)
    }
     
    fetchHistory();
  }, [],)



    return(
        <div>
            <HistoryTable history={history} />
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
