import React from "react";

function StudentDetails({ student }) {
  return (
    <section className="section-card">
      <h2>Student Information</h2>
      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Student Name</span>
          <span className="detail-value">{student.name}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Roll Number</span>
          <span className="detail-value">{student.rollNo}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Class &amp; Division</span>
          <span className="detail-value">{student.division}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Department</span>
          <span className="detail-value">{student.department}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Email Address</span>
          <span className="detail-value">{student.email}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Current CGPA</span>
          <span className="detail-value">{student.cgpa}</span>
        </div>
      </div>
    </section>
  );
}

export default StudentDetails;
