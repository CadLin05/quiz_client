// components/QuestionBuilder.tsx
import type { QuestionInput } from "../types/quiz.ts";

interface Props {
  index: number;
  question: QuestionInput;
  onChange: (index: number, updatedQuestion: QuestionInput) => void;
  onRemove: (index: number) => void;
}

const QuestionBuilder: React.FC<Props> = ({ index, question, onChange, onRemove }) => {
  const updateField = (field: keyof QuestionInput, value: any) => {
    onChange(index, { ...question, [field]: value });
  };

  const updateOption = (optIndex: number, value: string) => {
    const newOptions = [...question.options] as [string, string, string, string];
    newOptions[optIndex] = value;
    updateField("options", newOptions);
  };

  return (
    <div className="question-card" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3>Question {index + 1}</h3>
        <button onClick={() => onRemove(index)} type="button">Remove</button>
      </div>

      <input
        placeholder="Enter question text"
        value={question.questionText}
        onChange={(e) => updateField("questionText", e.target.value)}
      />

      {question.options.map((opt, optIndex) => (
        <div key={optIndex}>
          <input
            placeholder={`Option ${optIndex + 1}`}
            value={opt}
            onChange={(e) => updateOption(optIndex, e.target.value)}
          />
          <input
            type="radio"
            name={`correct-${index}`}
            checked={question.correctOption === optIndex}
            onChange={() => updateField("correctOption", optIndex)}
          />
          Correct
        </div>
      ))}
    </div>
  );
};

export default QuestionBuilder;