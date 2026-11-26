import React from "react";

function Skills({ skillList }) {
  return (
    <section className="section-card">
      <h2>Technical Skills (Passed via Props)</h2>
      <div className="skills-wrap">
        {skillList.map((skill, index) => (
          <div key={index} className="skill-chip">
            <span>{skill.name}</span>
            <span className="skill-level">{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
