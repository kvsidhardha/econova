import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

interface Lesson {
  id: number;
  title: string;
  category: string;
  level: string;
  duration: string;
  status: string;
  description: string;
  instructor: string;
  views: number;
}

function LessonsPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const lessons: Lesson[] = [
    {
      id: 1,
      title: "Solar Energy Basics",
      category: "Renewable Energy",
      level: "Beginner",
      duration: "45 mins",
      status: "Completed",
      description: "Learn fundamental concepts of solar energy and how solar panels work",
      instructor: "Dr. Sarah Green",
      views: 2540,
    },
    {
      id: 2,
      title: "Zero Waste Living",
      category: "Waste Reduction",
      level: "Intermediate",
      duration: "60 mins",
      status: "In Progress",
      description: "Master the principles of zero waste lifestyle and practical implementation",
      instructor: "Emma Wilson",
      views: 1890,
    },
    {
      id: 3,
      title: "Sustainable Fashion",
      category: "Eco Lifestyle",
      level: "Beginner",
      duration: "50 mins",
      status: "Not Started",
      description: "Understand sustainable fashion industry and ethical clothing choices",
      instructor: "Alex Turner",
      views: 1650,
    },
    {
      id: 4,
      title: "Water Conservation Techniques",
      category: "Water Management",
      level: "Intermediate",
      duration: "55 mins",
      status: "Completed",
      description: "Learn effective strategies to reduce water consumption at home",
      instructor: "Dr. James Lee",
      views: 1420,
    },
    {
      id: 5,
      title: "Composting 101",
      category: "Waste Reduction",
      level: "Beginner",
      duration: "40 mins",
      status: "Not Started",
      description: "Complete guide to composting organic waste and creating natural fertilizer",
      instructor: "Michael Chen",
      views: 980,
    },
    {
      id: 6,
      title: "Carbon Footprint Reduction",
      category: "Climate Action",
      level: "Advanced",
      duration: "75 mins",
      status: "In Progress",
      description: "Calculate and reduce your personal carbon footprint effectively",
      instructor: "Dr. Patricia Moore",
      views: 2100,
    },
  ];

  const categories = ["all", "Renewable Energy", "Waste Reduction", "Eco Lifestyle", "Water Management", "Climate Action"];

  const filteredLessons =
    selectedCategory === "all" ? lessons : lessons.filter((l) => l.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "#10b981";
      case "In Progress":
        return "#f59e0b";
      case "Not Started":
        return "#6b7280";
      default:
        return "#9ca3af";
    }
  };

  return (
    <div className="container">
      <header>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1>📚 EcoNova - Lessons</h1>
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
        <h2>🎓 Available Lessons</h2>
        <p className="section-subtitle">Choose from our comprehensive selection of sustainability lessons</p>

        <div style={{ marginBottom: "30px" }}>
          <h3 style={{ color: "#1a5a3a", marginBottom: "15px" }}>Filter by Category:</h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "8px 16px",
                  background: selectedCategory === cat ? "#2e8b57" : "#e8f5e9",
                  color: selectedCategory === cat ? "white" : "#1a5a3a",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="lessons-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "25px" }}>
          {filteredLessons.map((lesson) => (
            <div
              key={lesson.id}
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
                <h3 style={{ color: "#1a5a3a", margin: "0", fontSize: "1.2em" }}>{lesson.title}</h3>
                <span
                  style={{
                    background: getStatusColor(lesson.status),
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    fontSize: "0.8em",
                    fontWeight: "600",
                  }}
                >
                  {lesson.status}
                </span>
              </div>

              <p style={{ color: "#666", marginBottom: "12px", fontSize: "0.95em" }}>{lesson.description}</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Category</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>{lesson.category}</p>
                </div>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Level</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>{lesson.level}</p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Duration</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>{lesson.duration}</p>
                </div>
                <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
                  <p style={{ color: "#888", margin: "0", fontSize: "0.85em" }}>Views</p>
                  <p style={{ color: "#1a5a3a", margin: "5px 0 0 0", fontWeight: "600" }}>{lesson.views.toLocaleString()}</p>
                </div>
              </div>

              <p style={{ color: "#888", fontSize: "0.9em", marginBottom: "15px" }}>Instructor: {lesson.instructor}</p>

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
                onClick={() => alert(`Starting lesson: ${lesson.title}`)}
              >
                {lesson.status === "Completed" ? "Review Lesson" : "Start Lesson"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LessonsPage;
