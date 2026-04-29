import React from "react";
import "./about.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Employee Management System</h1>
        <p>
          EMS (Employee Management System) is a modern web application designed
          to manage employee records efficiently. It helps HR/Admin to add,
          update, view and delete employee information easily.
        </p>
      </div>

      {/* Cards Section */}
      <div className="about-cards">
        <div className="about-card">
          <h3>🚀 Our Mission</h3>
          <p>
            To simplify employee record management with a fast, user-friendly and
            secure platform.
          </p>
        </div>

        <div className="about-card">
          <h3>💡 Our Vision</h3>
          <p>
            To provide a scalable system where organizations can manage employees
            smoothly with real-time updates.
          </p>
        </div>

        <div className="about-card">
          <h3>🔒 Security</h3>
          <p>
            Firebase Authentication ensures secure login & data handling for all
            users.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="about-team">
        <h2>Our Team</h2>

        <div className="team-grid">
          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60"
              alt="Team Member"
            />
            <h5>Bob Decker</h5>
            <p>CEO & Founder</p>
          </div>

          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop&q=60"
              alt="Team Member"
            />
            <h5>John Smith</h5>
            <p>Lead Developer</p>
          </div>

          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60"
              alt="Team Member"
            />
            <h5>Emily Johnson</h5>
            <p>Project Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
}