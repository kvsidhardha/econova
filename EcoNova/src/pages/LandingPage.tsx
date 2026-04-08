import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content">
        <div className="landing-header">
          <h1>🌱 Welcome to EcoNova</h1>
          <p className="subtitle">
            Learn, engage, and transform towards a more sustainable future
          </p>
        </div>

        <div className="role-selection">
          <h2>Get Started</h2>
          <p>Select your role to continue</p>

          <div className="role-cards">
            <div className="role-card user-role">
              <div className="role-icon">👤</div>
              <h3>User</h3>
              <p>Access lessons on sustainable living, participate in projects, and track your eco-friendly progress towards green goals.</p>
              <button 
                className="role-button"
                onClick={() => navigate("/user-login")}
              >
                User Login
              </button>
            </div>

            <div className="role-card admin-role">
              <div className="role-icon">👨‍💼</div>
              <h3>Admin</h3>
              <p>Manage educational content, update sustainability resources, and track user engagement with analytics.</p>
              <button 
                className="role-button"
                onClick={() => navigate("/admin-login")}
              >
                Admin Login
              </button>
            </div>
          </div>
        </div>

        <div className="features">
          <h3>Why EcoNova?</h3>
          <div className="features-grid">
            <div 
              className="feature"
              onClick={() => navigate("/lessons")}
              style={{ cursor: "pointer" }}
            >
              <span className="feature-icon">📚</span>
              <h4>Comprehensive Lessons</h4>
              <p>Learn about renewable energy, waste reduction, and sustainable lifestyle.</p>
            </div>
            <div 
              className="feature"
              onClick={() => navigate("/projects")}
              style={{ cursor: "pointer" }}
            >
              <span className="feature-icon">🧪</span>
              <h4>Interactive Projects</h4>
              <p>Participate in real-world eco-friendly challenges and make a difference.</p>
            </div>
            <div 
              className="feature"
              onClick={() => navigate("/progress")}
              style={{ cursor: "pointer" }}
            >
              <span className="feature-icon">📊</span>
              <h4>Progress Tracking</h4>
              <p>Monitor your journey towards environmental sustainability with detailed analytics.</p>
            </div>
            <div 
              className="feature"
              onClick={() => navigate("/community")}
              style={{ cursor: "pointer" }}
            >
              <span className="feature-icon">🌍</span>
              <h4>Community Impact</h4>
              <p>Join thousands of users committed to creating a sustainable future.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
