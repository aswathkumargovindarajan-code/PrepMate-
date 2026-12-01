
import { useNavigate } from "react-router-dom";
import "./ProfilePage.css";

function ProfilePage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return <h2>Please login to view your profile.</h2>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h1>My Profile</h1>
        <p className="profile-subtitle">
          Welcome to your PrepMate account!
        </p>

        <div className="profile-details">
          <div className="profile-item">
            <span>Student Name</span>
            <h3>{user.name}</h3>
          </div>

          <div className="profile-item">
            <span>Email Address</span>
            <h3>{user.email}</h3>
          </div>

          <div className="profile-item">
            <span>Account</span>
            <h3>Active Student</h3>
          </div>
        </div>

        <button className="profile-logout" onClick={handleLogout}>
          Logout
        </button>

        <button
          className="profile-home"
          onClick={() => navigate("/")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;
