import { ChevronLeft, Clipboard, NotepadText } from "lucide-react";
import Moreoptionshare from "../components/referralpage/Moreoptionshare";
import React, { useState } from "react";
import { useTheme } from "../providers/ThemeProvider";
const Referalpage = () => {
  const [copied, setCopied] = useState(false);
  const referralCode = "YAF879";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-5 pt-2 pb-20 min-h-screen ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      <div className="border-dashed border-b-3  border-gray-300 pb-10">
        <div className="text-center text-blue-700 text-4xl font-extrabold my-4 ">
          <h1>Earn Free Coins</h1>
        </div>
        <div className="flex items-center justify-center my-8">
          <img src="referal.png" alt="" width={300} />
        </div>

        <h1 className="text-3xl text-purple-400 font-bold text-center">
          Get 200 Coins
        </h1>
        <h1 className="text-center font-bold my-4">
          For Every New User Your Refer
        </h1>
        <h1 className="text-gray-300 font-bold text-center mb-3.5">
          Your Referral Link And Earn 200 Coins
        </h1>
        {/* Referal Code */}

        <div className="flex items-center space-x-5 bg-white shadow-md rounded-full px-5 py-3 w-fit mx-auto my-4 justify-center">
          <Clipboard
            onClick={handleCopy}
            className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600 transition"
          />
          <p className="text-gray-400 tracking-widest text-sm select-all">
            {referralCode}
          </p>
          {copied && (
            <span className="text-green-500 text-sm font-medium ml-2">
              Copied!
            </span>
          )}
        </div>
        <h1 className="text-center text-2xl">OR</h1>
        <div className="flex items-center justify-center space-x-5 my-4">
          {/* watsapp */}

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="watsapp.png" alt="" width={35} />
          </a>

          {/*facebook  */}
          <a
            href="https://www.facebook.com/yourpage"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="facebook.webp" alt="" width={35} />
          </a>
          {/*  more button */}
          <Moreoptionshare />
        </div>
      </div>
      {/* share button */}
      <h1 className="text-center font-bold my-4 text-purple-900 text-3xl">
        Get 200 Coins
      </h1>
      <h1 className="text-center font-bold my-4">
        For any account you connect
      </h1>
      {/* how to use refer code */}
      <div>
        <div className="flex items-center gap-3.5 my-5 font-extrabold text-xl text-indigo-500 ">
          <NotepadText />
          <h1>How To Use Referal Code ?</h1>
        </div>
        <div className="flex items-center gap-3.5 my-9">
          <h1 className="font-bold bg-cyan-500 rounded-full py-2 px-4">1</h1>
          <div>
            <h1 className="font-bold ">Share Your Referal Code</h1>
            <h1>
              Share your unique referal code or link with your friends and
              family.
            </h1>
          </div>
        </div>
        {/* 2  */}
        <div className="flex items-center gap-3.5 my-9">
          <h1 className="font-bold bg-cyan-500 rounded-full py-2 px-4">2</h1>
          <div>
            <h1 className="font-bold ">You get 200 and they get 100 </h1>
            <h1>
              For every friend who joins Zippy Gains using your referal code,
              you get 200 coins and they get 100 coins.
            </h1>
          </div>
        </div>
        {/* 3 */}
        <div className="flex items-center gap-3.5 my-9">
          <h1 className="font-bold bg-cyan-500 rounded-full py-2 px-4">3</h1>
          <div>
            <h1 className="font-bold ">
              Unlimited referrals,unlimited rewards
            </h1>
            <h1>
              Keep referring and earing rewards as your friends continue to
              enjoy Zippy Gains fun and enganging games.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referalpage;
