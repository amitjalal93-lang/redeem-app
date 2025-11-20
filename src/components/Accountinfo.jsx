import React from "react";
import { User, Coins, Calendar, Gift, Edit3, Clock } from "lucide-react";

export default function AccountInfoPage({ onBack }) {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800 text-gray-800 dark:text-white p-5 transition-all">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <button onClick={onBack} className="text-blue-600 font-medium">
          ← Back
        </button>
        <h1 className="text-xl font-bold">Account Info</h1>
        <div className="w-8"></div>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-5 flex flex-col items-center text-center">
        <img
          src="https://i.pravatar.cc/100"
          alt="User"
          className="w-20 h-20 rounded-full border-4 border-blue-500"
        />
        <h2 className="text-lg font-semibold mt-3">Amit Kumar</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          amit@email.com
        </p>
        <p className="text-xs mt-1 text-gray-400 dark:text-gray-500">
          Joined: 02 May 2024
        </p>

        <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-lg text-sm flex items-center gap-2">
          <Edit3 size={16} /> Edit Profile
        </button>
      </div>

      {/* Wallet Section */}
      <div className="mt-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-md">
        <h3 className="font-semibold mb-3 text-lg">Wallet Overview 💰</h3>
        <div className="flex justify-between text-sm">
          <div className="flex flex-col items-center">
            <Coins className="text-yellow-500" />
            <p className="font-medium">2,450</p>
            <span className="text-gray-400">Coins</span>
          </div>
          <div className="flex flex-col items-center">
            <Gift className="text-green-500" />
            <p className="font-medium">12</p>
            <span className="text-gray-400">Rewards</span>
          </div>
          <div className="flex flex-col items-center">
            <Calendar className="text-pink-500" />
            <p className="font-medium">Next: 4 AM</p>
            <span className="text-gray-400">Claim Time</span>
          </div>
        </div>
      </div>

      {/* Activity Section */}
      <div className="mt-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-md">
        <h3 className="font-semibold mb-3 text-lg">Activity Overview 📊</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-100 dark:bg-slate-700 p-3 rounded-xl text-center">
            <p className="font-bold text-blue-600 dark:text-blue-300">18</p>
            <p>Tasks Completed</p>
          </div>
          <div className="bg-green-100 dark:bg-slate-700 p-3 rounded-xl text-center">
            <p className="font-bold text-green-600 dark:text-green-300">5</p>
            <p>Referrals</p>
          </div>
        </div>
      </div>

      {/* Footer / Last Activity */}
      <div className="mt-6 flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <span>Last login: 11 Nov, 2025 - 2:35 PM</span>
        </div>
        <span className="text-green-500 font-medium">Active 🟢</span>
      </div>
    </div>
  );
}
