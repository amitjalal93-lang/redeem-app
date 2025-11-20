import React, { useEffect, useState } from "react";
import { Gift, X, Clock, Share2, Copy } from "lucide-react";
import Backbutton from "../../fetures/Backbutton";
import { useTheme } from "../../providers/ThemeProvider";
const DailyStreak = () => {
  const [completedDays, setCompletedDays] = useState([]);
  const [lastClaimTime, setLastClaimTime] = useState(null);
  const [showReward, setShowReward] = useState(false);
  const [rewardClaimed, setRewardClaimed] = useState(false);
  const [countdown, setCountdown] = useState("");
  const [copied, setCopied] = useState(false);
  const rewardCode = "GIFT2025FREE";

  const days = [1, 2, 3, 4, 5, 6, 7];

  // ✅ Load from localStorage
  useEffect(() => {
    const savedDays = JSON.parse(localStorage.getItem("streakDays")) || [];
    const savedTime = localStorage.getItem("lastClaimTime");
    const savedReward = localStorage.getItem("rewardClaimed") === "true";
    setCompletedDays(savedDays);
    if (savedTime) setLastClaimTime(new Date(savedTime));
    setRewardClaimed(savedReward);
  }, []);

  // ✅ Save data
  useEffect(() => {
    localStorage.setItem("streakDays", JSON.stringify(completedDays));
    if (lastClaimTime)
      localStorage.setItem("lastClaimTime", lastClaimTime.toISOString());
    localStorage.setItem("rewardClaimed", rewardClaimed);
  }, [completedDays, lastClaimTime, rewardClaimed]);

  // ✅ Check 24-hour gap
  const canClaimToday = () => {
    if (!lastClaimTime) return true;
    const now = new Date();
    const diffHours = (now - new Date(lastClaimTime)) / (1000 * 60 * 60);
    return diffHours >= 24;
  };

  // ✅ Countdown
  useEffect(() => {
    if (!lastClaimTime) {
      setCountdown("");
      return;
    }
    const interval = setInterval(() => {
      const now = new Date();
      const diffMs = 24 * 60 * 60 * 1000 - (now - new Date(lastClaimTime));

      if (diffMs <= 0) {
        setCountdown("");
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setCountdown(
        `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [lastClaimTime]);

  // ✅ Claim Day
  const handleDayClick = (day) => {
    const nextAllowed = completedDays.length + 1;
    if (day !== nextAllowed) return;
    if (!canClaimToday())
      return alert("⏳ Please wait 24 hours before claiming next day!");

    const updated = [...completedDays, day];
    setCompletedDays(updated);
    setLastClaimTime(new Date());

    if (day === 7) {
      setShowReward(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  // ✅ Close reward
  const handleCloseReward = () => setShowReward(false);

  // ✅ Claim reward
  const handleClaimReward = () => {
    setRewardClaimed(true);
    setShowReward(false);
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
    setCompletedDays([]);
    localStorage.removeItem("streakDays");
    localStorage.removeItem("lastClaimTime");
  };

  // ✅ Copy code
  const handleCopy = () => {
    navigator.clipboard.writeText(rewardCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ✅ Share function
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "I completed my 7-day streak!",
        text: "🔥 I just completed my 7-day streak and earned a reward!",
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported on this device");
    }
  };

  const streakPercent = (completedDays.length / 7) * 100;
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-5 pt-2  relative  w-fit   pb-25 ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      <div className="flex justify-between items-center my-5 ">
        <Backbutton />
        <h1 className="text-3xl font-extrabold text-orange-700  ">
          🔥Daily Streak
        </h1>
      </div>

      <p className="text-gray-700 mb-5 text-center text-sm max-w-xs py-4">
        Complete 7 days to unlock your surprise reward 🎁
      </p>

      {/* Countdown */}
      {countdown && (
        <div className="flex items-center gap-2 my-3 bg-white shadow-md px-4 py-2 rounded-full mb-5">
          <Clock className="text-orange-600 w-5 h-5" />
          <p className="text-orange-700 font-semibold text-sm">
            Next claim in:
            <span className="text-red-600 font-bold">{countdown}</span>
          </p>
        </div>
      )}

      {/* Streak Buttons */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-5 mb-8">
        {days.map((day) => {
          const isCompleted = completedDays.includes(day);
          const nextAllowed = completedDays.length + 1;
          const isGift = day === 7;
          const isLocked = day > nextAllowed;
          const isNext = day === nextAllowed;

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              disabled={isLocked || isCompleted || (!canClaimToday() && isNext)}
              className={`relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full text-base font-bold shadow-md transition-all duration-300 ${
                isGift
                  ? "bg-linear-to-br from-yellow-400 to-orange-500 text-white"
                  : isCompleted
                  ? "bg-linear-to-br from-green-400 to-emerald-500 text-white shadow-lg scale-105"
                  : isLocked
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : isNext && canClaimToday()
                  ? "bg-white border-2 border-orange-400 text-orange-600 hover:scale-105 hover:shadow-md"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {isGift ? <Gift size={22} /> : day}
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="relative w-10/12 sm:w-2/3 max-w-md h-3 bg-gray-300 rounded-full overflow-hidden mb-8">
        <div
          className="absolute left-0 top-0 h-full bg-linear-to-r from-orange-400 to-red-500 transition-all duration-500"
          style={{ width: `${streakPercent}%` }}
        ></div>
      </div>

      {/* Status */}
      <div className="text-center mb-10">
        {completedDays.length < 7 ? (
          <p className="text-orange-700 font-semibold text-sm sm:text-base">
            You’ve completed
            <span className="text-red-600">{completedDays.length}</span> / 7
            days 🔥
          </p>
        ) : (
          <p className="text-green-600 font-bold text-lg mb-3 animate-bounce">
            🎉 7 Days Completed!
          </p>
        )}
      </div>

      {/* Reward Popup */}
      {showReward && (
        <div className="fixed inset-0 flex items-end justify-center bg-black/40 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white w-full sm:w-[400px] rounded-t-3xl p-6 shadow-lg text-center relative animate-slideUp">
            <button
              onClick={handleCloseReward}
              className="absolute top-3 right-4 text-gray-500 hover:text-black"
            >
              <X size={22} />
            </button>

            <img
              src="https://cdn-icons-png.flaticon.com/512/3468/3468377.png"
              alt="Reward"
              className="w-24 mx-auto mb-4 animate-bounce"
            />
            <h1 className="text-2xl font-extrabold text-orange-700 mb-2">
              🎊 Congratulations!
            </h1>
            <p className="text-gray-600 text-sm mb-5">
              You’ve completed your 7-day streak! Claim your special reward 🎁
            </p>

            {!rewardClaimed ? (
              <button
                onClick={handleClaimReward}
                className="bg-orange-600 text-white px-5 py-2 rounded-full hover:bg-orange-700 transition"
              >
                Claim Reward
              </button>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <h2 className="text-lg font-semibold text-green-700">
                  ✅ Reward Claimed!
                </h2>
                <div className="bg-gray-100 p-3 rounded-xl border w-11/12 sm:w-3/4">
                  <h3 className="font-bold text-gray-800">Your Code:</h3>
                  <div className="flex justify-between items-center">
                    <p className="text-orange-700 text-lg font-semibold">
                      {rewardCode}
                    </p>
                    <button
                      onClick={handleCopy}
                      className="bg-orange-400 text-white rounded-full px-3 py-1 text-sm"
                    >
                      {copied ? "Copied!" : <Copy size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 text-sm text-blue-600 mt-2"
                >
                  <Share2 size={16} /> Share with Friends
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyStreak;
