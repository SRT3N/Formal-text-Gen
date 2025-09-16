import React from "react";

function Header() {
  return (
    <header style={{ background: "#4a90e2", color: "white", padding: "20px" }}>
      <h1 style={{ margin: 0, textAlign: "center" }}>
        Formal Text Generator App
      </h1>
      <p style={{ textAlign: "center", marginTop: "8px" }}>
        Generate professional documents instantly
      </p>
    </header>
  );
}

export default Header;
