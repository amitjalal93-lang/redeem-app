import React, { useState } from "react";
import { useTheme } from "../../providers/ThemeProvider";
import Backbutton from "../../fetures/Backbutton";
// Mobile-optimized Play & Win UI built with React + Tailwind CSS
export default function PlayAndWinUI() {
  const [stage, setStage] = useState("idle");
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(50);
  const [result, setResult] = useState(null);
  const [secret, setSecret] = useState(null);

  const handlePlay = () => {
    setStage("playing");
    setResult(null);
    const s = Math.floor(Math.random() * 3) + 1;
    setSecret(s);
  };

  const pick = (slot) => {
    if (stage !== "playing") return;
    const win = slot === secret;
    setResult(win ? "win" : "lose");
    setStage("result");

    if (win) {
      setScore((p) => p + 1);
      setCoins((c) => c + 20);
    } else {
      setCoins((c) => Math.max(0, c - 10));
    }
  };

  const reset = () => {
    setStage("idle");
    setResult(null);
    setSecret(null);
  };
  const { darkMode } = useTheme();
  return (
    <div
      className={`min-h-screen  flex flex-col items-center   p-4 sm:p-6  ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      {/* Header */}
      <div className="w-full max-w-sm bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-4 mt-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="py-3">
              <Backbutton />
            </div>
            <h1 className="text-xl font-bold">Play & Win 🎯</h1>
            <p className="text-xs text-slate-600">
              Pick the right box — win coins and climb the leaderboard!
            </p>
          </div>
          <div className="flex items-center gap-3 justify-center sm:justify-end w-full sm:w-auto">
            <div className="text-center bg-slate-100 rounded-xl px-3 py-2">
              <div className="text-[10px] text-slate-500">Score</div>
              <div className="font-semibold">{score}</div>
            </div>
            <div className="flex items-center bg-amber-100 px-3 py-2 rounded-xl">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2v20M2 12h20"
                  stroke="#b45309"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="font-semibold text-amber-700 ml-1">{coins}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Game section */}
      <div className="w-full max-w-sm bg-white/90 rounded-2xl shadow-md p-4 mt-4 border border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-slate-500">Choose a box</p>
          <div className="flex gap-2">
            <button
              onClick={reset}
              className="text-[10px] px-2 py-1 bg-slate-100 rounded-full hover:bg-slate-200"
            >
              Reset
            </button>
            <button
              onClick={handlePlay}
              className="text-[12px] px-3 py-1 bg-linear-to-r from-sky-500 to-indigo-600 text-white rounded-full hover:from-sky-600 hover:to-indigo-700"
            >
              Play
            </button>
          </div>
        </div>

        {/* Boxes */}
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((n) => {
            const revealed = stage === "result" && secret === n;
            return (
              <button
                key={n}
                onClick={() => pick(n)}
                disabled={stage !== "playing"}
                className={`relative h-20 sm:h-24 rounded-lg border flex items-center justify-center transition-all duration-200 text-xs font-medium
                  ${
                    stage === "playing"
                      ? "bg-white cursor-pointer hover:scale-[1.03]"
                      : "bg-slate-50"
                  }
                  ${revealed ? "ring-4 ring-amber-200" : ""}
                `}
              >
                Box {n}
                {stage === "result" && (
                  <div className="absolute top-1 right-1 text-[10px]">
                    {revealed ? (
                      <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 font-semibold">
                        Win
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                        Miss
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Result */}
        {stage === "result" && (
          <div className="mt-4 p-3 bg-linear-to-r from-slate-50 to-white border border-slate-100 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3">
            {result === "win" ? (
              <div className="flex items-center gap-2 text-center sm:text-left">
                <svg
                  className="w-6 h-6 text-amber-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2l2.9 6.3L21 9.3l-5 4.2L17.8 21 12 17.8 6.2 21 8 13.5 3 9.3l6.1-1L12 2z"
                    fill="#f59e0b"
                  />
                </svg>
                <div>
                  <div className="font-semibold">You Win!</div>
                  <div className="text-[11px] text-slate-600">
                    +20 coins added
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-center sm:text-left">
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                  😕
                </div>
                <div>
                  <div className="font-semibold">Try again!</div>
                  <div className="text-[11px] text-slate-600">-10 coins</div>
                </div>
              </div>
            )}

            <div className="flex gap-2 justify-center sm:justify-end w-full sm:w-auto">
              <button
                onClick={handlePlay}
                className="text-xs px-3 py-1 bg-emerald-500 text-white rounded-full hover:bg-emerald-600"
              >
                Play Again
              </button>
              <button
                onClick={reset}
                className="text-xs px-3 py-1 bg-slate-100 rounded-full hover:bg-slate-200"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <p className="text-[10px] text-slate-500 mt-4 text-center max-w-xs">
        Tip: Each play gives you a chance to win coins. Try your luck and
        collect rewards!
      </p>
    </div>
  );
}
