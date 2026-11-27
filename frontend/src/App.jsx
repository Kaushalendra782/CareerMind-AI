import axios from "axios";
import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  BrainCircuit,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Sparkles,
  TrendingUp,
  Target,
  Code,
  Database,
  ChartNoAxesCombined,
  Upload,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import "./index.css";
import { getDashboardData } from "./services/api";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Resume Analyzer", icon: FileText },
    { name: "Job Matcher", icon: BriefcaseBusiness },
    { name: "Skill Gap", icon: BrainCircuit },
  ];

  const pageDescriptions = {
    Dashboard: "Track your career progress and discover your next opportunity.",
    "Resume Analyzer": "Analyze your resume and discover areas for improvement.",
    "Job Matcher": "Find how well your profile matches a job description.",
    "Skill Gap": "Identify the skills you need to achieve your career goals.",
    Settings: "Manage your CareerMind AI preferences.",
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon">
            <BrainCircuit size={24} />
          </div>

          <div>
            <h2>CareerMind</h2>
            <span>AI Intelligence</span>
          </div>
        </div>

        <div className="menu-label">MENU</div>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`menu-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <button
            className={`menu-item ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <div className="user-profile">
            <div className="avatar">KS</div>

            <div className="user-info">
              <h4>Kaushalendra</h4>
              <p>AI Developer</p>
            </div>

            <ChevronDown size={16} />
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Navbar */}
        <header className="topbar">

          <div>
            <p className="breadcrumb">
              Workspace / {activePage}
            </p>

            <h1>{activePage}</h1>
          </div>

          <div className="topbar-actions">

            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search anything..." />
            </div>

            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

          </div>

        </header>

        {/* Dynamic Pages */}

        {activePage === "Dashboard" && (
          <Dashboard
            onAnalyze={() => setActivePage("Resume Analyzer")}
            onSkillGap={() => setActivePage("Skill Gap")}
          />
        )}

        {activePage === "Resume Analyzer" && (
          <ResumeAnalyzer />
        )}

        {activePage === "Job Matcher" && (
          <JobMatcher />
        )}

        {activePage === "Skill Gap" && (
          <SkillGap />
        )}

        {activePage === "Settings" && (
          <SettingsPage />
        )}

      </main>

    </div>
  );
}

/* =========================
   DASHBOARD
========================= */

