import Question from "./Question";

export default function Quiz({ questions, onSelect, onCheck }) {
  const allAnswered = questions.every((q) => q.selected);

  return (
    <div className="card">
      {questions.map((q, i) => (
        <Question key={i} index={i} data={q} onSelect={onSelect} />
      ))}

      <button className="primary" disabled={!allAnswered} onClick={onCheck}>
        Check answers
      </button>
    </div>
  );
}
