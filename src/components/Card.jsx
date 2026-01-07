import React from "react";

const Card = ({ children }) => {
  return (
    <div className="flex flex-col items-center justify-center align-middle bg-amber-50 p-4">
      {children}
    </div>
  );
};

export default Card;
