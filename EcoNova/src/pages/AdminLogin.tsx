import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    // Accept any credentials with valid email format
    const adminName = email.split("@")[0];
    localStorage.setItem("userRole", "admin");
    localStorage.setItem("userName", adminName);
    localStorage.setItem("isAuthenticated", "true");
    navigate("/home");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🌱 EcoNova</h1>
          <h2>Admin Login</h2>
          <p>Manage educational content and track user engagement</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="admin@econova.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <div className="demo-credentials">
          <p>Demo Credentials:</p>
          <p>Email: <strong>Any valid email (e.g., admin@example.com)</strong></p>
          <p>Password: <strong>Any password</strong></p>
        </div>

        <div className="login-footer">
          <p>Are you a regular user? <a href="/user-login">User Login</a></p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
