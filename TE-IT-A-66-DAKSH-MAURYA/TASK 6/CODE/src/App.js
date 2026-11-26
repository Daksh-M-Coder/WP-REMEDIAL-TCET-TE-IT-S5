import React from "react";
import Header from "./components/Header";
import StudentDetails from "./components/StudentDetails";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

function App() {
  const studentData = {
    name: "Maurya Daksh R",
    rollNo: "66",
    division: "TE-IT-A",
    department: "Information Technology",
    email: "daksh.maurya66@college.edu.in",
    cgpa: "8.75 / 10"
  };

  const skillsData = [
    { name: "HTML5 & CSS3", level: "Advanced" },
    { name: "JavaScript (ES6+)", level: "Advanced" },
    { name: "React.js (Components & Props)", level: "Intermediate" },
    { name: "Node.js & Express", level: "Intermediate" },
    { name: "PHP & MySQL", level: "Intermediate" }
  ];

  return (
    <div className="app-container">
      <Header
        title="Student Profile Application"
        subtitle="React Component Architecture & Props Demonstration"
        semester="Third Year IT | Sem V"
      />
      <StudentDetails student={studentData} />
      <Skills skillList={skillsData} />
      <Footer
        studentName={studentData.name}
        rollNo={studentData.rollNo}
        academicYear="2026–27"
      />
    </div>
  );
}

export default App;
