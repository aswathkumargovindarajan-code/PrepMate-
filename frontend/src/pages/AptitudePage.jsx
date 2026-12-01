import { useState } from "react";
import { Link } from "react-router-dom"; // Link moves between pages without reloading
import "../App.css"; // reuses your homepage colours and fonts
import "./AptitudePage.css"; // styles for this page

/* ---------- 1. The questions ----------
   Each question has:
   - category: the topic label shown on the card
   - question: the question text
   - options:  the 4 choices
   - answer:   position of the correct option, counting from 0
               (0 = first option, 1 = second, 2 = third, 3 = fourth)
   To add a question, copy one block and edit it. */
const questions = [
  {
    category: "Quantitative",
    question: "What is 25% of 480?",
    options: ["100", "120", "125", "140"],
    answer: 1,
  },
  {
    category: "Quantitative",
    question: "A train travels at 60 km/h. How long will it take to cover 150 km?",
    options: ["2 hours", "2.5 hours", "3 hours", "3.5 hours"],
    answer: 1,
  },
  {
    category: "Quantitative",
    question: "What is the simple interest on ₹5000 at 10% per year for 2 years?",
    options: ["₹500", "₹1000", "₹1050", "₹1100"],
    answer: 1,
  },
  {
    category: "Quantitative",
    question: "What is the average of 10, 20, 30, 40 and 50?",
    options: ["25", "30", "35", "40"],
    answer: 1,
  },
  {
    category: "Logical reasoning",
    question: "Find the next number: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    answer: 2,
  },
  {
    category: "Logical reasoning",
    question: "Find the next number: 3, 6, 12, 24, ?",
    options: ["36", "48", "30", "42"],
    answer: 1,
  },
  {
    category: "Logical reasoning",
    question: "Which one is the odd one out?",
    options: ["Apple", "Mango", "Carrot", "Banana"],
    answer: 2,
  },
  {
    category: "Logical reasoning",
    question: "A is the brother of B, and B is the sister of C. How is A related to C?",
    options: ["Brother", "Sister", "Cousin", "Uncle"],
    answer: 0,
  },
  {
    category: "Verbal ability",
    question: "Choose the word closest in meaning to “Rapid”.",
    options: ["Slow", "Quick", "Weak", "Late"],
    answer: 1,
  },
  {
    category: "Verbal ability",
    question: "Choose the word opposite in meaning to “Ancient”.",
    options: ["Old", "Modern", "Historic", "Aged"],
    answer: 1,
  },
];

export default function AptitudePage() {
  /* ---------- 2. State (the things React remembers) ---------- */
  const [current, setCurrent] = useState(0); // number of the current question
  const [selected, setSelected] = useState(null); // option the student clicked (null = none yet)
  const [score, setScore] = useState(0); // how many answers are correct
  const [finished, setFinished] = useState(false); // true when the quiz is over

  const total = questions.length;
  const q = questions[current]; // the question being shown now
  const answered = selected !== null; // has the student chosen an answer?

  /* ---------- 3. Functions (what happens on each click) ---------- */

  // Runs when the student clicks an option
  function handleSelect(index) {
    if (answered) return; // answer is locked after the first click
    setSelected(index);
    if (index === q.answer) {
      setScore(score + 1); // correct, so add 1 to the score
    }
  }

  // Runs when the student clicks "Next question"
  function handleNext() {
    if (current + 1 < total) {
      setCurrent(current + 1); // go to the next question
      setSelected(null); // clear the previous choice
    } else {
      setFinished(true); // that was the last question
    }
  }

  // Runs when the student clicks "Try again"
  function handleRestart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  // Decides the colour of each option: green = correct, red = wrong
  function optionClass(index) {
    if (!answered) return "apt-option";
    if (index === q.answer) return "apt-option correct";
    if (index === selected) return "apt-option wrong";
    return "apt-option dim";
  }

  // Message shown with the final score
  function resultMessage() {
    if (score >= 8) return "Excellent work! You are well prepared.";
    if (score >= 5) return "Good start. A little more practice will help.";
    return "Keep practising. You will improve with every attempt.";
  }

  // Width of the progress bar, from 0 to 100
  const progress = ((current + (answered ? 1 : 0)) / total) * 100;

  /* ---------- 4. What appears on the screen ---------- */
  return (
    <div className="apt-page">
      {/* Top bar with the Back to Dashboard link */}
      <header className="apt-topbar">
        <Link to="/" className="brand">
          <span className="brand-mark">P</span>
          PrepMate
        </Link>
        <Link to="/" className="apt-back">Back to Dashboard</Link>
      </header>

      <main className="apt-main">
        <div className="apt-title">
          <h1>Aptitude Practice</h1>
          <p>Answer {total} questions on quantitative, logical and verbal topics.</p>
        </div>

        {/* While the quiz is running show the question, otherwise show the result */}
        {!finished ? (
          <section className="apt-card">
            <div className="apt-meta">
              <span className="apt-tag">{q.category}</span>
              <span>
                Question {current + 1} of {total}
              </span>
            </div>

            <div className="bar-track apt-progress">
              <div className="bar-fill" style={{ width: `${progress}%` }} />
            </div>

            <h2 className="apt-question">{q.question}</h2>

            {/* .map() creates one button for every option */}
            <div className="apt-options">
              {q.options.map((option, index) => (
                <button
                  key={option}
                  className={optionClass(index)}
                  onClick={() => handleSelect(index)}
                >
                  <span className="apt-letter">{String.fromCharCode(65 + index)}</span>
                  {option}
                </button>
              ))}
            </div>

            {/* Instant feedback appears after the student answers */}
            {answered && (
              <p className={selected === q.answer ? "apt-feedback good" : "apt-feedback bad"}>
                {selected === q.answer
                  ? "Correct answer!"
                  : `Wrong answer. The correct answer is ${q.options[q.answer]}.`}
              </p>
            )}

            {/* Button stays disabled until an option is chosen */}
            <button className="apt-next" onClick={handleNext} disabled={!answered}>
              {current + 1 === total ? "See my result" : "Next question"}
            </button>
          </section>
        ) : (
          <section className="apt-card apt-result">
            <p className="apt-result-label">Your score</p>
            <p className="apt-result-score">
              {score} / {total}
            </p>
            <p className="apt-result-message">{resultMessage()}</p>
            <div className="apt-result-actions">
              <button className="apt-next" onClick={handleRestart}>Try again</button>
              <Link to="/" className="apt-secondary">Back to Dashboard</Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}