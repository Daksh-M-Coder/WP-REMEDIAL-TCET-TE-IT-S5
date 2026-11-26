import React from "react";

function Header({ title, subtitle, semester }) {
  return (
    <header className="header-box">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <span className="header-badge">{semester}</span>
    </header>
  );
}

export default Header;
