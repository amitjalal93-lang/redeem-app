import React from "react";

export default function Loader() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-lg font-medium tracking-wide animate-pulse">
          Processing...
        </p>
      </div>
    </div>
  );
}
