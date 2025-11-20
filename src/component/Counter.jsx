import React from "react";

const Counter = ({ counter }) => {
  return (
    <div className="w-full h-full flex justify-center items-end font-mono font-semibold text-center gap-5">
      <div className="w-100 h-100 shadow-2xl shadow-sky-300 rounded-full flex justify-center items-center bg-zinc-100 max-sm:w-80 max-sm:h-80">
        <div className="w-[90%] h-[90%] flex justify-center items-center rounded-full bg-zinc-900/30">
          <h1 className="text-5xl text-zinc-800">{counter}</h1>
        </div>
      </div>
    </div>
  );
};

export default Counter;
