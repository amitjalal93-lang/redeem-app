import React from "react";
import { useTheme } from "../../providers/ThemeProvider";
const Exchange = ({ src, alt, coin, ammout, money }) => {
  const { darkMode } = useTheme();

  return (
    <div
      className={`border border-gray-700 rounded-2xl bg-gray-800/70 backdrop-blur-lg  text-white
                    transition transform hover:-translate-y-2 hover:scale-105
                    hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] duration-300
                    flex flex-col justify-between  px-3 py-2 ${
                      darkMode
                        ? "bg-gray-900 text-gray-500"
                        : "bg-l-to-b from-cyan-50 to-cyan-200"
                    }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className={`flex items-center justify-center ${alt}`}>
          <img className="rounded-xl object-contain" src={src} alt="logo" />
        </div>
        <h1 className="flex items-center gap-2 font-semibold text-cyan-400 text-sm sm:text-base">
          <img src="pasia.png" alt="coin" width={20} />
          {coin}
        </h1>
      </div>

      {/* Middle Section */}
      <div className="text-center my-3 sm:my-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-yellow-400">
          ₹{ammout}
        </h1>
        <h2 className="text-xs sm:text-sm mt-1 sm:mt-2 opacity-80">{money}</h2>
      </div>

      {/* Button */}
      <div className="flex justify-center mt-auto">
        <button
          className="text-cyan-400 border border-cyan-500 rounded-xl px-3 sm:px-4 py-1.5 sm:py-2
                           bg-cyan-950/60 font-semibold text-xs sm:text-sm
                           hover:bg-cyan-600 hover:text-white transition duration-300
                           shadow-[0_0_10px_rgba(0,255,255,0.2)] active:scale-95"
        >
          Withdraw
        </button>
      </div>
    </div>
  );
};

export default Exchange;
