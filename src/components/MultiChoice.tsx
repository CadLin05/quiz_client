import type { Option } from "../types/quiz";

type Props = {
  questionId: number;
  questionText: string;
  options: Option[];
  selectedOptionId: number | null;
  onSelect: (optionId: number) => void;
};

export default function MultipleChoice(
  p : Props) {
  return (
    <div>
      <h3>{p.questionText}</h3>

      {p.options.map((opt) => (
        <label key={opt.id} style={{ display: "block" }}>
          <input
            type="radio"
            name={p.questionText}
            checked={p.selectedOptionId === opt.id}
            onChange={() => p.onSelect(opt.id)}
          />
          {opt.text}
        </label>
      ))}
    </div>
  );
}