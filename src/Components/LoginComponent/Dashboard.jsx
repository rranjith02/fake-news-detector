import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload, FaRobot, FaChartLine, FaSignOutAlt } from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleUpload = () => navigate("/upload");
  const handleChatbot = () => navigate("/chatbot");
  const handleAnalysis = () => navigate("/analyze");
  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes bgShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .dashboard-container {
          height: 100vh;
          width: 100vw;
          display: flex;
          overflow: hidden;
          background: linear-gradient(-45deg, #1e1b4b, #5c7cfa, #f78c6b, #8b5cf6);
          background-size: 400% 400%;
          animation: bgShift 12s ease infinite;
          font-family: 'Poppins', sans-serif;
          color: white;
        }

        /* Sidebar */
        .sidebar {
          width: 240px;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          border-right: 1px solid rgba(255, 255, 255, 0.15);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding: 25px 20px;
        }

        .sidebar h2 {
          text-align: center;
          font-weight: 700;
          font-size: 1.4rem;
          background: linear-gradient(90deg, #f4f5f7ff, #f5f3f7ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 30px;
        }

        .nav-button {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.1);
          padding: 12px 15px;
          margin-bottom: 15px;
          border-radius: 10px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #dbeafe;
        }

        .nav-button:hover {
          background: linear-gradient(135deg, #1511fa, #8b5cf6);
          transform: translateX(6px);
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.5);
        }

        /* Main Section */
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          animation: fadeIn 0.8s ease-out;
        }

        /* Top Navigation Bar */
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
        }

        .app-title {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(90deg, #f4f7f8ff, #f2f1f3ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logout-top-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border-radius: 10px;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          font-weight: 600;
          color: white;
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 20px rgba(239, 68, 68, 0.4);
          transition: all 0.3s ease;
        }

        .logout-top-btn:hover {
          background: linear-gradient(135deg, #dc2626, #991b1b);
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(239, 68, 68, 0.6);
        }

        /* Content Area */
        .content-area {
          flex: 1;
          padding: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .dashboard-box {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          max-width: 600px;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(235, 226, 236, 0.91);
        }

        .dashboard-box h1 {
          font-size: 2rem;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .dashboard-box p {
          font-size: 1rem;
          color: #e1e5f0ff;
        }

        @media (max-width: 768px) {
          .sidebar {
            display: none;
          }
          .top-bar {
            flex-direction: column;
            gap: 15px;
          }
          .dashboard-box {
            width: 90%;
            padding: 25px;
          }
        }
      `}</style>

      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="sidebar">
          <h2>🧠 Fake News AI</h2>

          <div className="nav-button" onClick={handleUpload}>
            <FaUpload /> Upload News
          </div>

          <div className="nav-button" onClick={handleChatbot}>
            <FaRobot /> Chatbot
          </div>

          <div className="nav-button" onClick={handleAnalysis}>
            <FaChartLine /> Analyze News
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Top Navigation Bar */}
          <div className="top-bar">
            <h1 className="app-title">Dashboard</h1>
            <button className="logout-top-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </div>

          {/* Center Content */}
          <div className="content-area">
            <div className="dashboard-box">
              <h1>Welcome to Fake News Detection Portal 👋</h1>
              <p>
                Use the sidebar to upload news, chat with our AI assistant, or analyze news authenticity.  
                Our intelligent system helps detect fake content instantly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
