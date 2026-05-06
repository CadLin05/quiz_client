// components/QuizForm.tsx
import { useEffect, useState } from "react";
import QuestionBuilder from "./QuestionBuilder";
import type { QuestionInput, CreateQuizRequest } from "../types/quiz";

import type { user } from "../types/user";
import { getStudents } from "../api/quiz";

interface QuizFormProps {
  initialData?: {
    title: string;
    description: string;
    questions: QuestionInput[];
    assignedId: number[];
  };
  onSubmit: (data: CreateQuizRequest) => void;
  submitLabel: string;
}

const QuizForm: React.FC<QuizFormProps> = ({ initialData, onSubmit, submitLabel }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [students, setStudents] = useState<user[]>([]);
  const [questions, setQuestions] = useState<QuestionInput[]>(
    initialData?.questions || [{ questionText: "", options: ["", "", "", ""], correctOption: 0 }]
  );
  const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>(
    initialData?.assignedId || []
  );

  const handleUpdateQuestion = (index: number, updated: QuestionInput) => {
    const updatedList = [...questions];
    updatedList[index] = updated;
    setQuestions(updatedList);
  };

  const addQuestion = () => {
    setQuestions([...questions, { questionText: "", options: ["", "", "", ""], correctOption: 0 }]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  //getting students so that you can select to assign
  useEffect(() => {
    const fetchStudents = async () => {
      const data = await getStudents();

      setStudents(data.data);
    };

    fetchStudents();
  }, []);

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ title, description, questions, assignedId: selectedStudentIds }); }}>
      <input 
        placeholder="Quiz Title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        required 
      />
      <textarea 
        placeholder="Description" 
        value={description} 
        onChange={(e) => setDescription(e.target.value)} 
      />

      <div>
        {questions.map((q, index) => (
          <QuestionBuilder
            key={index}
            index={index}
            question={q}
            onChange={handleUpdateQuestion}
            onRemove={removeQuestion}
          />
        ))}
        <button type="button" onClick={addQuestion}>+ Add Question</button>
      </div>

      <select
        multiple
        value={selectedStudentIds?.map(id => (typeof id === 'object' ? id : String(id))) || []}
        onChange={(e) => {
          const values = Array.from(e.target.selectedOptions).map(opt => Number(opt.value));
          setSelectedStudentIds(values);
        }}
      >
        {/*hopefully this will let me assign students*/}

        {students.map((s) => (
          <option key={s.id} value={s.id}>{s.username}</option>
          
        ))}
      </select>

      <button type="submit">{submitLabel}</button>
    </form>
  );
};

export default QuizForm;