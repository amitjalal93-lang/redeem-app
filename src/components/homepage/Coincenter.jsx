import React from "react";
import { ArrowLeft, TrendingUp, TrendingDown, Coins } from "lucide-react";
import Backbutton from "../../fetures/Backbutton";
import { useTheme } from "../../providers/ThemeProvider";
const YourCoins = () => {
  // Static total summary
  const totalCoins = 2000;
  const totalEarned = 5000;
  const totalRedeemed = 3000;

  // All redeemed transactions (only negative values)
  const redeemedTransactions = [
    { id: 1, title: " Redeem Code", coins: -50, date: "2025-11-08" },
    { id: 2, title: "Redeem Code", coins: -25, date: "2025-11-07" },
    { id: 3, title: "Top-Up", coins: -80, date: "2025-11-06" },
    { id: 4, title: "Phonepay Cash", coins: -10, date: "2025-11-05" },
    { id: 5, title: "Phonepay Cash", coins: -50, date: "2025-11-04" },
    { id: 6, title: "Top-Up", coins: -80, date: "2025-11-03" },
    { id: 7, title: "Lucky Draw", coins: -30, date: "2025-11-02" },
    { id: 8, title: "Redeem Code", coins: -10, date: "2025-11-01" },
    { id: 9, title: "Phonepay Cash", coins: -50, date: "2024-10-31" },
    { id: 10, title: "Top-Up", coins: -240, date: "2024-10-30" },
  ];

  // Filter till total = 3000
  let total = 0;
  const shownTransactions = redeemedTransactions.filter((t) => {
    if (total < totalRedeemed) {
      total += Math.abs(t.coins);
      return true;
    }
    return false;
  });
  const { darkMode } = useTheme();
  return (
    <div
      className={` pb-25   ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/70 shadow sticky top-0 z-10">
        <Backbutton />
        <h1 className="text-lg font-bold text-red-600">Your Coins</h1>
      </div>

      {/* Total Coin Card */}
      <div className="mx-4 mt-6 bg-linear-to-r from-indigo-500 to-cyan-500 text-white rounded-3xl p-6 shadow-lg flex flex-col items-center  ">
        <div className="flex justify-center items-center gap-2 mb-1">
          <img src="pasia.png" alt="" width={40} />
          <h2 className="text-3xl font-extrabold">{totalCoins}</h2>
        </div>
        <p className="text-sm opacity-90">Current Available Coins</p>
      </div>

      {/* Earn / Redeem Stats */}
      <div className="mx-4 mt-5 grid grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl shadow-md p-4 flex items-center justify-between hover:scale-[1.02] transition">
          <div>
            <p className="text-gray-600 text-sm font-semibold">Total Earned</p>
            <h3 className="text-2xl font-bold text-green-500">
              +{totalEarned}
            </h3>
          </div>
          <TrendingUp size={35} className="text-green-400" />
        </div>

        <div className="bg-white rounded-3xl shadow-md p-4 flex items-center justify-between hover:scale-[1.02] transition">
          <div>
            <p className="text-gray-600 text-sm font-semibold">
              Total Redeemed
            </p>
            <h3 className="text-2xl font-bold text-red-500">
              -{totalRedeemed}
            </h3>
          </div>
          <TrendingDown size={35} className="text-red-400" />
        </div>
      </div>

      {/* Summary */}
      <div className="mx-4 mt-5 bg-linear-to-r from-emerald-400 to-green-500 text-white rounded-3xl p-5 shadow-md text-center">
        <h3 className="text-lg font-bold">Earning Summary</h3>
        <p className="text-sm mt-1 opacity-90">
          You have earned <b>{totalEarned}</b> coins in total and redeemed
          <b>{totalRedeemed}</b> coins.
        </p>
        <p className="text-lg mt-2 font-semibold flex items-center gap-2">
          Remaining Balance: {totalCoins}{" "}
          <img src="pasia.png" alt="" width={20} />
        </p>
      </div>

      {/* Recent Redeem History */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">
          Recent Redeem History
        </h2>
        <div className="space-y-3">
          {shownTransactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center bg-white rounded-2xl shadow px-4 py-3 hover:bg-gray-50 transition"
            >
              <div>
                <h3 className="font-semibold text-gray-800">{t.title}</h3>
                <p className="text-xs text-gray-500">{t.date}</p>
              </div>
              <span className="font-bold text-red-500">{t.coins}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YourCoins;
