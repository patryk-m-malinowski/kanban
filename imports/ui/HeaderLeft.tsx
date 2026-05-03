import React from "react";

export const HeaderLeft = ({ username }: { username: string | null }) => {
  return (
    <div className="header-left" style={{ overflow: "hidden", display: "flex", alignItems: "center", gap: "10px" }}>
      <img src="/ltf-logo-64.jpg" alt="LTF Logo" className="ltf-logo" />
      <h1 className="title-text">Pomidor</h1>
      {username && <p className="welcome-text">Welcome, {username}</p>}
    </div>
  );
};

export default HeaderLeft;