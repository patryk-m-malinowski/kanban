import React from "react";

export function CentralBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="com-patrykmalinowski-pomidor-central-box min-h-0 w-full h-full flex flex-col justify-center items-center">
      <div className="com-patrykmalinowski-pomidor-central-box__box-container w-full max-w-xl max-h-full overflow-y-auto">
        <div className="com-patrykmalinowski-pomidor-central-box__box w-full flex flex-col items-stretch gap-1">
          {children}
        </div>
      </div>
    </div>
  );
}