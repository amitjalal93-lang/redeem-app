import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Startingpage = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => {
      navigate("/register");
    }, 1300);
  };

  return (
    <div
      className={`h-screen flex justify-center items-center bg-linear-to-br from-gray-900 via-black to-gray-800 transition-all duration-1000 ${
        isAnimating
          ? "opacity-0 scale-90 translate-y-10 blur-sm"
          : "opacity-100 scale-100 translate-y-0 blur-0"
      }`}
    >
      <button
        onClick={handleClick}
        className="group transition-all duration-500 hover:scale-105"
      >
        <div className="border-2 border-gray-600 object-cover px-8 rounded-2xl bg-gray-800 bg-opacity-70 py-10 shadow-[0_0_40px_rgba(0,0,0,0.6)] hover:shadow-[0_0_60px_rgba(0,0,0,0.9)] transition-all">
          <div className="flex justify-center items-center">
            <img
              className="border-4 border-gray-700 rounded-full group-hover:scale-110 transition-transform duration-700"
              src="avatar.png"
              alt="avatar"
              width={350}
            />
          </div>
          <h1 className="mt-6 flex justify-center items-center text-5xl font-extrabold bg-linear-to-r from-blue-500 via-purple-400 to-pink-500 text-transparent bg-clip-text drop-shadow-[0_2px_10px_rgba(59,130,246,0.5)]">
            Zippy Gains Earn Reward
          </h1>
        </div>
      </button>
    </div>
  );
};

export default Startingpage;
