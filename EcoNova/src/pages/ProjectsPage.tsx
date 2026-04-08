import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

interface Project {
  id: number;
  title: string;
  difficulty: string;
  duration: string;
  participants: number;
  impact: string;
  description: string;
  status: string;
  deadline: string;
  rewards: number;
}

function ProjectsPage() {
  const navigate = useNavigate();
  const [filterDifficulty, setFilterDifficulty] = useState("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "Plastic-Free Week Challenge",
      difficulty: "Easy",
      duration: "7 days",
      participants: 1240,
      impact: "Prevented 2,480 kg of plastic",
      description: "Commit to avoiding single-use plastics for one week and track your progress",
      status: "Active",
      deadline: "Mar 15, 2026",
      rewards: 25,
    },
    {
      id: 2,
      title: "Community Tree Planting",
      difficulty: "Medium",
      duration: "30 days",
      participants: 856,
      impact: "Planted 4,280 trees",
      description: "Organize and participate in planting trees in your local community",
      status: "Active",
      deadline: "Apr 30, 2026",
      rewards: 50,
    },
    {
      id: 3,
      title: "Build a Solar Oven",
      difficulty: "Hard",
      duration: "45 days",
      participants: 342,
      impact: "Reduced energy consumption by 2,500 kWh",
      description: "Construct a functional solar oven using recycled materials",
      status: "Active",
      deadline: "May 20, 2026",
      rewards: 100,
    },
    {
      id: 4,
      title: "Water Harvesting System",
      difficulty: "Medium",
      duration: "60 days",
      participants: 578,
      impact: "Conserved 185,000 liters of water",
      description: "Design and install a rainwater harvesting system at home or school",
      status: "Upcoming",
      deadline: "Jun 10, 2026",
      rewards: 75,
    },
    {
      id: 5,
      title: "Zero Waste Kitchen Challenge",
      difficulty: "Easy",
      duration: "14 days",
      participants: 1680,
      impact: "Diverted 3,360 kg of waste from landfills",
      description: "Reduce kitchen waste to zero through composting and smart shopping",
      status: "Active",
      deadline: "Mar 28, 2026",
      rewards: 30,
    },
    {
      id: 6,
      title: "Sustainable Fashion Redesign",
      difficulty: "Medium",
      duration: "21 days",
      participants: 725,
      impact: "Upcycled 2,175 clothing items",
      description: "Create new fashion pieces from old clothes and share your designs",
      status: "Active",
      deadline: "Apr 15, 2026",
      rewards: 40,
    },
  ];

  const difficulties = ["all", "Easy", "Medium", "Hard"];

  const filteredProjects =
    filterDifficulty === "all" ? projects : projects.filter((p) => p.difficulty === filterDifficulty);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "#10b981";
      case "Medium":
        return "#f59e0b";
      case "Hard":
        return "#ef4444";
      default:
        return "#9ca3af";
    }
  };

  return (
    <div className="container">
      <header>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1>🧪 EcoNova - Projects</h1>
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

      <section>
        <h2>🌱 Active & Upcoming Projects</h2>
        <p className="section-subtitle">Join eco-friendly challenges and make a real-world impact</p>

        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ color: "#1a5a3a", marginBottom: "15px" }}>Filter by Difficulty:</h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setFilterDifficulty(diff)}
                style={{
                  padding: "8px 16px",
                  background: filterDifficulty === diff ? "#2e8b57" : "#e8f5e9",
                  color: filterDifficulty === diff ? "white" : "#1a5a3a",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                }}
              >
                {diff.charAt(0).toUpperCase() + diff.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "25px" }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "25px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                border: "2px solid #f0f0f0",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "15px" }}>
                <h3 style={{ color: "#1a5a3a", margin: "0", fontSize: "1.2em" }}>{project.title}</h3>
                <span
                  style={{
                    background: getDifficultyColor(project.difficulty),
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    fontSize: "0.8em",
                    fontWeight: "600",
                  }}
                >
                  {project.difficulty}
                </span>
              </div>

              <p style={{ color: "#666", marginBottom: "15px", fontSize: "0.95em" }}>{project.description}</p>

              <div
                style={{
                  background: "#f0fdf4",
                  padding: "12px",
                  borderRadius: "6px",
                  marginBottom: "15px",
                  borderLeft: "4px solid #2e8b57",
                }}
              >
                <p style={{ color: "#1a5a3a", margin: "0", fontSize: "0.9em", fontWeight: "600" }}>
                  📈 Impact: {project.impact}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Duration</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>{project.duration}</p>
                </div>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Participants</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>
                    {project.participants.toLocaleString()}
                  </p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Status</p>
                  <p style={{ color: "#2e8b57", margin: "5px 0 0 0", fontWeight: "600" }}>{project.status}</p>
                </div>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Deadline</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>{project.deadline}</p>
                </div>
              </div>

              <div style={{ background: "#fff3cd", padding: "12px", borderRadius: "6px", marginBottom: "15px" }}>
                <p style={{ color: "#856404", margin: "0", fontSize: "0.9em", fontWeight: "600" }}>
                  🏆 Earn {project.rewards} points upon completion
                </p>
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "linear-gradient(135deg, #3cb371 0%, #2e8b57 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                }}
                onClick={() => alert(`Joined project: ${project.title}`)}
              >
                Join Project
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProjectsPage;