function Dashboard({ onAnalyze, onSkillGap }) {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [resumeSkills, setResumeSkills] = useState([]);
  const [skillGapData, setSkillGapData] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboardData();
      setDashboardData(data);

      const savedSkills = JSON.parse(
        localStorage.getItem("careermind_resume_skills") || "[]"
      );

      const savedGap = JSON.parse(
        localStorage.getItem("careermind_skill_gap") || "null"
      );

      setResumeSkills(savedSkills);
      setSkillGapData(savedGap);

    } catch (err) {
      console.error("Dashboard API Error:", err);
      setError("Unable to connect to CareerMind AI backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const technicalSkills = resumeSkills.length > 0
    ? resumeSkills.slice(0, 5).map((skill, index) => ({
        name: skill,
        percentage: Math.max(40, 90 - index * 10),
        color: ["purple", "blue", "green", "orange", "pink"][index % 5]
      }))
    : [
        { name: "Python", percentage: 85, color: "purple" },
        { name: "Machine Learning", percentage: 70, color: "blue" },
        { name: "SQL", percentage: 65, color: "green" },
        { name: "Data Structures", percentage: 55, color: "orange" },
        { name: "Deep Learning", percentage: 40, color: "pink" }
      ];

  const missingSkills = skillGapData?.missing_skills || [];

  const recommendations = missingSkills.length > 0
    ? missingSkills.slice(0, 3).map((skill, index) => ({
        title: `Learn ${skill}`,
        description: `Develop ${skill} through structured learning and practical projects.`,
        tag: index === 0 ? "High Priority" : "Recommended",
        icon: Code
      }))
    : [
        {
          title: "Build ML Projects",
          description: "Create real-world machine learning projects for your portfolio.",
          tag: "High Priority",
          icon: Code
        },
        {
          title: "Strengthen SQL",
          description: "Practice advanced queries and database optimization.",
          tag: "Medium Priority",
          icon: Database
        },
        {
          title: "Learn Deep Learning",
          description: "Improve your AI profile with neural networks.",
          tag: "High Priority",
          icon: BrainCircuit
        }
      ];

  return (
    <>
      {/* Welcome */}

      <section className="welcome-section">
        <div>
          <h2>Welcome back, Kaushalendra 👋</h2>

          <p>
            Track your career progress and discover your next opportunity.
          </p>
        </div>

        <button className="primary-btn" onClick={onAnalyze}>
          <Sparkles size={18} />
          Analyze Resume
        </button>
      </section>

      {/* Loading */}

      {loading && (
        <div className="card" style={{ padding: "25px", marginBottom: "20px" }}>
          <p>Connecting to CareerMind AI backend...</p>
        </div>
      )}

      {/* Error */}

      {error && (
        <div
          className="card"
          style={{
            padding: "20px",
            marginBottom: "20px",
            border: "1px solid rgba(255, 80, 80, 0.3)",
          }}
        >
          <p style={{ color: "#ff6b6b" }}>{error}</p>

          <button className="primary-btn" onClick={fetchDashboard}>
            Retry Connection
          </button>
        </div>
      )}

      {/* Statistics */}

      {dashboardData && (
        <section className="stats-grid">

          <StatCard
            title="Resume Score"
            value={`${dashboardData.resume_score}/100`}
            change="Resume Analysis"
            icon={FileText}
            color="purple"
          />

          <StatCard
            title="Skills Detected"
            value={resumeSkills.length || dashboardData.skills_detected}
            change="Skills Identified"
            icon={BrainCircuit}
            color="blue"
          />

          <StatCard
            title="Job Matches"
            value={dashboardData.job_matches}
            change="Job Compatibility"
            icon={BriefcaseBusiness}
            color="green"
          />

          <StatCard
            title="Career Readiness"
            value={`${skillGapData?.readiness_percentage ?? dashboardData.career_readiness}%`}
            change={skillGapData?.readiness_status || "Career Progress"}
            icon={Target}
            color="orange"
          />

        </section>
      )}

      {/* Main Dashboard */}

      <section className="dashboard-grid">

        {/* Technical Skills */}

        <div className="card skills-card">

          <div className="card-header">
            <div>
              <h3>Technical Skills</h3>
              <p>Your detected resume skills</p>
            </div>

            <button className="text-btn" onClick={onSkillGap}>
              View all
            </button>
          </div>

          {technicalSkills.map((skill) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              percentage={skill.percentage}
              color={skill.color}
            />
          ))}

          {resumeSkills.length === 0 && (
            <p style={{ marginTop: "15px", opacity: 0.7 }}>
              Analyze your resume to see your detected skills here.
            </p>
          )}

        </div>

        {/* Career Goal */}

        <div className="card career-card">

          <div className="card-header">
            <div>
              <h3>Career Goal</h3>
              <p>Your target career path</p>
            </div>
          </div>

          <div className="career-icon">
            <BrainCircuit size={30} />
          </div>

          <h2>
            {skillGapData?.target_career ||
              dashboardData?.target_career ||
              "AI Engineer"}
          </h2>

          <p className="career-description">
            Your progress towards your target career.
          </p>

          <div className="career-progress">

            <div className="progress-info">
              <span>Overall Progress</span>

              <strong>
                {skillGapData?.readiness_percentage ??
                  dashboardData?.career_readiness ??
                  0}%
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill purple"
                style={{
                  width: `${skillGapData?.readiness_percentage ??
                    dashboardData?.career_readiness ??
                    0}%`,
                }}
              ></div>
            </div>

          </div>

          <button className="career-btn" onClick={onSkillGap}>
            View Career Roadmap
          </button>

        </div>

      </section>

      {/* AI Recommendations */}

      <section className="card recommendations-card">

        <div className="card-header">
          <div>
            <h3>AI Recommendations</h3>
            <p>Suggestions based on your skill gaps</p>
          </div>

          <div className="ai-badge">
            <Sparkles size={15} />
            Personalized
          </div>
        </div>

        <div className="recommendations-grid">

          {recommendations.map((item, index) => (
            <Recommendation
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
              tag={item.tag}
            />
          ))}

        </div>

      </section>

    </>
  );
}

