//not sure if this should have buttons or assigned and history quizzes
//based on auth/role


//Was in QUIZ DISPLAY \/
//not sure if this should have assigned quizzes only or also history underneath
//based on auth/role context
// Students can see assigned quizzes, have button that says take next to it(reference css)
// Teachers can view edit and delete quizzes, delete sends a delete request
// have a create quiz button for the quiz
import { useAuth } from "../context/AuthContext";
import {  NavLink, useNavigate } from "react-router";
import { QuizList } from "../components/QuizList";
import { useEffect, useState } from "react";
import type { Quiz } from "../types/quiz";
import { getQuizzes, removeQuiz } from "../api/quiz";
/*const Dashboard = () => {
    const {user} = useAuth();
    const navigate = useNavigate();
    if(!user){

        navigate("/");
        return; //go back here if issue with login
    }

    return(
        <div>
            {user.role === "student" ?(
                <h1>Student Dashboard</h1>
            ): (
                <h1>Teacher Dashboard</h1>
            )}
            <QuizList role={user.role} userId = {user.id} />
        </div>
    );
};
*/
const Dashboard = () =>{
    // not using anymoreconst [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const {user} = useAuth();

    const navigate = useNavigate();
    if(!user){

        navigate("/");
        return; //go back here if issue with login
    }
   /* useEffect(() =>{
        const fetchQuizzes = async() =>{

            const data = await getQuizzes();
            setQuizzes(data.data)
        };
        fetchQuizzes();
    },[]);
    Handled in quizlist now
    */
    



    return(
        <>
        <div className="main-container">

            
        
        <div className="header">
          {user.role === "teacher"?(
            <>
            <h1>Teacher Dashboard</h1>
            <button
            className="create-btn"
            onClick={() => navigate("/quiz/create")}
          >
            + New Quiz
          </button>
          <QuizList role={user.role} userId = {user.id} />
          </>
          )
        :(
            <>
            <h1>Student Dashboard</h1>
            <QuizList role={user.role} userId = {user.id} />
            </>
        )
        }
        </div>
        </div>
        </>
    )
        {/*
            
            old dashboard:
            
            <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {quizzes.map((quiz) => {
              return (
                <tr key={quiz.id}>
                  <td>{quiz.id}</td>
                  <td>{quiz.title}</td>
                  <td>{quiz.description}</td>
                  <td>
                    <button onClick={() => deleteQuiz(quiz.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
        </> */}

}

export default Dashboard;
