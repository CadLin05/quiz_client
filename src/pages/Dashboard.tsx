//not sure if this should have buttons or assigned and history quizzes
//based on auth/role


//Was in QUIZ DISPLAY \/
//not sure if this should have assigned quizzes only or also history underneath
//based on auth/role context
// Students can see assigned quizzes, have button that says take next to it(reference css)
// Teachers can view edit and delete quizzes, delete sends a delete request
// have a create quiz button for the quiz
import { useAuth } from "../context/AuthContext";
import {  useNavigate } from "react-router";
import { QuizList } from "../components/QuizList";
const Dashboard = () => {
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


export default Dashboard;