/* =========================
   RESUME ANALYZER
========================= */

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your resume PDF first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/resume/analyze",
        formData
      );

      setResult(response.data.data);
      localStorage.setItem(
  "careermind_resume_skills",
  JSON.stringify(response.data.data.skills_detected)
);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Resume analysis failed. Please check if backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const insightCardStyle = {
    padding: "20px",
    marginBottom: "16px",
    borderRadius: "14px",
    background: "var(--card-bg, rgba(255,255,255,0.04))",
    border: "1px solid rgba(139,92,246,0.18)"
  };

  const headingStyle = {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "16px"
  };

  return (
    <section className="page-container">

      {/* Page Header */}
      <div className="page-intro">
        <h2>AI Resume Analyzer</h2>
        <p>
          Upload your resume to evaluate your skills, experience,
          and career profile.
        </p>
      </div>

      {/* Upload Section */}
      <div className="feature-card">

        <div className="feature-icon purple">
          <FileText size={28} />
        </div>

        <h3>Upload Your Resume</h3>

        <p>
          Upload your PDF resume to get started with resume analysis.
        </p>

        <label className="upload-area">

          <Upload size={35} />

          <h4>
            {file ? file.name : "Click to upload your resume"}
          </h4>

          <p>PDF files supported</p>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => {
              const selectedFile = e.target.files?.[0] || null;

              setFile(selectedFile);
              setResult(null);
              setError("");
            }}
          />

        </label>

        {file && (
          <div className="file-selected">
            <CheckCircle2 size={18} />
            Resume selected successfully
          </div>
        )}

        <button
          className="primary-btn"
          onClick={handleAnalyze}
          disabled={!file || loading}
        >
          <Sparkles size={18} />
          {loading ? "Analyzing Resume..." : "Analyze Resume"}
        </button>

        {loading && (
          <div className="feature-note">
            <span>
              Extracting resume details and generating personalized insights...
            </span>
          </div>
        )}

        {error && (
          <div className="feature-note" style={{ color: "#ef4444" }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

      </div>

      {/* Analysis Results */}
      {result && (

        <div style={{ marginTop: "28px" }}>

          {/* Score */}
          <div className="card" style={{ padding: "24px" }}>

            <div style={{ textAlign: "center", marginBottom: "24px" }}>

              <h3>Resume Analysis Result</h3>

              <div
                style={{
                  fontSize: "52px",
                  fontWeight: "800",
                  color: "#8b5cf6",
                  margin: "12px 0"
                }}
              >
                {result.resume_score}/100
              </div>

              <p>Resume Score</p>

            </div>

            <div
              style={{
                background: "#e5e7eb",
                height: "12px",
                borderRadius: "20px",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  width: `${result.resume_score}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #8b5cf6, #6366f1)",
                  borderRadius: "20px",
                  transition: "width 0.7s ease"
                }}
              />
            </div>

            <p style={{ marginTop: "12px", textAlign: "center" }}>
              Score generated by CareerMind AI's current resume scoring algorithm.
            </p>

          </div>

          {/* Statistics */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "14px",
              marginTop: "20px"
            }}
          >

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#8b5cf6" }}>
                {result.total_skills}
              </h2>
              <p>Skills Detected</p>
            </div>

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#6366f1" }}>
                {result.text_length.toLocaleString()}
              </h2>
              <p>Characters Extracted</p>
            </div>

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#10b981" }}>
                {(result.detected_sections || []).length}
              </h2>
              <p>Sections Detected</p>
            </div>

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#ef4444" }}>
                {(result.missing_sections || []).length}
              </h2>
              <p>Missing Sections</p>
            </div>

          </div>

          {/* Detected Skills */}
          <div className="card" style={{ ...insightCardStyle, marginTop: "20px" }}>

            <h3 style={headingStyle}>
              <BrainCircuit size={20} />
              Detected Skills
            </h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>

              {(result.skills_detected || []).length > 0 ? (

                result.skills_detected.map((skill, index) => (
                  <span
                    key={index}
                    style={{
                      padding: "8px 13px",
                      background: "#ede9fe",
                      color: "#6d28d9",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "600"
                    }}
                  >
                    {skill}
                  </span>
                ))

              ) : (
                <p>No technical skills detected.</p>
              )}

            </div>

          </div>

          {/* Resume Strengths */}
          <div className="card" style={insightCardStyle}>

            <h3 style={headingStyle}>
              <CheckCircle2 size={20} color="#10b981" />
              Resume Strengths
            </h3>

            {(result.strengths || []).length > 0 ? (

              (result.strengths || []).map((strength, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "12px",
                    alignItems: "flex-start"
                  }}
                >
                  <CheckCircle2
                    size={18}
                    color="#10b981"
                    style={{ flexShrink: 0, marginTop: "2px" }}
                  />

                  <p style={{ margin: 0 }}>{strength}</p>
                </div>
              ))

            ) : (
              <p>No strengths available.</p>
            )}

          </div>

          {/* Detected Sections */}
          <div className="card" style={insightCardStyle}>

            <h3 style={headingStyle}>
              📂 Resume Sections
            </h3>

            <p style={{ marginBottom: "10px", fontWeight: "600" }}>
              Detected Sections
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>

              {(result.detected_sections || []).map((section, index) => (
                <span
                  key={index}
                  style={{
                    padding: "7px 12px",
                    borderRadius: "20px",
                    background: "#dcfce7",
                    color: "#166534",
                    fontSize: "13px",
                    fontWeight: "600"
                  }}
                >
                  ✓ {section}
                </span>
              ))}

            </div>

            <p style={{ marginTop: "20px", marginBottom: "10px", fontWeight: "600" }}>
              Missing Sections
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>

              {(result.missing_sections || []).length > 0 ? (

                result.missing_sections.map((section, index) => (
                  <span
                    key={index}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "20px",
                      background: "#fee2e2",
                      color: "#991b1b",
                      fontSize: "13px",
                      fontWeight: "600"
                    }}
                  >
                    + {section}
                  </span>
                ))

              ) : (
                <p>All major sections detected!</p>
              )}

            </div>

          </div>

          {/* Improvement Suggestions */}
          <div className="card" style={insightCardStyle}>

            <h3 style={headingStyle}>
              💡 Improvement Suggestions
            </h3>

            {(result.improvement_suggestions || []).length > 0 ? (

              result.improvement_suggestions.map((suggestion, index) => (

                <div
                  key={index}
                  style={{
                    padding: "16px",
                    marginBottom: "12px",
                    borderRadius: "12px",
                    background: "rgba(139,92,246,0.06)",
                    border: "1px solid rgba(139,92,246,0.15)"
                  }}
                >

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "8px"
                    }}
                  >

                    <h4 style={{ margin: 0 }}>
                      {index + 1}. {suggestion.title}
                    </h4>

                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: "11px",
                        fontWeight: "700",
                        textTransform: "uppercase",
                        background:
                          suggestion.priority === "high"
                            ? "#fee2e2"
                            : "#fef3c7",
                        color:
                          suggestion.priority === "high"
                            ? "#b91c1c"
                            : "#92400e"
                      }}
                    >
                      {suggestion.priority} priority
                    </span>

                  </div>

                  <p style={{ margin: 0, lineHeight: "1.6" }}>
                    {suggestion.description}
                  </p>

                </div>

              ))

            ) : (
              <p>Your resume looks good. No suggestions available.</p>
            )}

          </div>

          {/* Recommended Skills */}
          <div className="card" style={insightCardStyle}>

            <h3 style={headingStyle}>
              🚀 Recommended Skills to Learn
            </h3>

            <p style={{ marginBottom: "16px" }}>
              These skills may help strengthen your technical profile.
              Learn them according to your career goals.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>

              {(result.recommended_skills || []).length > 0 ? (

                result.recommended_skills.map((skill, index) => (
                  <span
                    key={index}
                    style={{
                      padding: "9px 14px",
                      background: "#dbeafe",
                      color: "#1d4ed8",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "600"
                    }}
                  >
                    + {skill}
                  </span>
                ))

              ) : (
                <p>All recommended skills are already detected!</p>
              )}

            </div>

          </div>

          {/* ATS Tips */}
          <div className="card" style={insightCardStyle}>

            <h3 style={headingStyle}>
              📋 ATS Optimization Tips
            </h3>

            {(result.ats_tips || []).map((tip, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "10px",
                  marginBottom: "12px",
                  alignItems: "flex-start"
                }}
              >

                <CheckCircle2
                  size={18}
                  color="#8b5cf6"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />

                <p style={{ margin: 0, lineHeight: "1.6" }}>
                  {tip}
                </p>

              </div>
            ))}

          </div>

        </div>

      )}

      {/* Feature Cards */}
      <div className="feature-grid" style={{ marginTop: "24px" }}>

        <FeatureBox
          icon={Target}
          title="Resume Score"
          description="Evaluate the overall strength of your resume."
        />

        <FeatureBox
          icon={BrainCircuit}
          title="Skill Extraction"
          description="Identify technical and professional skills."
        />

        <FeatureBox
          icon={ChartNoAxesCombined}
          title="Improvement Insights"
          description="Discover areas that need improvement."
        />

      </div>

    </section>
  );
}

/* =========================
   JOB MATCHER
========================= */

function JobMatcher() {
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description first.");
      return;
    }

    const resumeSkills = JSON.parse(
      localStorage.getItem("careermind_resume_skills") || "[]"
    );

    if (!resumeSkills.length) {
      setError(
        "Please analyze your resume first in Resume Analyzer. Your detected skills will be used here."
      );
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/job-match/analyze",
        {
          job_description: jobDescription,
          resume_skills: resumeSkills
        }
      );

      setResult(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Job analysis failed. Please check if backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const cardStyle = {
    padding: "22px",
    marginTop: "20px",
    borderRadius: "14px",
    border: "1px solid rgba(139,92,246,0.2)"
  };

  const getMatchColor = (percentage) => {
    if (percentage >= 80) return "#10b981";
    if (percentage >= 60) return "#6366f1";
    if (percentage >= 40) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <section className="page-container">

      {/* Header */}
      <div className="page-intro">
        <h2>Job Match Analyzer</h2>

        <p>
          Compare your resume skills against job requirements
          and discover your compatibility.
        </p>
      </div>

      {/* Input */}
      <div className="feature-card">

        <div className="feature-icon blue">
          <BriefcaseBusiness size={28} />
        </div>

        <h3>Paste Job Description</h3>

        <p>
          Add the complete job description for the role you want to apply for.
        </p>

        <textarea
          className="job-description-input"
          placeholder="Paste the complete job description here..."
          value={jobDescription}
          onChange={(e) => {
            setJobDescription(e.target.value);
            setResult(null);
            setError("");
          }}
          rows={9}
        />

        <div className="input-footer">
          <span>{jobDescription.length} characters</span>
        </div>

        <button
          className="primary-btn"
          onClick={handleAnalyze}
          disabled={!jobDescription.trim() || loading}
        >
          <Sparkles size={18} />
          {loading ? "Analyzing Job Match..." : "Analyze Job Match"}
        </button>

        {loading && (
          <div className="feature-note">
            <span>
              Comparing your resume skills with job requirements...
            </span>
          </div>
        )}

        {error && (
          <div className="feature-note" style={{ color: "#ef4444" }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

      </div>

      {/* Results */}
      {result && (

        <div style={{ marginTop: "28px" }}>

          {/* Match Score */}
          <div className="card" style={{ padding: "24px" }}>

            <div style={{ textAlign: "center" }}>

              <h3>Job Compatibility Result</h3>

              <div
                style={{
                  fontSize: "56px",
                  fontWeight: "800",
                  color: getMatchColor(result.match_percentage),
                  margin: "14px 0"
                }}
              >
                {result.match_percentage}%
              </div>

              <h3 style={{ color: getMatchColor(result.match_percentage) }}>
                {result.match_status}
              </h3>

              <p>
                Your resume skills match {result.match_percentage}% of
                the detected technical skills in this job description.
              </p>

            </div>

            {/* Progress */}
            <div
              style={{
                background: "#e5e7eb",
                height: "12px",
                borderRadius: "20px",
                overflow: "hidden",
                marginTop: "22px"
              }}
            >
              <div
                style={{
                  width: `${result.match_percentage}%`,
                  height: "100%",
                  background: getMatchColor(result.match_percentage),
                  borderRadius: "20px",
                  transition: "width 0.7s ease"
                }}
              />
            </div>

          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "14px",
              marginTop: "20px"
            }}
          >

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#8b5cf6" }}>
                {result.total_required_skills}
              </h2>
              <p>Required Skills</p>
            </div>

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#10b981" }}>
                {result.matched_skills.length}
              </h2>
              <p>Matched Skills</p>
            </div>

            <div className="card" style={{ padding: "20px", textAlign: "center" }}>
              <h2 style={{ color: "#ef4444" }}>
                {result.missing_skills.length}
              </h2>
              <p>Missing Skills</p>
            </div>

          </div>

          {/* Matched Skills */}
          <div className="card" style={cardStyle}>

            <h3 style={{ marginBottom: "16px" }}>
              <CheckCircle2 size={20} color="#10b981" />
              Matched Skills
            </h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>

              {result.matched_skills.length > 0 ? (

                result.matched_skills.map((skill, index) => (
                  <span
                    key={index}
                    style={{
                      padding: "8px 13px",
                      background: "#dcfce7",
                      color: "#166534",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "600"
                    }}
                  >
                    ✓ {skill}
                  </span>
                ))

              ) : (
                <p>No matching skills detected.</p>
              )}

            </div>

          </div>

          {/* Missing Skills */}
          <div className="card" style={cardStyle}>

            <h3 style={{ marginBottom: "16px" }}>
              <AlertCircle size={20} color="#ef4444" />
              Missing Skills
            </h3>

            <p style={{ marginBottom: "14px" }}>
              These skills were detected in the job description
              but not found in your analyzed resume.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>

              {result.missing_skills.length > 0 ? (

                result.missing_skills.map((skill, index) => (
                  <span
                    key={index}
                    style={{
                      padding: "8px 13px",
                      background: "#fee2e2",
                      color: "#991b1b",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "600"
                    }}
                  >
                    + {skill}
                  </span>
                ))

              ) : (
                <p>Excellent! All detected job skills are present in your resume.</p>
              )}

            </div>

          </div>

          {/* Recommendations */}
          <div className="card" style={cardStyle}>

            <h3 style={{ marginBottom: "16px" }}>
              🚀 Skill Improvement Plan
            </h3>

            {result.recommendations.length > 0 ? (

              result.recommendations.map((recommendation, index) => (
                <div
                  key={index}
                  style={{
                    padding: "14px",
                    marginBottom: "10px",
                    borderRadius: "10px",
                    background: "rgba(139,92,246,0.06)",
                    border: "1px solid rgba(139,92,246,0.15)"
                  }}
                >
                  <p style={{ margin: 0, lineHeight: "1.6" }}>
                    {index + 1}. {recommendation}
                  </p>
                </div>
              ))

            ) : (
              <p>No additional recommendations available.</p>
            )}

          </div>

        </div>

      )}

      {/* Feature Cards */}
      <div className="feature-grid" style={{ marginTop: "24px" }}>

        <FeatureBox
          icon={Target}
          title="Compatibility Score"
          description="Measure your profile compatibility with the job."
        />

        <FeatureBox
          icon={CheckCircle2}
          title="Matching Skills"
          description="Identify skills you already have."
        />

        <FeatureBox
          icon={AlertCircle}
          title="Missing Skills"
          description="Identify skills required by the job."
        />

      </div>

    </section>
  );
}

/* =========================
   SKILL GAP ANALYZER
========================= */

function SkillGap() {
  const [career, setCareer] = useState("AI Engineer");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const careers = [
    "AI Engineer",
    "Data Scientist",
    "ML Engineer",
    "Data Analyst",
    "Backend Developer"
  ];

  const analyzeSkills = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const resumeSkills = JSON.parse(
        localStorage.getItem("careermind_resume_skills") || "[]"
      );

      if (!resumeSkills.length) {
        setError(
          "Please analyze your resume first using Resume Analyzer."
        );
        setLoading(false);
        return;
      }

      const response = await axios.post(
        "http://127.0.0.1:8000/api/skill-gap/analyze",
        {
          resume_skills: resumeSkills,
          target_career: career
        }
      );

      setResult(response.data.data);

localStorage.setItem(
  "careermind_skill_gap",
  JSON.stringify(response.data.data)
);

    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to analyze skills. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-container">

      <div className="page-intro">
        <h2>Skill Gap Analysis</h2>

        <p>
          Understand your current skills and identify
          what you need to learn for your target career.
        </p>
      </div>

      {/* Career Selection */}

      <div className="card skill-gap-card">

        <div className="card-header">
          <div>
            <h3>Career Target</h3>
            <p>Select the career you want to pursue</p>
          </div>

          <div className="ai-badge">
            <Sparkles size={15} />
            AI Insights
          </div>
        </div>

        <select
          value={career}
          onChange={(e) => {
            setCareer(e.target.value);
            setResult(null);
            setError("");
          }}
          className="input-field"
        >
          {careers.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          className="primary-btn"
          onClick={analyzeSkills}
          disabled={loading}
          style={{ marginTop: "20px" }}
        >
          {loading ? "Analyzing Skills..." : "Analyze Skill Gap"}
        </button>

      </div>

      {/* Error */}

      {error && (
        <div className="card">
          <p style={{ color: "#ff6b6b" }}>
            {error}
          </p>
        </div>
      )}

      {/* Analysis Result */}

      {result && (

        <>

          <div className="card skill-gap-card">

            <div className="card-header">
              <div>
                <h3>{result.target_career} Skill Assessment</h3>
                <p>Your career readiness analysis</p>
              </div>

              <div className="ai-badge">
                <Sparkles size={15} />
                Analysis Complete
              </div>
            </div>

            <div style={{ marginBottom: "25px" }}>

              <h2 style={{ fontSize: "36px" }}>
                {result.readiness_percentage}%
              </h2>

              <p>
                Career Readiness: {result.readiness_status}
              </p>

              <div className="progress-track">
                <div
                  className="progress-fill purple"
                  style={{
                    width: `${result.readiness_percentage}%`
                  }}
                ></div>
              </div>

            </div>

            <div className="stats-grid">

              <div className="stat-card">
                <h3>{result.total_required_skills}</h3>
                <p>Required Skills</p>
              </div>

              <div className="stat-card">
                <h3>{result.skills_matched}</h3>
                <p>Skills Matched</p>
              </div>

              <div className="stat-card">
                <h3>{result.skills_missing}</h3>
                <p>Skills Missing</p>
              </div>

            </div>

          </div>

          {/* Matched Skills */}

          <div className="card skill-gap-card">

            <div className="card-header">
              <div>
                <h3>Skills You Already Have</h3>
                <p>Your resume matches these career requirements</p>
              </div>
            </div>

            <div className="skills-list">
              {result.matched_skills.length > 0 ? (
                result.matched_skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    ✓ {skill}
                  </span>
                ))
              ) : (
                <p>No matching skills found.</p>
              )}
            </div>

          </div>

          {/* Missing Skills */}

          <div className="card skill-gap-card">

            <div className="card-header">
              <div>
                <h3>Skills You Need to Learn</h3>
                <p>Focus on these skills to improve career readiness</p>
              </div>
            </div>

            {result.missing_skills.length > 0 ? (
              result.missing_skills.map((skill, index) => (
                <div className="gap-skill" key={skill}>

                  <div className="gap-skill-header">
                    <span>{skill}</span>

                    <div>
                      <strong>0%</strong>
                      <span className="skill-status">
                        Needs Learning
                      </span>
                    </div>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill purple"
                      style={{ width: "0%" }}
                    ></div>
                  </div>

                </div>
              ))
            ) : (
              <p>
                Great! Your resume contains all the required skills
                for this career profile.
              </p>
            )}

          </div>

          {/* Learning Roadmap */}

          <div className="card roadmap-card">

            <div className="card-header">
              <div>
                <h3>Recommended Learning Roadmap</h3>
                <p>Focus on your missing skills first</p>
              </div>
            </div>

            {result.missing_skills.length > 0 ? (
              result.missing_skills.map((skill, index) => (
                <RoadmapItem
                  key={skill}
                  number={String(index + 1).padStart(2, "0")}
                  title={skill}
                  description={`Develop practical knowledge of ${skill} through learning and hands-on projects.`}
                  duration="2-4 Weeks"
                />
              ))
            ) : (
              <p>
                Continue building projects and improving your
                existing skills.
              </p>
            )}

          </div>

        </>

      )}

    </section>
  );
}

/* =========================
   SETTINGS
========================= */

function SettingsPage() {
  return (
    <section className="page-container">

      <div className="page-intro">
        <h2>Settings</h2>
        <p>Manage your profile and application preferences.</p>
      </div>

      <div className="card settings-card">

        <h3>Profile Information</h3>

        <div className="settings-profile">
          <div className="avatar">KS</div>

          <div>
            <h4>Kaushalendra Singh</h4>
            <p>AI Developer</p>
          </div>
        </div>

        <div className="settings-row">
          <span>Application</span>
          <strong>CareerMind AI</strong>
        </div>

        <div className="settings-row">
          <span>Target Career</span>
          <strong>AI Engineer</strong>
        </div>

        <div className="settings-row">
          <span>Account Status</span>
          <strong>Local Development</strong>
        </div>

      </div>

    </section>
  );
}

/* =========================
   REUSABLE COMPONENTS
========================= */

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="stat-card">

      <div className="stat-top">

        <div className={`stat-icon ${color}`}>
          <Icon size={21} />
        </div>

        <span className="stat-change">
          <TrendingUp size={14} />
          {change}
        </span>

      </div>

      <p>{title}</p>
      <h2>{value}</h2>

    </div>
  );
}

function SkillBar({ name, percentage, color }) {
  return (
    <div className="skill-item">

      <div className="skill-info">
        <span>{name}</span>
        <strong>{percentage}%</strong>
      </div>

      <div className="progress-track">
        <div
          className={`progress-fill ${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

    </div>
  );
}

function Recommendation({ icon: Icon, title, description, tag }) {
  return (
    <div className="recommendation-item">

      <div className="recommendation-icon">
        <Icon size={22} />
      </div>

      <div className="recommendation-content">

        <h4>{title}</h4>
        <p>{description}</p>

        <span className="recommendation-tag">
          {tag}
        </span>

      </div>

    </div>
  );
}

function FeatureBox({ icon: Icon, title, description }) {
  return (
    <div className="card feature-box">

      <div className="feature-icon purple">
        <Icon size={22} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

    </div>
  );
}

function RoadmapItem({ number, title, description, duration }) {
  return (
    <div className="roadmap-item">

      <div className="roadmap-number">
        {number}
      </div>

      <div className="roadmap-content">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>

      <span className="roadmap-duration">
        {duration}
      </span>

    </div>
  );
}

export default App;