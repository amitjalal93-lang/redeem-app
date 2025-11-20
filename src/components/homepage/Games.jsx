import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../providers/ThemeProvider";
import Backbutton from "../../fetures/Backbutton";

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState(null);
  const [timer, setTimer] = useState(0);
  const [claimed, setClaimed] = useState(() => {
    return JSON.parse(localStorage.getItem("claimedGames")) || {};
  });
  const [message, setMessage] = useState("");
  const popupRef = useRef(null);
  const intervalRef = useRef(null);

  // 🎮 Game list
  const games = [
    {
      name: "Subway Surfers",
      time: 3,
      reward: 20,
      image: "https://cdn-icons-png.flaticon.com/512/7078/7078314.png",
      url: "https://www.crazygames.com/game/subway-surfers",
    },
    {
      name: "Temple Run",
      time: 5,
      reward: 40,
      image: "https://cdn-icons-png.flaticon.com/512/9891/9891165.png",
      url: "https://www.crazygames.com/game/temple-run-2",
    },
    {
      name: "2048 Game",
      time: 2,
      reward: 15,
      image: "https://cdn-icons-png.flaticon.com/512/7689/7689498.png",
      url: "https://www.crazygames.com/game/2048",
    },
    {
      name: "Slope Run",
      time: 4,
      reward: 30,
      image: "https://cdn-icons-png.flaticon.com/512/888/888879.png",
      url: "https://www.crazygames.com/game/slope",
    },
    {
      name: "Moto X3M",
      time: 5,
      reward: 50,
      image: "https://cdn-icons-png.flaticon.com/512/5271/5271838.png",
      url: "https://www.crazygames.com/game/moto-x3m",
    },
    {
      name: "Stickman Hook",
      time: 3,
      reward: 20,
      image: "https://cdn-icons-png.flaticon.com/512/7273/7273736.png",
      url: "https://www.crazygames.com/game/stickman-hook",
    },
    {
      name: "Tic Tac Toe",
      time: 2,
      reward: 10,
      image: "https://cdn-icons-png.flaticon.com/512/4090/4090701.png",
      url: "https://www.crazygames.com/game/tic-tac-toe",
    },
    {
      name: "Helix Jump",
      time: 3,
      reward: 25,
      image: "https://cdn-icons-png.flaticon.com/512/3144/3144456.png",
      url: "https://www.crazygames.com/game/helix-jump",
    },
  ];

  // 🕓 Auto reset daily at 4 AM
  useEffect(() => {
    const resetDaily = () => {
      const now = new Date();
      const next4AM = new Date();
      next4AM.setHours(4, 0, 0, 0);
      if (now > next4AM) next4AM.setDate(next4AM.getDate() + 1);
      const timeUntil4AM = next4AM - now;

      const timeout = setTimeout(() => {
        localStorage.removeItem("claimedGames");
        setClaimed({});
        window.location.reload();
      }, timeUntil4AM);

      return () => clearTimeout(timeout);
    };
    resetDaily();
  }, []);

  // ▶️ Play game (open in new tab)
  const handlePlay = (game) => {
    if (claimed[game.name]) return;

    // ✅ Open in new tab (not a popup)
    const popup = window.open(game.url, "_blank");

    if (!popup || popup.closed) {
      alert("⚠️ Please allow popups for this site in Chrome settings.");
      return;
    }

    popup.focus();
    popupRef.current = popup;

    // start timer
    setActiveGame(game.name);
    setTimer(game.time * 60);
    setMessage("");

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      if (!popup || popup.closed) return;
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // detect tab closed
    const popupChecker = setInterval(() => {
      if (popup.closed) {
        clearInterval(popupChecker);
        clearInterval(intervalRef.current);

        setTimeout(() => {
          setActiveGame(null);
          setTimer(0);
          setMessage("⏳ Game closed! You can play again now.");
        }, 4000);
      }
    }, 1000);
  };

  // 🎁 Claim reward
  const handleClaim = (gameName) => {
    const updated = { ...claimed, [gameName]: true };
    setClaimed(updated);
    localStorage.setItem("claimedGames", JSON.stringify(updated));
    setActiveGame(null);
    alert("🎉 You’ve claimed your reward!");
  };

  // ⏱ Format seconds → min:sec
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-2 pt-2 pb-25 ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      {/* Header */}
      <div className="text-center mb-10">
        <div className="py-3">
          <Backbutton />
        </div>
        <h1 className="text-5xl font-extrabold bg-linear-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent animate-pulse">
          🎮 Game Arena
        </h1>
        <p className="text-purple-500 mt-2">Play games & earn coins 💰</p>
        <p className="text-sm text-red-400 mt-1">
          🔄 Rewards reset automatically every day at <b>4:00 AM</b>
        </p>
        {message && (
          <p className="mt-3 text-orange-400 font-semibold">{message}</p>
        )}
      </div>

      {/* Game Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-16">
        {games.map((game, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-linear-to-br from-purple-800 to-indigo-900 rounded-2xl p-6 text-center border border-purple-500/40 shadow-2xl hover:border-yellow-400/60 transition-all duration-300"
          >
            <img
              src={game.image}
              alt={game.name}
              className="w-20 h-20 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
            />
            <h2 className="text-2xl font-bold text-yellow-300 mb-2">
              {game.name}
            </h2>
            <p className="text-purple-200 mb-3">
              ⏱️ {game.time} min | 💰 {game.reward} Coins
            </p>

            {activeGame === game.name && timer > 0 ? (
              <div className="text-yellow-400 font-semibold">
                ⏳ Playing... {formatTime(timer)}
              </div>
            ) : timer === 0 &&
              activeGame === game.name &&
              !claimed[game.name] ? (
              <button
                onClick={() => handleClaim(game.name)}
                className="px-6 py-2 bg-green-400 text-gray-900 font-semibold rounded-full shadow-lg hover:bg-green-300 transition-all duration-300"
              >
                🎁 Claim {game.reward} Coins
              </button>
            ) : claimed[game.name] ? (
              <div className="text-green-400 font-bold">✅ Reward Claimed!</div>
            ) : (
              <button
                onClick={() => handlePlay(game)}
                disabled={claimed[game.name]}
                className={`px-6 py-2 rounded-full shadow-lg font-semibold transition-all duration-300 ${
                  claimed[game.name]
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-linear-to-r from-yellow-400 to-orange-500 text-gray-900 hover:from-yellow-300 hover:to-orange-400"
                }`}
              >
                ▶️ Play Now
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-purple-300 text-sm">
        © 2025 Zippy Gains | Play and Earn ⚡
      </footer>
    </div>
  );
}
