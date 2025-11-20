import React, { useState, useEffect } from "react";
import Backbutton from "../../fetures/Backbutton";
export default function LuckyWheel() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [cooldown, setCooldown] = useState(0);
  const [storageSupported, setStorageSupported] = useState(false);

  const prizes = [10, 20, 30, 50, 100, "🎁"];
  const SPIN_COOLDOWN_HOURS = 22;

  // Check if storage is available and load cooldown
  useEffect(() => {
    try {
      // Test if storage works
      const testKey = "test_storage";
      window.localStorage.setItem(testKey, "test");
      window.localStorage.removeItem(testKey);
      setStorageSupported(true);

      // Load saved cooldown
      const savedEndTime = window.localStorage.getItem("spinWheelEndTime");
      if (savedEndTime) {
        const endTime = parseInt(savedEndTime, 10);
        const now = Math.floor(Date.now() / 1000);
        const remaining = endTime - now;

        if (remaining > 0) {
          setCooldown(remaining);
        } else {
          window.localStorage.removeItem("spinWheelEndTime");
        }
      }
    } catch (error) {
      console.error("localStorage not available:", error);
      setStorageSupported(false);
    }
  }, []);

  // Countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;

    const interval = setInterval(() => {
      setCooldown((prev) => {
        const newValue = prev - 1;

        if (newValue <= 0) {
          try {
            window.localStorage.removeItem("spinWheelEndTime");
          } catch (error) {
            console.error("Error removing from storage:", error);
          }
          return 0;
        }

        return newValue;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldown]);

  const handleSpin = () => {
    if (spinning || cooldown > 0) return;

    setSpinning(true);
    setResult(null);

    const randomIndex = Math.floor(Math.random() * prizes.length);
    const segmentAngle = 360 / prizes.length;

    // Fixed: Arrow will point to correct prize
    const targetAngle = randomIndex * segmentAngle + segmentAngle / 2;
    const spinRotations = 360 * 8;
    const finalRotation = spinRotations + (360 - targetAngle);

    setRotation(finalRotation);

    setTimeout(() => {
      const prize = prizes[randomIndex];
      setResult(prize);
      setSpinning(false);

      // Save cooldown
      const cooldownSeconds = SPIN_COOLDOWN_HOURS * 3600;
      setCooldown(cooldownSeconds);

      try {
        const endTime = Math.floor(Date.now() / 1000) + cooldownSeconds;
        window.localStorage.setItem("spinWheelEndTime", endTime.toString());
      } catch (error) {
        console.error("Error saving to storage:", error);
      }

      // Auto hide result after 2 seconds
      setTimeout(() => {
        setResult(null);
      }, 2000);
    }, 5000);
  };

  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const segmentColors = [
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#ef4444",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen pb-26 bg-linear-to-br from-purple-900 via-indigo-900 to-blue-900 text-white relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      <div className="mr-auto p-2">
        <Backbutton className="bg-black" />
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-5xl font-extrabold mb-3 text-center bg-linear-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
          Lucky Wheel
        </h1>
        <p className="text-lg text-purple-200 mb-15">
          Spin to win amazing prizes!
        </p>

        {/* Storage Warning */}
        {!storageSupported && (
          <div className="mb-4 px-4 py-2 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg text-yellow-200 text-sm">
            ⚠️ localStorage not available. Timer won't persist after page
            refresh.
            <br />
            Copy this code to your own React app for full functionality!
          </div>
        )}

        {/* Wheel Container */}
        <div className="relative mb-8">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-20 blur-2xl animate-pulse" />

          {/* Fixed Arrow Pointer at top */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 z-30">
            <div className="relative">
              <div
                className="w-0 h-0 border-l-25 border-r-25 border-t-45 border-l-transparent border-r-transparent border-t-red-600 drop-shadow-2xl"
                style={{
                  filter:
                    "drop-shadow(0 0 15px rgba(220, 38, 38, 1)) drop-shadow(0 0 25px rgba(220, 38, 38, 0.5))",
                }}
              />
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-3 h-6 bg-red-400 opacity-60 rounded-full blur-sm" />
            </div>
          </div>

          {/* Wheel */}
          <div
            className="relative w-80 h-80 rounded-full shadow-2xl"
            style={{
              boxShadow:
                "0 0 50px rgba(251, 191, 36, 0.5), inset 0 0 30px rgba(0, 0, 0, 0.3)",
            }}
          >
            {/* Rotating segments */}
            <div
              className="absolute inset-0 rounded-full transition-transform ease-out"
              style={{
                transform: `rotate(${rotation}deg)`,
                transitionDuration: spinning ? "5s" : "0s",
              }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {prizes.map((prize, i) => {
                  const segmentAngle = 360 / prizes.length;
                  const startAngle = (i * segmentAngle - 90) * (Math.PI / 180);
                  const endAngle =
                    ((i + 1) * segmentAngle - 90) * (Math.PI / 180);

                  const x1 = 50 + 50 * Math.cos(startAngle);
                  const y1 = 50 + 50 * Math.sin(startAngle);
                  const x2 = 50 + 50 * Math.cos(endAngle);
                  const y2 = 50 + 50 * Math.sin(endAngle);

                  const textAngle = i * segmentAngle + segmentAngle / 2;
                  const textRadius = 35;
                  const textX =
                    50 +
                    textRadius * Math.cos((textAngle - 90) * (Math.PI / 180));
                  const textY =
                    50 +
                    textRadius * Math.sin((textAngle - 90) * (Math.PI / 180));

                  return (
                    <g key={i}>
                      <path
                        d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                        fill={segmentColors[i]}
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="0.5"
                      />
                      <text
                        x={textX}
                        y={textY}
                        fill="white"
                        fontSize="8"
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                        style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
                      >
                        {prize}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Center button */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-linear-to-br from-yellow-300 to-yellow-500 shadow-xl flex items-center justify-center border-4 border-white z-20">
              <span className="text-3xl font-bold text-gray-800">SPIN</span>
            </div>

            {/* Outer border */}
            <div
              className="absolute inset-0 rounded-full border-8 border-yellow-400 pointer-events-none"
              style={{
                boxShadow: "inset 0 0 20px rgba(251, 191, 36, 0.5)",
              }}
            />
          </div>
        </div>

        {/* Spin Button */}
        <button
          onClick={handleSpin}
          disabled={spinning || cooldown > 0}
          className={`px-10 py-4 rounded-full font-bold text-xl transition-all transform hover:scale-105 shadow-2xl ${
            spinning || cooldown > 0
              ? "bg-gray-500 cursor-not-allowed opacity-50"
              : "bg-linear-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 animate-pulse"
          }`}
        >
          {spinning
            ? "🎡 Spinning..."
            : cooldown > 0
            ? `⏰ ${formatTime(cooldown)}`
            : "🎯 SPIN NOW!"}
        </button>

        {cooldown > 0 && !spinning && (
          <p className="mt-3 text-sm text-purple-300">Next spin available in</p>
        )}
      </div>

      {/* Result Modal */}
      {result && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-linear-to-br from-yellow-400 via-orange-400 to-pink-500 p-8 rounded-3xl shadow-2xl max-w-md text-center transform animate-bounce">
            <div className="text-6xl mb-4">{result === "🎁" ? "🎉" : "🎊"}</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              {result === "🎁" ? "JACKPOT!" : "YOU WON!"}
            </h2>
            <p className="text-xl font-semibold text-gray-800 mb-6">
              {result === "🎁" ? (
                <>
                  You found a Gift Box!
                  <br />
                  +150 Coins! 💰
                </>
              ) : (
                <>You won {result} coins! 💰</>
              )}
            </p>
            <button
              onClick={() => setResult(null)}
              className="bg-gray-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
