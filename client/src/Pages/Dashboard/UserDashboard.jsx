import React, { useEffect, useState } from "react";
import { FiHome, FiUser, FiFileText, FiLogOut } from "react-icons/fi";
import ProfileSection from "./Sections/ProfileSection";
import ApplicationsSection from "./Sections/ApplicationSection";
import { getUserProfile, getUserApplications } from "../../utils/api";
import "./UserDashboard.css";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const userRes = await getUserProfile(token);
        const appsRes = await getUserApplications(token);

        if (userRes.ok) setUser(userRes.data);
        else setError(userRes.message || "Failed to load user data");

        if (appsRes.ok) setApplications(appsRes.data);
      } catch (e) {
        setError("Something went wrong while loading data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="dashboard-error">
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-menu">
            <div className="user-avatar">{getInitials(user?.name)}</div>
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-email">{user?.email}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <FiLogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="dashboard-nav">
        <button
          className={`nav-btn ${activeSection === "overview" ? "active" : ""}`}
          onClick={() => setActiveSection("overview")}
        >
          <FiHome size={20} />
        </button>

        <button
          className={`nav-btn ${activeSection === "profile" ? "active" : ""}`}
          onClick={() => setActiveSection("profile")}
        >
          <FiUser size={20} />
        </button>

        <button
          className={`nav-btn ${
            activeSection === "applications" ? "active" : ""
          }`}
          onClick={() => setActiveSection("applications")}
        >
          <FiFileText size={20} />
          {applications.length > 0 && (
            <span className="nav-badge">{applications.length}</span>
          )}
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-main">
        {activeSection === "overview" && (
          <div className="overview-section">
            <div className="welcome-card">
              <div className="welcome-content">
                <h2>Welcome back, {user?.name}! 👋</h2>
                <p>Here's your job application dashboard overview</p>
              </div>
              <div className="welcome-graphic">
                <img className="graphic-circle" src="https://static.vecteezy.com/system/resources/thumbnails/007/318/235/small_2x/office-worker-flat-design-long-shadow-glyph-icon-party-maker-showman-businessman-admin-manager-silhouette-illustration-vector.jpg"/>
              </div>
            </div>

            {/* Quick Profile Preview */}
            <div className="profile-preview">
              <h3>Profile Overview</h3>
              <div className="preview-content">
                <div className="preview-item">
                  <label>Email</label>
                  <span>{user?.email}</span>
                </div>
                <div className="preview-item">
                  <label>Phone</label>
                  <span>{user?.number || "Not provided"}</span>
                </div>
                <div className="preview-item">
                  <label>Skills</label>
                  <span>
                    {user?.skills?.length > 0
                      ? user.skills.join(", ")
                      : "No skills added"}
                  </span>
                </div>
                <div className="preview-item">
                  <label>Experience</label>
                  <span>
                    {user?.experience?.length > 0
                      ? `${user.experience.length} position(s)`
                      : "No experience added"}
                  </span>
                </div>
              </div>
              <button
                className="edit-profile-btn"
                onClick={() => setActiveSection("profile")}
              >
                Edit Profile
              </button>
            </div>

            {/* Recent Applications */}
            {applications.length > 0 && (
              <div className="recent-applications">
                <div className="section-header">
                  <h3>Recent Applications</h3>
                  <button
                    className="view-all-btn"
                    onClick={() => setActiveSection("applications")}
                  >
                    View All
                  </button>
                </div>
                <div className="applications-list">
                  {applications.slice(0, 3).map((application) => (
                    <div
                      key={application._id}
                      className={`application-item status-${application.status}`}
                    >
                      <div className="app-main">
                        <div className="app-title">
                          {application.jobId?.title || "Unknown Position"}
                        </div>
                        <div className="app-company">
                          {application.jobId?.company || "Unknown Company"}
                        </div>
                      </div>
                      <div className="app-meta">
                        <span
                          className={`status-badge status-${application.status}`}
                        >
                          {application.status}
                        </span>
                        <span className="app-date">
                          {new Date(application.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "profile" && user && (
          <ProfileSection
            user={user}
            setUser={setUser}
            onBack={() => setActiveSection("overview")}
          />
        )}

        {activeSection === "applications" && (
          <ApplicationsSection
            applications={applications}
            onBack={() => setActiveSection("overview")}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;