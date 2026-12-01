
import { useState } from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

import AptitudePage from "./pages/AptitudePage";
import TechnicalPage from "./pages/TechnicalPage";
import MockInterviewPage from "./pages/MockInterviewPage";
import ProgressPage from "./pages/ProgressPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import ProtectedRoute from "./ProtectedRoute";

/* ---------- Data ---------- */

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Aptitude", href: "#aptitude" },
  { label: "Technical", href: "#technical" },
  { label: "Mock Interview", href: "#mock" },
  { label: "About", href: "#about" },
];

const dashboardCards = [
  {
    id: "aptitude",
    to: "/aptitude",
    icon: "🧮",
    tone: "blue",
    title: "Aptitude Practice",
    text: "Quantitative, logical reasoning and verbal questions with timed practice.",
    stat: "120 questions across 8 topics",
    button: "Start practice",
  },
  {
    id: "technical",
    to: "/technical",
    icon: "💻",
    tone: "mint",
    title: "Technical Questions",
    text: "DSA, DBMS, OOP, OS and web development questions for coding rounds.",
    stat: "250+ questions across 6 subjects",
    button: "Browse questions",
  },
  {
    id: "mock",
    to: "/mock-interview",
    icon: "🎤",
    tone: "sun",
    title: "Mock Interviews",
    text: "Practise HR and technical rounds with timed questions and self-review.",
    stat: "15 interview sets",
    button: "Start a mock",
  },
  {
    id: "progress",
    to: "/progress",
    icon: "📈",
    tone: "coral",
    title: "My Progress",
    text: "See how far you have come in every section and what to revise next.",
    stat: "64% of your plan completed",
    progress: 64,
    button: "View progress",
  },
];

const readiness = [
  { label: "Aptitude", value: 72 },
  { label: "Technical", value: 58 },
  { label: "Interview", value: 40 },
];

const aboutPoints = [
  {
    title: "Practise",
    text: "Solve aptitude and technical questions topic by topic.",
  },
  {
    title: "Test yourself",
    text: "Take mock interviews to build confidence before the real one.",
  },
  {
    title: "Track growth",
    text: "Watch your progress and focus on your weak areas.",
  },
];

/* ---------- Navbar ---------- */

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">P</span>
          PrepMate
        </a>

        <button
          className="menu-button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}

          {isLoggedIn ? (
            <>
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
              >
                My Profile
              </Link>

              <button
                type="button"
                className="card-button"
                onClick={() => {
                  setOpen(false);
                  handleLogout();
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>
                Login
              </Link>

              <Link to="/register" onClick={() => setOpen(false)}>
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  const studentName = savedUser?.name || "Student";

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="hero-greeting">
          Welcome back, {studentName}!
        </p>

        <h1>
          Prepare Today,
          <br />
          Get Placed Tomorrow.
        </h1>

        <p className="hero-sub">
          PrepMate brings aptitude practice, technical questions and mock
          interviews together, so your placement preparation stays in one place.
        </p>

        <div className="hero-actions">
          <a href="#dashboard" className="btn btn-primary">
            Start preparing
          </a>

          <a href="#mock" className="btn btn-ghost">
            Take a mock interview
          </a>
        </div>
      </div>

      <div className="readiness-card">
        <div className="readiness-head">
          <h2>Placement readiness</h2>
          <span className="readiness-score">64%</span>
        </div>

        {readiness.map((item) => (
          <div className="bar-row" key={item.label}>
            <div className="bar-label">
              <span>{item.label}</span>
              <span>{item.value}%</span>
            </div>

            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}

        <p className="readiness-note">
          Interview practice needs the most attention.
        </p>
      </div>
    </section>
  );
}

/* ---------- Dashboard Card ---------- */

function DashboardCard({ card }) {
  return (
    <article id={card.id} className={`card tone-${card.tone}`}>
      <div className="card-icon">{card.icon}</div>

      <h3>{card.title}</h3>

      <p className="card-text">{card.text}</p>

      {card.progress !== undefined && (
        <div className="bar-track card-bar">
          <div
            className="bar-fill"
            style={{ width: `${card.progress}%` }}
          />
        </div>
      )}

      <p className="card-stat">{card.stat}</p>

      <Link to={card.to} className="card-button">
        {card.button}
      </Link>
    </article>
  );
}

/* ---------- Dashboard ---------- */

function Dashboard() {
  return (
    <section id="dashboard" className="section">
      <div className="section-head">
        <h2>Your dashboard</h2>
        <p>Pick a section and continue where you left off.</p>
      </div>

      <div className="card-grid">
        {dashboardCards.map((card) => (
          <DashboardCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  return (
    <section id="about" className="section about">
      <div className="section-head">
        <h2>About PrepMate</h2>

        <p>
          PrepMate is a placement preparation portal built for final-year
          students. It helps you practise regularly, test yourself and see
          your improvement.
        </p>
      </div>

      <div className="about-grid">
        {aboutPoints.map((point) => (
          <div className="about-item" key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="footer">
      <p>PrepMate – Smart Placement Preparation Portal</p>
      <p>Final-year MERN stack project</p>
    </footer>
  );
}

/* ---------- Homepage ---------- */

function HomePage() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <Dashboard />
        <About />
      </main>

      <Footer />
    </div>
  );
}

/* ---------- Main App with Protected Routes ---------- */

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/aptitude"
        element={
          <ProtectedRoute>
            <AptitudePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/technical"
        element={
          <ProtectedRoute>
            <TechnicalPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/mock-interview"
        element={
          <ProtectedRoute>
            <MockInterviewPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/progress"
        element={
          <ProtectedRoute>
            <ProgressPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
