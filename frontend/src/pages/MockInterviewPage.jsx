
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import "./MockInterviewPage.css";

const interviewQuestions = {
  HR: [
    {
      question: "Tell me about yourself.",
      hint: "Introduce your education, skills, projects and career goal.",
    },
    {
      question: "What are your strengths?",
      hint: "Talk about skills such as teamwork, communication and problem-solving.",
    },
    {
      question: "What is your weakness?",
      hint: "Mention one area you are improving and explain how you work on it.",
    },
    {
      question: "Why should we hire you?",
      hint: "Explain your skills, willingness to learn and how you can contribute.",
    },
    {
      question: "Where do you see yourself in five years?",
      hint: "Talk about your professional growth and future goals.",
    },
  ],
  Technical: [
    {
      question: "What is Python?",
      hint: "Explain Python and mention some of its important features.",
    },
    {
      question: "What is the difference between SQL and NoSQL?",
      hint: "Think about structured tables, flexible data and database models.",
    },
    {
      question: "What is OOP?",
      hint: "Explain object-oriented programming and its four main principles.",
    },
    {
      question: "What is the difference between HTML and CSS?",
      hint: "Explain webpage structure and webpage styling.",
    },
    {
      question: "What is a primary key in DBMS?",
      hint: "Think about uniquely identifying a record in a table.",
    },
  ],
};

export default function MockInterviewPage() {
  const [category, setCategory] = useState("");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const questions = category ? interviewQuestions[category] : [];
  const question = questions[current];

  function startInterview(type) {
    setCategory(type);
    setCurrent(0);
    setAnswers({});
    setShowHint(false);
    setFinished(false);
  }

  function updateAnswer(value) {
    setAnswers((previous) => ({
      ...previous,
      [current]: value,
    }));
  }

  function nextQuestion() {
    setShowHint(false);

    if (current < questions.length - 1) {
      setCurrent((previous) => previous + 1);
    } else {
      setFinished(true);
    }
  }

  function previousQuestion() {
    if (current > 0) {
      setCurrent((previous) => previous - 1);
      setShowHint(false);
    }
  }

  function restartInterview() {
    setCategory("");
    setCurrent(0);
    setAnswers({});
    setShowHint(false);
    setFinished(false);
  }

  const answeredCount = Object.values(answers).filter(
    (answer) => answer.trim() !== ""
  ).length;

  return (
    <main className="mock-page">
      <header className="mock-topbar">
        <Link to="/" className="mock-logo">
          PrepMate
        </Link>
        <Link to="/" className="mock-back">
          ← Dashboard
        </Link>
      </header>

      <section className="mock-container">
        <div className="mock-heading">
          <span className="mock-tag">INTERVIEW PREPARATION</span>
          <h1>Mock Interview Practice</h1>
          <p>Build confidence and prepare for your placement interviews.</p>
        </div>

        {!category ? (
          <div className="mock-selection">
            <h2>Choose your interview type</h2>
            <p>Select a category to start practising.</p>

            <div className="mock-category-grid">
              <button
                className="mock-category hr-category"
                onClick={() => startInterview("HR")}
              >
                <span className="mock-category-icon">🎤</span>
                <h3>HR Interview</h3>
                <p>Practise communication and personal interview questions.</p>
                <strong>5 Questions →</strong>
              </button>

              <button
                className="mock-category tech-category"
                onClick={() => startInterview("Technical")}
              >
                <span className="mock-category-icon">💻</span>
                <h3>Technical Interview</h3>
                <p>Practise programming and computer science questions.</p>
                <strong>5 Questions →</strong>
              </button>
            </div>
          </div>
        ) : !finished ? (
          <div className="mock-card">
            <div className="mock-info">
              <span>{category} Interview</span>
              <span>
                Question {current + 1} of {questions.length}
              </span>
            </div>

            <div className="mock-progress">
              <div
                className="mock-progress-fill"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="mock-question">{question.question}</h2>

            <label className="mock-answer-label" htmlFor="mock-answer">
              Your Answer
            </label>

            <textarea
              id="mock-answer"
              className="mock-answer"
              placeholder="Type your answer here..."
              value={answers[current] || ""}
              onChange={(event) => updateAnswer(event.target.value)}
              rows={7}
            />

            <button
              className="mock-hint-button"
              onClick={() => setShowHint((previous) => !previous)}
            >
              {showHint ? "Hide Hint" : "Show Hint 💡"}
            </button>

            {showHint && (
              <div className="mock-hint">
                <strong>Hint:</strong> {question.hint}
              </div>
            )}

            <div className="mock-navigation">
              <button
                className="mock-previous"
                onClick={previousQuestion}
                disabled={current === 0}
              >
                ← Previous
              </button>

              <button className="mock-next" onClick={nextQuestion}>
                {current === questions.length - 1
                  ? "Finish Interview"
                  : "Next Question →"}
              </button>
            </div>

            <p className="mock-answered">
              {answeredCount} of {questions.length} questions answered
            </p>
          </div>
        ) : (
          <div className="mock-result">
            <div className="mock-result-icon">🏆</div>
            <h2>Interview Completed!</h2>
            <p>You have completed your {category} interview practice.</p>

            <div className="mock-result-count">
              {answeredCount} / {questions.length}
            </div>

            <p className="mock-result-note">
              Questions answered. Review your responses and keep practising!
            </p>

            <div className="mock-review">
              {questions.map((item, index) => (
                <div className="mock-review-item" key={index}>
                  <strong>
                    {index + 1}. {item.question}
                  </strong>
                  <p>{answers[index] || "Not answered yet."}</p>
                </div>
              ))}
            </div>

            <button className="mock-next" onClick={restartInterview}>
              Start Another Interview
            </button>

            <Link to="/" className="mock-home">
              Back to Dashboard
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
