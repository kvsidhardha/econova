import { useNavigate } from "react-router-dom";
import "../App.css";

interface ProgressData {
  lessonsCompleted: number;
  projectsJoined: number;
  pointsEarned: number;
  daysActive: number;
  plasticAvoided: number;
  treesPlanted: number;
  waterSaved: number;
  carbonReduced: number;
}

function ProgressTrackingPage() {
  const navigate = useNavigate();

  const progressData: ProgressData = {
    lessonsCompleted: 8,
    projectsJoined: 5,
    pointsEarned: 285,
    daysActive: 45,
    plasticAvoided: 24.5,
    treesPlanted: 15,
    waterSaved: 3200,
    carbonReduced: 12.8,
  };

  const weeklyProgress = [
    { week: "Week 1", lessons: 2, projects: 1, points: 45 },
    { week: "Week 2", lessons: 1, projects: 0, points: 25 },
    { week: "Week 3", lessons: 2, projects: 2, points: 80 },
    { week: "Week 4", lessons: 1, projects: 1, points: 50 },
    { week: "Week 5", lessons: 2, projects: 1, points: 85 },
  ];

  const achievements = [
    { icon: "🌟", title: "Eco Champion", description: "Completed 5 lessons", earned: true },
    { icon: "🌲", title: "Green Warrior", description: "Planted 10 trees", earned: true },
    { icon: "💧", title: "Water Guardian", description: "Saved 2000L of water", earned: true },
    { icon: "♻️", title: "Plastic Warrior", description: "Avoided 20kg of plastic", earned: true },
    { icon: "🌍", title: "Climate Hero", description: "Reduced 5kg of carbon", earned: false },
    { icon: "🏆", title: "Community Leader", description: "Participated in 10 projects", earned: false },
  ];

  const leaderboard = [
    { rank: 1, name: "Alex Green", points: 520, level: "Master" },
    { rank: 2, name: "Emma Earth", points: 485, level: "Master" },
    { rank: 3, name: "You", points: 285, level: "Expert" },
    { rank: 4, name: "James Smith", points: 210, level: "Advanced" },
    { rank: 5, name: "Sophie Lee", points: 195, level: "Advanced" },
  ];

  return (
    <div className="container">
      <header>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1>📊 EcoNova - Progress Tracking</h1>
          <button
            onClick={() => navigate("/home")}
            style={{
              padding: "10px 20px",
              background: "rgba(255,255,255,0.2)",
              border: "2px solid white",
              color: "white",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Back to Home
          </button>
        </div>
      </header>

      {/* Overall Stats */}
      <section>
        <h2>📈 Your Progress Summary</h2>
        <p className="section-subtitle">Track your journey towards environmental sustainability</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "40px" }}>
          {[
            { label: "Lessons Completed", value: progressData.lessonsCompleted, icon: "📚" },
            { label: "Projects Joined", value: progressData.projectsJoined, icon: "🧪" },
            { label: "Points Earned", value: progressData.pointsEarned, icon: "⭐" },
            { label: "Days Active", value: progressData.daysActive, icon: "📅" },
          ].map((stat, idx) => (
            <div
              key={idx}
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                border: "2px solid #f0f0f0",
              }}
            >
              <p style={{ fontSize: "2em", margin: "0 0 10px 0" }}>{stat.icon}</p>
              <p style={{ color: "#2e8b57", fontSize: "2em", fontWeight: "bold", margin: "0 0 8px 0" }}>
                {stat.value}
              </p>
              <p style={{ color: "#888", margin: "0", fontSize: "0.95em" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Environmental Impact */}
      <section>
        <h2>🌍 Environmental Impact</h2>
        <p className="section-subtitle">Your contribution to a sustainable planet</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "25px" }}>
          {[
            {
              label: "Plastic Avoided",
              value: progressData.plasticAvoided,
              unit: "kg",
              color: "#3b82f6",
              emoji: "♻️",
            },
            {
              label: "Trees Planted",
              value: progressData.treesPlanted,
              unit: "trees",
              color: "#10b981",
              emoji: "🌲",
            },
            {
              label: "Water Saved",
              value: progressData.waterSaved,
              unit: "liters",
              color: "#06b6d4",
              emoji: "💧",
            },
            {
              label: "Carbon Reduced",
              value: progressData.carbonReduced,
              unit: "kg CO₂",
              color: "#8b5cf6",
              emoji: "🌎",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                background: `linear-gradient(135deg, ${item.color}15 0%, ${item.color}05 100%)`,
                padding: "25px",
                borderRadius: "12px",
                border: `2px solid ${item.color}30`,
              }}
            >
              <p style={{ fontSize: "2em", margin: "0 0 10px 0" }}>{item.emoji}</p>
              <p style={{ color: item.color, fontSize: "2.2em", fontWeight: "bold", margin: "0 0 5px 0" }}>
                {item.value}
              </p>
              <p style={{ color: "#888", margin: "0 0 10px 0", fontSize: "0.95em" }}>{item.unit}</p>
              <p style={{ color: "#666", margin: "0", fontSize: "0.9em" }}>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Progress */}
      <section>
        <h2>📅 Weekly Activity</h2>
        <p className="section-subtitle">Your engagement over the past 5 weeks</p>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "white",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <thead>
              <tr style={{ background: "#2e8b57", color: "white" }}>
                <th style={{ padding: "15px", textAlign: "left", fontWeight: "600" }}>Week</th>
                <th style={{ padding: "15px", textAlign: "center", fontWeight: "600" }}>Lessons</th>
                <th style={{ padding: "15px", textAlign: "center", fontWeight: "600" }}>Projects</th>
                <th style={{ padding: "15px", textAlign: "center", fontWeight: "600" }}>Points</th>
              </tr>
            </thead>
            <tbody>
              {weeklyProgress.map((week, idx) => (
                <tr
                  key={idx}
                  style={{
                    borderBottom: "1px solid #e0e0e0",
                    background: idx % 2 === 0 ? "#f9f9f9" : "white",
                  }}
                >
                  <td style={{ padding: "15px", color: "#1a5a3a", fontWeight: "600" }}>{week.week}</td>
                  <td style={{ padding: "15px", textAlign: "center", color: "#888" }}>{week.lessons}</td>
                  <td style={{ padding: "15px", textAlign: "center", color: "#888" }}>{week.projects}</td>
                  <td style={{ padding: "15px", textAlign: "center", color: "#2e8b57", fontWeight: "600" }}>
                    {week.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Achievements */}
      <section>
        <h2>🏆 Achievements</h2>
        <p className="section-subtitle">Unlock badges by reaching milestones</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              style={{
                background: achievement.earned ? "white" : "#f5f5f5",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: achievement.earned ? "0 4px 12px rgba(0,0,0,0.08)" : "0 2px 6px rgba(0,0,0,0.04)",
                border: achievement.earned ? "2px solid #2e8b57" : "2px solid #ddd",
                opacity: achievement.earned ? 1 : 0.6,
              }}
            >
              <p style={{ fontSize: "2.5em", margin: "0 0 10px 0" }}>{achievement.icon}</p>
              <h3 style={{ color: "#1a5a3a", margin: "0 0 5px 0", fontSize: "1.1em" }}>{achievement.title}</h3>
              <p style={{ color: "#888", margin: "0", fontSize: "0.9em" }}>{achievement.description}</p>
              {achievement.earned && (
                <p style={{ color: "#2e8b57", marginTop: "10px", fontSize: "0.85em", fontWeight: "600" }}>
                  ✓ Earned
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Leaderboard */}
      <section>
        <h2>🥇 Global Leaderboard</h2>
        <p className="section-subtitle">See how you rank among the Eco Warriors</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {leaderboard.map((user) => (
            <div
              key={user.rank}
              style={{
                background: user.rank === 3 ? "linear-gradient(135deg, #fef3c7 0%, #fef08a 100%)" : "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                border: user.rank === 3 ? "2px solid #f59e0b" : "2px solid #f0f0f0",
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <div
                style={{
                  fontSize: "1.8em",
                  fontWeight: "bold",
                  color: user.rank <= 3 ? "#2e8b57" : "#888",
                  minWidth: "40px",
                  textAlign: "center",
                }}
              >
                {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : user.rank === 3 ? "🥉" : user.rank}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#1a5a3a", fontWeight: "600", margin: "0 0 5px 0", fontSize: "1.05em" }}>
                  {user.name}
                </p>
                <p style={{ color: "#888", margin: "0", fontSize: "0.9em" }}>{user.level}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ color: "#2e8b57", fontWeight: "bold", margin: "0", fontSize: "1.1em" }}>
                  {user.points}
                </p>
                <p style={{ color: "#888", margin: "0", fontSize: "0.8em" }}>points</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProgressTrackingPage;
