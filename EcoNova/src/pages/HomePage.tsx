import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

type Role = "user" | "admin";

interface Lesson {
  id: number;
  title: string;
  category: string;
  duration: string;
  level: string;
  students: number;
}

interface Project {
  id: number;
  title: string;
  difficulty: string;
  participants: number;
  status: string;
}

interface UserEngagement {
  userId: number;
  userName: string;
  lessonsCompleted: number;
  projectsJoined: number;
  progressPercentage: number;
  lastActive: string;
}

function HomePage() {
  const [role, setRole] = useState<Role>("user");
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);

  // Lessons state
  const [lessons, setLessons] = useState<Lesson[]>([
    { id: 1, title: "Solar Energy Basics", category: "Renewable Energy", duration: "45 mins", level: "Beginner", students: 234 },
    { id: 2, title: "Zero Waste Living", category: "Waste Reduction", duration: "60 mins", level: "Intermediate", students: 189 },
    { id: 3, title: "Sustainable Fashion", category: "Eco Lifestyle", duration: "50 mins", level: "Beginner", students: 156 },
    { id: 4, title: "Water Conservation Techniques", category: "Resource Management", duration: "40 mins", level: "Beginner", students: 201 },
    { id: 5, title: "Renewable Energy Advanced", category: "Renewable Energy", duration: "90 mins", level: "Advanced", students: 87 },
  ]);

  // Projects state
  const [projects, setProjects] = useState<Project[]>([
    { id: 1, title: "Build a Solar Oven", difficulty: "Medium", participants: 45, status: "Active" },
    { id: 2, title: "Plastic-Free Week Challenge", difficulty: "Easy", participants: 120, status: "Active" },
    { id: 3, title: "Community Garden Initiative", difficulty: "Medium", participants: 67, status: "Active" },
    { id: 4, title: "Energy Audit Challenge", difficulty: "Hard", participants: 32, status: "Completed" },
  ]);

  // User Engagement state
  const [userEngagements] = useState<UserEngagement[]>([
    { userId: 1, userName: "John Smith", lessonsCompleted: 12, projectsJoined: 5, progressPercentage: 75, lastActive: "2 hours ago" },
    { userId: 2, userName: "Sarah Johnson", lessonsCompleted: 8, projectsJoined: 3, progressPercentage: 60, lastActive: "1 day ago" },
    { userId: 3, userName: "Mike Brown", lessonsCompleted: 15, projectsJoined: 7, progressPercentage: 90, lastActive: "30 mins ago" },
    { userId: 4, userName: "Emma Wilson", lessonsCompleted: 6, projectsJoined: 2, progressPercentage: 45, lastActive: "3 days ago" },
    { userId: 5, userName: "David Lee", lessonsCompleted: 11, projectsJoined: 4, progressPercentage: 70, lastActive: "5 hours ago" },
  ]);

  // Form states
  const [newLesson, setNewLesson] = useState({ title: "", category: "", duration: "", level: "Beginner" });
  const [newProject, setNewProject] = useState({ title: "", difficulty: "Medium", status: "Active" });

  useEffect(() => {
    // Check if user is authenticated
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/");
      return;
    }

    // Get user role and name from localStorage
    const userRole = localStorage.getItem("userRole") as Role || "user";
    const storedUserName = localStorage.getItem("userName") || "User";
    
    setRole(userRole);
    setUserName(storedUserName);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const handleAddLesson = () => {
    if (newLesson.title && newLesson.category) {
      const lesson: Lesson = {
        id: Math.max(...lessons.map(l => l.id)) + 1,
        ...newLesson,
        students: 0,
      };
      setLessons([...lessons, lesson]);
      setNewLesson({ title: "", category: "", duration: "", level: "Beginner" });
      setShowAddLesson(false);
    }
  };

  const handleDeleteLesson = (id: number) => {
    setLessons(lessons.filter(l => l.id !== id));
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.difficulty) {
      const project: Project = {
        id: Math.max(...projects.map(p => p.id)) + 1,
        ...newProject,
        participants: 0,
      };
      setProjects([...projects, project]);
      setNewProject({ title: "", difficulty: "Medium", status: "Active" });
      setShowAddProject(false);
    }
  };

  const handleDeleteProject = (id: number) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const userLessons = [
    { title: "Solar Energy Basics", category: "Renewable Energy" },
    { title: "Zero Waste Living", category: "Waste Reduction" },
    { title: "Sustainable Fashion", category: "Eco Lifestyle" },
  ];

  const userProjects = [
    { title: "Build a Solar Oven", difficulty: "Medium" },
    { title: "Plastic-Free Week Challenge", difficulty: "Easy" },
  ];

  return (
    <div className="container">
      <header>
        <h1>🌱 EcoNova - Sustainable Living Education</h1>
        <div className="header-controls">
          <span className="user-info">Welcome, {userName}! ({role === "admin" ? "Admin" : "User"})</span>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {role === "user" ? (
        <div>
          <section>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h2>📚 Available Lessons</h2>
                <p className="section-subtitle">Learn about sustainable living practices</p>
              </div>
              <button
                onClick={() => navigate("/lessons")}
                style={{
                  padding: "10px 20px",
                  background: "linear-gradient(135deg, #3cb371 0%, #2e8b57 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                View All Lessons →
              </button>
            </div>
            <div className="card-container">
              {userLessons.map((lesson, index) => (
                <div key={index} className="card">
                  <h3>{lesson.title}</h3>
                  <p>Category: {lesson.category}</p>
                  <button>Start Lesson</button>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h2>🧪 Active Projects</h2>
                <p className="section-subtitle">Participate in eco-friendly challenges</p>
              </div>
              <button
                onClick={() => navigate("/projects")}
                style={{
                  padding: "10px 20px",
                  background: "linear-gradient(135deg, #3cb371 0%, #2e8b57 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                View All Projects →
              </button>
            </div>
            <div className="card-container">
              {userProjects.map((project, index) => (
                <div key={index} className="card">
                  <h3>{project.title}</h3>
                  <p>Difficulty: {project.difficulty}</p>
                  <button>Participate</button>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h2>📊 My Progress</h2>
                <p className="section-subtitle">Track your eco-friendly goals</p>
              </div>
              <button
                onClick={() => navigate("/progress")}
                style={{
                  padding: "10px 20px",
                  background: "linear-gradient(135deg, #3cb371 0%, #2e8b57 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                View Detailed Progress →
              </button>
            </div>
            <div className="progress-container">
              <div className="progress-item">
                <h3>Overall Progress</h3>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "60%" }}>
                    60%
                  </div>
                </div>
              </div>
              <div className="progress-stats">
                <div className="stat">
                  <span className="stat-label">Lessons Completed</span>
                  <span className="stat-value">5</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Projects Joined</span>
                  <span className="stat-value">3</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Days Active</span>
                  <span className="stat-value">24</span>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h2>🌍 Join Our Community</h2>
                <p className="section-subtitle">Connect with eco-warriors and see the global impact</p>
              </div>
              <button
                onClick={() => navigate("/community")}
                style={{
                  padding: "10px 20px",
                  background: "linear-gradient(135deg, #3cb371 0%, #2e8b57 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Explore Community →
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
              <div style={{ background: "white", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", textAlign: "center" }}>
                <p style={{ fontSize: "2em", margin: "0 0 10px 0" }}>👥</p>
                <p style={{ color: "#2e8b57", fontSize: "2em", fontWeight: "bold", margin: "0 0 8px 0" }}>12,500</p>
                <p style={{ color: "#888", margin: "0", fontSize: "0.95em" }}>Global Members</p>
              </div>
              <div style={{ background: "white", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", textAlign: "center" }}>
                <p style={{ fontSize: "2em", margin: "0 0 10px 0" }}>🌲</p>
                <p style={{ color: "#2e8b57", fontSize: "2em", fontWeight: "bold", margin: "0 0 8px 0" }}>56K</p>
                <p style={{ color: "#888", margin: "0", fontSize: "0.95em" }}>Trees Planted</p>
              </div>
              <div style={{ background: "white", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", textAlign: "center" }}>
                <p style={{ fontSize: "2em", margin: "0 0 10px 0" }}>🏆</p>
                <p style={{ color: "#2e8b57", fontSize: "2em", fontWeight: "bold", margin: "0 0 8px 0" }}>845</p>
                <p style={{ color: "#888", margin: "0", fontSize: "0.95em" }}>Projects Completed</p>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div>
          <section>
            <h2>🛠️ Admin Dashboard</h2>
            <p className="section-subtitle">Manage educational content and track user engagement</p>

            {/* Lessons Management */}
            <div className="admin-box">
              <div className="admin-box-header">
                <h3>📚 Manage Lessons</h3>
                <button className="btn-primary" onClick={() => setShowAddLesson(!showAddLesson)}>
                  {showAddLesson ? "Cancel" : "+ Add Lesson"}
                </button>
              </div>
              <p className="admin-description">Create, edit, and delete sustainability lessons for users</p>

              {showAddLesson && (
                <div className="form-container">
                  <input
                    type="text"
                    placeholder="Lesson Title"
                    value={newLesson.title}
                    onChange={(e) => setNewLesson({...newLesson, title: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={newLesson.category}
                    onChange={(e) => setNewLesson({...newLesson, category: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Duration (e.g., 45 mins)"
                    value={newLesson.duration}
                    onChange={(e) => setNewLesson({...newLesson, duration: e.target.value})}
                  />
                  <select value={newLesson.level} onChange={(e) => setNewLesson({...newLesson, level: e.target.value})}>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                  <button className="btn-success" onClick={handleAddLesson}>Add Lesson</button>
                </div>
              )}

              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Duration</th>
                      <th>Level</th>
                      <th>Students</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lessons.map((lesson) => (
                      <tr key={lesson.id}>
                        <td>{lesson.title}</td>
                        <td>{lesson.category}</td>
                        <td>{lesson.duration}</td>
                        <td>{lesson.level}</td>
                        <td>{lesson.students}</td>
                        <td>
                          <button className="btn-small btn-danger" onClick={() => handleDeleteLesson(lesson.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Projects Management */}
            <div className="admin-box">
              <div className="admin-box-header">
                <h3>🧪 Manage Projects</h3>
                <button className="btn-primary" onClick={() => setShowAddProject(!showAddProject)}>
                  {showAddProject ? "Cancel" : "+ Add Project"}
                </button>
              </div>
              <p className="admin-description">Organize and update eco-friendly challenge projects</p>

              {showAddProject && (
                <div className="form-container">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  />
                  <select value={newProject.difficulty} onChange={(e) => setNewProject({...newProject, difficulty: e.target.value})}>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                  <select value={newProject.status} onChange={(e) => setNewProject({...newProject, status: e.target.value})}>
                    <option>Active</option>
                    <option>Completed</option>
                    <option>Upcoming</option>
                  </select>
                  <button className="btn-success" onClick={handleAddProject}>Add Project</button>
                </div>
              )}

              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Difficulty</th>
                      <th>Participants</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.id}>
                        <td>{project.title}</td>
                        <td><span className={`difficulty-${project.difficulty.toLowerCase()}`}>{project.difficulty}</span></td>
                        <td>{project.participants}</td>
                        <td><span className={`status-${project.status.toLowerCase()}`}>{project.status}</span></td>
                        <td>
                          <button className="btn-small btn-danger" onClick={() => handleDeleteProject(project.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* User Engagement Analytics */}
            <div className="admin-box">
              <h3>📊 User Engagement Analytics</h3>
              <p className="admin-description">Monitor user participation and track progress</p>
              
              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-number">120</span>
                  <span className="stat-name">Total Users</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">{lessons.reduce((sum, l) => sum + l.students, 0)}</span>
                  <span className="stat-name">Lessons Enrolled</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">{projects.reduce((sum, p) => sum + p.participants, 0)}</span>
                  <span className="stat-name">Project Participants</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">92%</span>
                  <span className="stat-name">Completion Rate</span>
                </div>
              </div>

              <h4 style={{marginTop: '30px', marginBottom: '15px'}}>User Activity Details</h4>
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>User Name</th>
                      <th>Lessons Completed</th>
                      <th>Projects Joined</th>
                      <th>Progress</th>
                      <th>Last Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userEngagements.map((user) => (
                      <tr key={user.userId}>
                        <td>{user.userName}</td>
                        <td>{user.lessonsCompleted}</td>
                        <td>{user.projectsJoined}</td>
                        <td>
                          <div className="small-progress-bar">
                            <div className="small-progress" style={{width: `${user.progressPercentage}%`}}>
                              {user.progressPercentage}%
                            </div>
                          </div>
                        </td>
                        <td>{user.lastActive}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sustainability Resources */}
            <div className="admin-box">
              <h3>🔧 Sustainability Resources</h3>
              <p className="admin-description">Update and manage learning resources</p>
              <div className="admin-buttons">
                <button>Add Resource</button>
                <button>View All Resources</button>
                <button>Update Categories</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default HomePage;
