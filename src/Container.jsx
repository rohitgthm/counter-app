import React from "react";

const Container = ({ children }) => {
  return (
    <div className="flex flex-col justify-center gap-15 items-center">
      {children}
    </div>
  );
};

export default Container;
