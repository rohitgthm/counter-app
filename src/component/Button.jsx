import React from "react";

const Button = ({ handleIncrese, handleDecrease }) => {
  return (
    <div>
      <button
        onClick={handleIncrese}
        className="bg-green-500 hover:bg-green-500/50 p-5 m-2 text-2xl text-white rounded cursor-pointer transition-all"
      >
        Increase +{" "}
      </button>
      <button
        onClick={handleDecrease}
        className="bg-red-500 hover:bg-red-500/50 p-5 m-2 text-2xl text-white rounded cursor-pointer transition-all"
      >
        Decrease -{" "}
      </button>
    </div>
  );
};

export default Button;
