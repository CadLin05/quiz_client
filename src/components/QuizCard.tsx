import type { user } from "../types/user";
import type { Quiz } from "../types/quiz";
import { useNavigate } from "react-router";

type Props = {
    quiz: Quiz;
    role: user["role"]
}
const QuizCard = ({quiz, role}: Props)=>{
    const navigate = useNavigate();
    //on click the button will direct to said quiz id
    const redirect = () =>{
        navigate(`/quiz/${quiz.id}`)//change to /quiz/:id
        console.log("Navigating to",  `/quiz/${quiz.id}` )
    }
    return(
    <div id="quiz-card">
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>

      {role === "student" ? (
        <button onClick={redirect}>Take Quiz</button>
      ) : (
        <>
          <button onClick={() => navigate(`/quiz/${quiz.id}/view`)}>
            View
          </button>
          <button onClick={() => navigate(`/quiz/${quiz.id}/edit`)}>Edit</button>
          <button>Delete</button>
        </>
      )}
    </div>
  );
};

export default QuizCard