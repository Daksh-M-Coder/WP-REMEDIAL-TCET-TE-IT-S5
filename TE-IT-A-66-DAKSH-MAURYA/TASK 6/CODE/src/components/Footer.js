import React from "react";

function Footer({ studentName, rollNo, academicYear }) {
  return (
    <footer className="footer-box">
      <span>
        Developed by <strong>{studentName}</strong> (Roll No: {rollNo})
      </span>
      <span>Academic Year {academicYear}</span>
    </footer>
  );
}

export default Footer;
