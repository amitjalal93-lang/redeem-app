import React, { useState } from "react";
import { useTheme } from "../providers/ThemeProvider";
const Playstorecode = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(data.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 4000); // 4 sec later reset
  };
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-5 py-4 mb-4 mx-6 bg-linear-to-br from-cyan-500 to-blue-500 rounded-2xl   text-white shadow-lg hover:shadow-2xl transition-all duration-300${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      <div className="bg-white/10 rounded-2xl px-3 py-3 backdrop-blur-md">
        {/* Header */}
        <div className="flex justify-between items-center my-2">
          <div className="flex gap-2 items-center">
            <img
              src={data.avatar}
              alt="avatar"
              width={35}
              className="rounded-full border border-white shadow"
            />
            <h1 className="font-bold text-lg">{data.user}</h1>
          </div>
          <div className="text-right">
            <h1 className="text-sm opacity-80">Date</h1>
            <h1 className="text-sm font-semibold">{data.date}</h1>
          </div>
        </div>

        {/* Store Info */}
        <div className="flex gap-2 items-center justify-center text-white font-extrabold text-xl mt-3">
          <img src={data.logo} alt="" width={35} />
          <h1>{data.store}</h1>
        </div>

        {/* Gift Card Info */}
        <h1 className="text-center font-bold mt-2 text-white/90">
          {data.cardTitle}
        </h1>
        <h1 className="text-2xl font-bold text-center mt-1">₹{data.amount}</h1>
      </div>

      {/* Redeem Code Section */}
      <div className="mt-3 bg-white/20 rounded-xl px-3 py-2 flex justify-between items-center">
        <div>
          <h1 className="text-sm text-white/80">Your redeem code</h1>
          <h1 className="font-semibold text-black bg-white rounded-lg px-2 py-1 mt-1">
            {data.code}
          </h1>
        </div>

        <button
          className={`rounded-xl px-3 py-1 text-sm font-bold transition-all duration-300 ${
            copied
              ? "bg-green-500 text-white"
              : "bg-white text-cyan-600 hover:bg-cyan-100"
          }`}
          onClick={handleCopy}
        >
          {copied ? "Copied ✅" : "Copy"}
        </button>
      </div>
    </div>
  );
};

export default Playstorecode;
