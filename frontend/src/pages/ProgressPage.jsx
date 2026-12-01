
import { Link } from "react-router-dom";
import "../App.css";
import "./ProgressPage.css";

const progressData = [
  {
    icon: "🧮",
    title: "Aptitude Practice",
    description: "Quantitative, logical reasoning and verbal ability",
    completed: 72,
    total: 100,
    color: "blue",
  },
  {
    icon: "💻",
    title: "Technical Questions",
    description: "Programming, DBMS and web development",
    completed: 58,
    total: 100,
    color: "mint",
  },
  {
    icon: "🎤",
    title: "Mock Interviews",
    description: "HR and technical interview preparation",
    completed: 40,
    total: 100,
    color: "sun",
  },
];

function ProgressPage() {
  return (
    <div className="progress-page">
      <div className="progress-container">

        <Link to="/" className="progress-back">
          ← Back to Dashboard
        </Link>

        <div className="progress-heading">
          <p className="progress-tag">YOUR PERFORMANCE</p>
          <h1>My Progress 📈</h1>
          <p>
            Track your preparation journey and keep improving every day.
          </p>
        </div>

        <div className="progress-overview">
          <div className="overview-card">
            <span>📊</span>
            <h2>57%</h2>
            <p>Overall Progress</p>
          </div>

          <div className="overview-card">
            <span>📚</span>
            <h2>3</h2>
            <p>Learning Modules</p>
          </div>

          <div className="overview-card">
            <span>🎯</span>
            <h2>Good</h2>
            <p>Preparation Status</p>
          </div>
        </div>

        <section className="progress-details">
          <h2>Module Performance</h2>
          <p className="progress-subtitle">
            Check your progress in each preparation module.
          </p>

          <div className="progress-list">
            {progressData.map((item) => (
              <div className="progress-item" key={item.title}>
                <div className="progress-item-top">
                  <div className="progress-item-info">
                    <span className="progress-icon">{item.icon}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>

                  <strong>{item.completed}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${item.color}`}
                    style={{ width: `${item.completed}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="progress-message">
          <span>🌟</span>
          <div>
            <h3>Keep going!</h3>
            <p>
              Every small practice session brings you closer to your placement
              goal. Stay consistent and believe in yourself.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProgressPage;
