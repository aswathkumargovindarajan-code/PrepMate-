
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import "./TechnicalPage.css";

const questions = [
  {
    category: "Python",
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "def", "fun", "define"],
    answer: "def",
    explanation: "The def keyword is used to create a function in Python.",
  },
  {
    category: "Python",
    question: "Which data type stores True or False?",
    options: ["int", "str", "bool", "float"],
    answer: "bool",
    explanation: "The bool data type stores True or False values.",
  },
  {
    category: "Java",
    question: "Which keyword is used to create a class in Java?",
    options: ["class", "Class", "create", "object"],
    answer: "class",
    explanation: "The class keyword is used to define a class in Java.",
  },
  {
    category: "Java",
    question: "Which method is the starting point of a Java program?",
    options: ["start()", "run()", "main()", "execute()"],
    answer: "main()",
    explanation: "The main() method is the entry point of a Java application.",
  },
  {
    category: "SQL",
    question: "Which SQL command is used to retrieve data?",
    options: ["GET", "SELECT", "FETCH", "OPEN"],
    answer: "SELECT",
    explanation: "SELECT is used to retrieve data from a database.",
  },
  {
    category: "SQL",
    question: "Which clause is used to filter records?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "SELECT"],
    answer: "WHERE",
    explanation: "WHERE filters records based on a given condition.",
  },
  {
    category: "HTML",
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>",
    explanation: "The anchor tag <a> creates hyperlinks in HTML.",
  },
  {
    category: "CSS",
    question: "Which CSS property changes the text color?",
    options: ["font-style", "background", "color", "text-size"],
    answer: "color",
    explanation: "The color property changes the text color.",
  },
  {
    category: "JavaScript",
    question: "Which keyword declares a variable that can be reassigned?",
    options: ["const", "let", "fixed", "static"],
    answer: "let",
    explanation: "A variable declared with let can be reassigned.",
  },
  {
    category: "JavaScript",
    question: "Which symbol is used for strict equality?",
    options: ["==", "=", "===", "!="],
    answer: "===",
    explanation: "The === operator checks value and data type.",
  },
];

export default function TechnicalPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  function handleAnswer(option) {
    if (selected) return;

    setSelected(option);

    if (option === question.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (current < questions.length - 1) {
      setCurrent((previous) => previous + 1);
      setSelected("");
    } else {
      setFinished(true);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setSelected("");
    setScore(0);
    setFinished(false);
  }

  return (
    <main className="tech-page">
      <header className="tech-topbar">
        <Link to="/" className="tech-logo">
          PrepMate
        </Link>
        <Link to="/" className="tech-back">
          ← Dashboard
        </Link>
      </header>

      <section className="tech-container">
        <div className="tech-heading">
          <span className="tech-tag">TECHNICAL INTERVIEW</span>
          <h1>Test Your Technical Skills</h1>
          <p>Practice programming and web development questions.</p>
        </div>

        {!finished ? (
          <div className="tech-card">
            <div className="tech-info">
              <span>{question.category}</span>
              <span>
                Question {current + 1} of {questions.length}
              </span>
            </div>

            <div className="tech-progress">
              <div
                className="tech-progress-fill"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="tech-question">{question.question}</h2>

            <div className="tech-options">
              {question.options.map((option, index) => {
                let className = "tech-option";

                if (selected && option === question.answer) {
                  className += " correct";
                } else if (selected === option) {
                  className += " wrong";
                }

                return (
                  <button
                    key={option}
                    className={className}
                    onClick={() => handleAnswer(option)}
                    disabled={Boolean(selected)}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {selected && (
              <div className="tech-feedback">
                <strong>
                  {selected === question.answer
                    ? "Correct answer! 🎉"
                    : "Incorrect answer!"}
                </strong>
                <p>{question.explanation}</p>
              </div>
            )}

            <button
              className="tech-next"
              onClick={nextQuestion}
              disabled={!selected}
            >
              {current === questions.length - 1
                ? "Finish Quiz"
                : "Next Question →"}
            </button>
          </div>
        ) : (
          <div className="tech-result">
            <div className="tech-result-icon">🏆</div>
            <h2>Quiz Completed!</h2>
            <p>Your technical practice result</p>

            <div className="tech-score">
              {score} / {questions.length}
            </div>

            <p className="tech-message">
              {score >= 8
                ? "Excellent work! Keep improving your skills."
                : score >= 5
                  ? "Good effort! Keep practising."
                  : "Don't give up! Learn and try again."}
            </p>

            <button className="tech-next" onClick={restartQuiz}>
              Try Again
            </button>
            <Link to="/" className="tech-home">
              Back to Dashboard
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
