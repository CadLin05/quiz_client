// components/QuizForm.tsx
import { useState } from "react";
import QuestionBuilder from "./QuestionBuilder";
import type { QuestionInput, CreateQuizRequest } from "../types/quiz";
import { mockStudents } from "../api/mock";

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
        value={selectedStudentIds.map(String)}
        onChange={(e) => {
          const values = Array.from(e.target.selectedOptions).map(opt => Number(opt.value));
          setSelectedStudentIds(values);
        }}
      >
        {mockStudents.map((s) => (
          <option key={s.id} value={s.id}>{s.username}</option>
        ))}
      </select>

      <button type="submit">{submitLabel}</button>
    </form>
  );
};

export default QuizForm;