import { useState } from "react";
import StartScreen from "./components/StartScreen";
import Quiz from "./components/Quiz";
import Results from "./components/Results";

export default function App() {
  const [screen, setScreen] = useState("start");
  const [questions, setQuestions] = useState([]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  async function startQuiz() {
    const res = await fetch(
      "https://opentdb.com/api.php?amount=5&type=multiple"
    );
    const data = await res.json();

    const formatted = data.results.map((q) => {
      const answers = [...q.incorrect_answers, q.correct_answer].sort(
        () => Math.random() - 0.5
      );

      return {
        question: q.question,
        answers,
        correct: q.correct_answer,
        selected: null,
      };
    });

    setQuestions(formatted);
    setScreen("quiz");
  }

  function selectAnswer(qIndex, answer) {
    if (checked) return;

    setQuestions((prev) =>
      prev.map((q, i) => (i === qIndex ? { ...q, selected: answer } : q))
    );
  }

  function checkAnswers() {
    let total = 0;
    questions.forEach((q) => {
      if (q.selected === q.correct) total++;
    });
    setScore(total);
    setChecked(true);
    setScreen("results");
  }

  function playAgain() {
    setScreen("start");
    setQuestions([]);
    setChecked(false);
    setScore(0);
  }

  return (
    <div className="app">
      {screen === "start" && <StartScreen onStart={startQuiz} />}

      {screen === "quiz" && (
        <Quiz
          questions={questions}
          onSelect={selectAnswer}
          onCheck={checkAnswers}
        />
      )}

      {screen === "results" && (
        <Results questions={questions} score={score} onPlayAgain={playAgain} />
      )}
    </div>
  );
}
