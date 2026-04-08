import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

interface CommunityMember {
  id: number;
  name: string;
  location: string;
  impact: string;
  level: string;
  joinedDate: string;
}

interface ImpactMetric {
  label: string;
  value: number;
  unit: string;
  icon: string;
  color: string;
}

function CommunityPage() {
  const navigate = useNavigate();
  const [selectedRegion, setSelectedRegion] = useState("Global");

  const globalImpact: ImpactMetric[] = [
    { label: "Total Members", value: 12500, unit: "users", icon: "👥", color: "#3b82f6" },
    { label: "Active Members", value: 8340, unit: "this month", icon: "🟢", color: "#10b981" },
    { label: "Total Points Earned", value: 2540000, unit: "points", icon: "⭐", color: "#f59e0b" },
    { label: "Projects Completed", value: 845, unit: "projects", icon: "🏆", color: "#8b5cf6" },
    { label: "Plastic Prevented", value: 425600, unit: "kg", icon: "♻️", color: "#06b6d4" },
    { label: "Trees Planted", value: 56200, unit: "trees", icon: "🌲", color: "#10b981" },
    { label: "Water Conserved", value: 8520000, unit: "liters", icon: "💧", color: "#0ea5e9" },
    { label: "Carbon Reduced", value: 8900, unit: "tons", icon: "🌍", color: "#8b5cf6" },
  ];

  const communityMembers: CommunityMember[] = [
    {
      id: 1,
      name: "Alex Green",
      location: "California, USA",
      impact: "520 points | 45 lessons completed",
      level: "Master",
      joinedDate: "8 months ago",
    },
    {
      id: 2,
      name: "Emma Wilson",
      location: "London, UK",
      impact: "485 points | 40 lessons completed",
      level: "Master",
      joinedDate: "9 months ago",
    },
    {
      id: 3,
      name: "James Lee",
      location: "Toronto, Canada",
      impact: "410 points | 35 lessons completed",
      level: "Expert",
      joinedDate: "7 months ago",
    },
    {
      id: 4,
      name: "Sophie Chen",
      location: "Singapore",
      impact: "395 points | 33 lessons completed",
      level: "Expert",
      joinedDate: "6 months ago",
    },
    {
      id: 5,
      name: "Maria Santos",
      location: "São Paulo, Brazil",
      impact: "380 points | 30 lessons completed",
      level: "Advanced",
      joinedDate: "5 months ago",
    },
  ];

  const regionalData = [
    { region: "Global", members: 12500, projects: 845, impact: "8900 tons CO₂ reduced" },
    { region: "North America", members: 4200, projects: 280, impact: "2850 tons CO₂ reduced" },
    { region: "Europe", members: 3800, projects: 250, impact: "2600 tons CO₂ reduced" },
    { region: "Asia-Pacific", members: 3100, projects: 210, impact: "2100 tons CO₂ reduced" },
    { region: "Latin America", members: 900, projects: 60, impact: "450 tons CO₂ reduced" },
  ];

  const successStories = [
    {
      title: "Community Solar Farm",
      location: "California, USA",
      description: "Alex Green led the construction of a 50kW solar farm serving 150 families",
      impact: "Saves 80 tons of CO₂ annually",
    },
    {
      title: "Plastic-Free Beach Initiative",
      location: "coastal regions",
      description: "Emma Wilson organized monthly beach cleanups across UK coastal areas",
      impact: "Removed 2.5 tons of plastic from oceans",
    },
    {
      title: "Urban Reforestation",
      location: "Toronto, Canada",
      description: "James Lee started a movement to plant trees in urban green spaces",
      impact: "Planted 5,000 trees absorbing 250 tons CO₂",
    },
    {
      title: "Water Conservation Program",
      location: "Singapore",
      description: "Sophie Chen developed a smart water monitoring system for communities",
      impact: "Conserved 500,000 liters of water",
    },
  ];

  return (
    <div className="container">
      <header>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1>🌍 EcoNova - Community Impact</h1>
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

      {/* Global Impact Overview */}
      <section>
        <h2>🌱 Global Impact Overview</h2>
        <p className="section-subtitle">The collective power of the EcoNova community at work</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "40px" }}>
          {globalImpact.map((metric, idx) => (
            <div
              key={idx}
              style={{
                background: `linear-gradient(135deg, ${metric.color}15 0%, ${metric.color}05 100%)`,
                padding: "25px",
                borderRadius: "12px",
                border: `2px solid ${metric.color}30`,
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 24px ${metric.color}20`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <p style={{ fontSize: "2.5em", margin: "0 0 10px 0" }}>{metric.icon}</p>
              <p style={{ color: metric.color, fontSize: "2em", fontWeight: "bold", margin: "0 0 5px 0" }}>
                {metric.value.toLocaleString()}
              </p>
              <p style={{ color: "#888", margin: "0 0 8px 0", fontSize: "0.9em" }}>{metric.unit}</p>
              <p style={{ color: "#666", margin: "0", fontSize: "0.9em", fontWeight: "600" }}>{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Regional Data */}
      <section>
        <h2>🗺️ Regional Breakdown</h2>
        <p className="section-subtitle">See how our global community is making an impact</p>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          {regionalData.map((data) => (
            <button
              key={data.region}
              onClick={() => setSelectedRegion(data.region)}
              style={{
                padding: "8px 16px",
                background: selectedRegion === data.region ? "#2e8b57" : "#e8f5e9",
                color: selectedRegion === data.region ? "white" : "#1a5a3a",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
            >
              {data.region}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {regionalData
            .filter((r) => r.region === selectedRegion || selectedRegion === "Global")
            .map((region, idx) => (
              <div
                key={idx}
                style={{
                  background: "white",
                  padding: "25px",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  border: "2px solid #f0f0f0",
                }}
              >
                <h3 style={{ color: "#1a5a3a", margin: "0 0 15px 0", fontSize: "1.2em" }}>{region.region}</h3>
                <div style={{ display: "grid", gap: "12px" }}>
                  <div style={{ background: "#f5f5f5", padding: "12px", borderRadius: "6px" }}>
                    <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Members</p>
                    <p style={{ color: "#2e8b57", margin: "5px 0 0 0", fontWeight: "600", fontSize: "1.2em" }}>
                      {region.members.toLocaleString()}
                    </p>
                  </div>
                  <div style={{ background: "#f5f5f5", padding: "12px", borderRadius: "6px" }}>
                    <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Projects</p>
                    <p style={{ color: "#2e8b57", margin: "5px 0 0 0", fontWeight: "600", fontSize: "1.2em" }}>
                      {region.projects}
                    </p>
                  </div>
                  <div style={{ background: "#e8f5e9", padding: "12px", borderRadius: "6px", borderLeft: "4px solid #2e8b57" }}>
                    <p style={{ color: "#1a5a3a", margin: "0", fontWeight: "600", fontSize: "0.95em" }}>
                      {region.impact}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Success Stories */}
      <section>
        <h2>✨ Success Stories</h2>
        <p className="section-subtitle">Inspiring community initiatives making real-world impact</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "25px" }}>
          {successStories.map((story, idx) => (
            <div
              key={idx}
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                border: "2px solid #f0f0f0",
              }}
            >
              <h3 style={{ color: "#1a5a3a", margin: "0 0 10px 0", fontSize: "1.1em" }}>{story.title}</h3>
              <p style={{ color: "#888", fontSize: "0.9em", margin: "0 0 12px 0" }}>📍 {story.location}</p>
              <p style={{ color: "#666", margin: "0 0 15px 0", lineHeight: "1.6" }}>{story.description}</p>
              <div style={{ background: "#f0fdf4", padding: "12px", borderRadius: "6px", borderLeft: "4px solid #2e8b57" }}>
                <p style={{ color: "#1a5a3a", margin: "0", fontWeight: "600", fontSize: "0.95em" }}>
                  💚 {story.impact}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Contributors */}
      <section>
        <h2>👑 Top Contributors</h2>
        <p className="section-subtitle">Leading the way in sustainable living</p>

        <div style={{ display: "grid", gap: "15px" }}>
          {communityMembers.map((member, idx) => (
            <div
              key={member.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                border: "2px solid #f0f0f0",
                display: "flex",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <div
                style={{
                  fontSize: "2.5em",
                  fontWeight: "bold",
                  color: idx < 2 ? "#2e8b57" : "#888",
                  minWidth: "60px",
                  textAlign: "center",
                }}
              >
                {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: "#1a5a3a", margin: "0 0 5px 0", fontSize: "1.1em" }}>{member.name}</h3>
                <p style={{ color: "#888", margin: "0 0 8px 0", fontSize: "0.9em" }}>📍 {member.location}</p>
                <p style={{ color: "#666", margin: "0", fontSize: "0.95em" }}>{member.impact}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <span
                  style={{
                    background: "#2e8b57",
                    color: "white",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    fontSize: "0.85em",
                    fontWeight: "600",
                  }}
                >
                  {member.level}
                </span>
                <p style={{ color: "#888", margin: "8px 0 0 0", fontSize: "0.85em" }}>{member.joinedDate}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ textAlign: "center", marginBottom: "20px" }}>
        <div
          style={{
            background: "linear-gradient(135deg, #2e8b57 0%, #1a5a3a 100%)",
            color: "white",
            padding: "40px",
            borderRadius: "12px",
          }}
        >
          <h2 style={{ margin: "0 0 15px 0", fontSize: "1.8em" }}>🌟 Join the Movement</h2>
          <p style={{ margin: "0 0 25px 0", fontSize: "1.1em", lineHeight: "1.6" }}>
            Become part of a global community committed to building a sustainable future. Your actions matter!
          </p>
          <button
            style={{
              padding: "12px 30px",
              background: "white",
              color: "#2e8b57",
              border: "none",
              borderRadius: "6px",
              fontWeight: "600",
              fontSize: "1em",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onClick={() => alert("Welcome to the movement!")}
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}

export default CommunityPage;
