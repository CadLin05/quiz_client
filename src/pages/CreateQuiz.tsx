import { useNavigate } from "react-router";
import { createNewQuiz } from "../api/quiz";
import QuizForm from "../components/QuizForm";
import type { CreateQuizRequest } from "../types/quiz";

const CreateQuiz = () => {
  const navigate = useNavigate();

  const handleCreate = async (data: CreateQuizRequest) => {
    await createNewQuiz(data);
    navigate("/dashboard");
  };

  return (
    <div className="main-container">
      <h1>Create New Quiz</h1>
      <QuizForm onSubmit={handleCreate} submitLabel="Create Quiz" />
    </div>
  );
};



export default CreateQuiz;

















/*
import { useState, useEffect } from "react";
import type { CreateQuizRequest } from "../types/quiz";
import type { QuestionInput } from "../types/quiz";
import { createNewQuiz } from "../api/quiz";
import { useNavigate } from "react-router";
import type { user } from "../types/user";
import api from "../api/Axios";
import { mockStudents } from "../api/mock";
const  CreateQuiz = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    
    const [students/*, setStudents*///] = useState(mockStudents);//const [students, setStudents] = useState<user[]>([]);
    /*const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
    const [questions, setQuestions] = useState<QuestionInput[]>([
    { questionText: "", options: ["", "", "", ""], correctOption: 0 },
    { questionText: "", options: ["", "", "", ""], correctOption: 0 },
    { questionText: "", options: ["", "", "", ""], correctOption: 0 },
    { questionText: "", options: ["", "", "", ""], correctOption: 0 }
    ]);
    
    const updateQuestionText = (index: number, value: string) => {
        
        const updated = [...questions];
        updated[index].questionText = value;
        setQuestions(updated);
    };

    const updateOption = (index: number, optIndex: number, value: string) => {
    const updated = [...questions];
    updated[index].options[optIndex] = value;
    setQuestions(updated);
  };

  const setCorrectAnswer = (index: number, optIndex: number) => {
    const updated = [...questions];
    updated[index].correctOption = optIndex;
    setQuestions(updated);
  };
 
    /*useEffect(() => { for BACKEND
    const fetchStudents = async () => {
        const res = await api.get("/users/students"); // backend route
        setStudents(res.data);
    };

    fetchStudents();
    }, []);*/
    

   
  /*
    const createQuiz = async() => {
    const payload: CreateQuizRequest = {
        title,
        description,
        questions,
        assignedId : selectedStudentIds,
    };

    console.log(payload);
    const res = await createNewQuiz(payload)
    if (res.data){
        navigate("/dashboard");
    }
    }


  // later:
  // await api.post("/quizzes", payload)
   {/*return (
    <div className="container">
      <h1>Create Quiz</h1>

    
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />
    
      {questions.map((q, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <h3>Question {index + 1}</h3>

         
          <input
            placeholder="Enter question"
            value={q.questionText}
            onChange={(e) =>
              updateQuestionText(index, e.target.value)
            }
          />

          <br /><br />

          
          {q.options.map((opt, optIndex) => (
            <div key={optIndex}>
              <input
                placeholder={`Option ${optIndex + 1}`}
                value={opt}
                onChange={(e) =>
                  updateOption(index, optIndex, e.target.value)
                }
              />

              
              <input
                type="radio"
                checked={q.correctOption === optIndex}
                onChange={() =>
                  setCorrectAnswer(index, optIndex)
                }
              />
              Correct
            </div>
          ))}
        </div>
      ))}

      <br />
     
      <select
        multiple
        onChange={(e) => {
            const values = Array.from(e.target.selectedOptions).map(
            (opt) => Number(opt.value)
            );
            setSelectedStudentIds(values);
        }}
        >
        {students.map((s) => (
            <option key={s.id} value={s.id}>
            {s.username}
            </option>
        ))}
        </select>

      
      <div className="actions">
        <button onClick={() => navigate(-1)}>
          Back
        </button>

        <button onClick={createQuiz}>
          Create Quiz
        </button>
      </div>
    </div>
  );
};
*/
//export default CreateQuiz;
