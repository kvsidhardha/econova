import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function UserLogin() {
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

    // Mock authentication - in a real app, this would call an API
    if (email && password.length >= 6) {
      // Store auth state in localStorage
      localStorage.setItem("userRole", "user");
      localStorage.setItem("userName", email.split("@")[0]);
      localStorage.setItem("isAuthenticated", "true");
      navigate("/home");
    } else {
      setError("Invalid credentials. Password must be at least 6 characters");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🌱 EcoNova</h1>
          <h2>User Login</h2>
          <p>Access lessons on sustainable living and track your eco-friendly progress</p>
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
              placeholder="your.email@example.com"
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
          <p>Email: <strong>user@example.com</strong></p>
          <p>Password: <strong>password123</strong></p>
        </div>

        <div className="login-footer">
          <p>Are you an admin? <a href="/admin-login">Admin Login</a></p>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;
