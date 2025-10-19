import React from "react";
import "./dasboard.css"; // custom CSS
import { useNavigate } from "react-router-dom";
import Form from "../form/form";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Welcome to HealthMate – <span>Sehat ka Smart Dost</span>
      </h1>

      <Form />

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
