import React from "react";

export const HeaderLeft = ({ username }: { username: string | null }) => {
  return (
    <div className="com-patrykmalinowski-pomidor-header-left overflow-hidden flex items-center gap-2.5">
      <div className="com-patrykmalinowski-pomidor-header-left__logo-container">
        <img src="/ltf-logo-64.jpg" alt="LTF Logo" className="com-patrykmalinowski-pomidor-header-left__logo" />
      </div>
      <h1 className="com-patrykmalinowski-pomidor-header-left__title-text margin-0">Pomidor</h1>
      {username && <p className="com-patrykmalinowski-pomidor-header-left__welcome-text text-nowrap hidden lg:block">Welcome, {username}</p>}
    </div>
  );
};

export default HeaderLeft;