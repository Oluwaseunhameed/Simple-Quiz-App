export default function StartScreen({ onStart }) {
  return (
    <div className="card center">
      <h1>Quizzical</h1>
      <p>Some description if needed</p>
      <button className="primary" onClick={onStart}>
        Start quiz
      </button>
    </div>
  );
}
