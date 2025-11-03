import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaTachometerAlt, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const Analyze = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Data passed from backend (via Upload.jsx)
  const result = location.state?.result || "Unknown";
  const score = location.state?.score || 0;

  // Determine colors & icons dynamically
  const isReal = result.toLowerCase() === "real";

  return (
    <>
      <style>{`
        .analyze-container {
          height: 100vh;
          width: 100vw;
          background: url("https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1920&q=80") 
            no-repeat center center/cover;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          color: white;
          font-family: "Poppins", sans-serif;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 40, 0.7);
          backdrop-filter: blur(6px);
          z-index: 0;
        }

        .analyze-card {
          z-index: 2;
          text-align: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 50px 60px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          backdrop-filter: blur(15px);
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .title {
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 15px;
          background: linear-gradient(90deg, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .result-icon {
          font-size: 4rem;
          color: ${isReal ? "#10b981" : "#ef4444"};
          margin-bottom: 15px;
          animation: popIn 1s ease;
        }

        @keyframes popIn {
          0% { transform: scale(0); opacity: 0; }
          80% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); }
        }

        .result-text {
          font-size: 1.8rem;
          font-weight: 600;
          color: ${isReal ? "#10b981" : "#f87171"};
          margin-bottom: 30px;
        }

        .score-container {
          width: 250px;
          height: 250px;
          border-radius: 50%;
          border: 8px solid rgba(255, 255, 255, 0.2);
          position: relative;
          margin: 0 auto 30px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), rgba(0,0,0,0.2));
        }

        .score-fill {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: conic-gradient(
            ${isReal ? "#10b981" : "#ef4444"} ${score * 3.6}deg,
            rgba(255,255,255,0.1) ${score * 3.6}deg
          );
          transform: rotate(-90deg);
        }

        .score-value {
          position: relative;
          font-size: 2rem;
          font-weight: 700;
          z-index: 2;
        }

        .dashboard-btn {
          margin-top: 20px;
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 12px 20px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .dashboard-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(79, 70, 229, 0.5);
        }
      `}</style>

      <div className="analyze-container">
        <div className="overlay"></div>

        <div className="analyze-card">
          <h1 className="title">🧠 Analysis Result</h1>

          <div className="result-icon">
            {isReal ? <FaCheckCircle /> : <FaTimesCircle />}
          </div>

          <h2 className="result-text">
            {isReal ? "This news appears to be Real ✅" : "This news appears to be Fake ❌"}
          </h2>

          {/* Circular Scoreboard */}
          <div className="score-container">
            <div className="score-fill"></div>
            <div className="score-value">{score}%</div>
          </div>

          <button className="dashboard-btn" onClick={() => navigate("/dashboard")}>
            <FaTachometerAlt /> Back to Dashboard
          </button>
        </div>
      </div>
    </>
  );
};

export default Analyze;
