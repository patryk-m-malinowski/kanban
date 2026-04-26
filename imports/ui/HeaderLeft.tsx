import React from "react";

export const HeaderLeft = ({ username }: { username: string | null }) => {
  return (
    <div style={{ overflow: "hidden", display: "flex", alignItems: "center", gap: "10px" }}>
      <img src="/ltf-logo-64.jpg" alt="LTF Logo" className="ltf-logo" />
      <div className="display-desktop">
        <h1 className="title-text">Pomidor Web Service</h1>
      </div>
      <div className="display-mobile">
        <h1 className="title-text">Pomidor</h1>
      </div>
      {username && <p className="welcome-text">Welcome, {username}!</p>}
    </div>
  );
};

export default HeaderLeft;