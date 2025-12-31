export default function Results({ questions, score, onPlayAgain }) {
  return (
    <div className="card">
      {questions.map((q, i) => (
        <div key={i} className="question">
          <h3 dangerouslySetInnerHTML={{ __html: q.question }} />

          <div className="options">
            {q.answers.map((ans) => {
              let className = "option";

              if (ans === q.correct) className += " correct";
              else if (ans === q.selected) className += " wrong";

              return (
                <span
                  key={ans}
                  className={className}
                  dangerouslySetInnerHTML={{ __html: ans }}
                />
              );
            })}
          </div>
          <hr />
        </div>
      ))}

      <div className="footer">
        <p>
          You scored {score}/{questions.length} correct answers
        </p>
        <button className="primary" onClick={onPlayAgain}>
          Play again
        </button>
      </div>
    </div>
  );
}
