import React from "react";
import {
  BadgeIndianRupee,
  Bolt,
  EqualApproximately,
  Forward,
  House,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../providers/ThemeProvider";
const Sidebar = () => {
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-5 py-4 fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 flex justify-around items-center z-50 
        ${
          darkMode
            ? "bg-gray-900 text-gray-500"
            : "bg-l-to-b from-cyan-50 to-cyan-200"
        }
      `}
    >
      <Link to="/home">
        <div className="flex flex-col items-center text-gray-500 hover:text-blue-600 transition">
          <House className="w-6 h-6" />
          <span className="text-xs mt-1">Earn</span>
        </div>
      </Link>
      <Link to="/exchange">
        <div className="flex flex-col items-center text-gray-500 hover:text-blue-600 transition">
          <BadgeIndianRupee className="w-6 h-6" />
          <span className="text-xs mt-1">Reward</span>
        </div>
      </Link>
      <Link to="/refer">
        <div className="flex flex-col items-center text-gray-500 hover:text-blue-600 transition">
          <Forward className="w-6 h-6" />
          <span className="text-xs mt-1">Refer</span>
        </div>
      </Link>
      <Link to="/setting">
        <div className="flex flex-col items-center text-gray-500 hover:text-blue-600 transition">
          <Bolt className="w-6 h-6" />
          <span className="text-xs mt-1">Setting</span>
        </div>
      </Link>
    </div>
  );
};

export default Sidebar;
