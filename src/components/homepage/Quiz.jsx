import React, { useState } from "react";
import Backbutton from "../../fetures/Backbutton";
import { useTheme } from "../../providers/ThemeProvider";
const quizData = [
  {
    question: "Google Play Redeem Code kis ke liye use hota hai?",
    options: [
      "Games aur apps purchase karne ke liye",
      "Mobile recharge ke liye",
      "Electric bill bharne ke liye",
      "Bank transfer ke liye",
    ],
    answer: "Games aur apps purchase karne ke liye",
  },
  {
    question: "Google Play Gift Card ka minimum value kitna hota hai?",
    options: ["₹50", "₹100", "₹10", "₹500"],
    answer: "₹100",
  },
  {
    question: "Redeem code use karne ke baad coins kaha jate hain?",
    options: [
      "User ke wallet me add ho jate hain",
      "Delete ho jate hain",
      "Server me store hote hain",
      "Email pe bheje jate hain",
    ],
    answer: "User ke wallet me add ho jate hain",
  },
  {
    question: "Referral code se kya hota hai?",
    options: [
      "Dono users ko bonus coins milte hain",
      "Account block ho jata hai",
      "Coins chhin jate hain",
      "App restart hoti hai",
    ],
    answer: "Dono users ko bonus coins milte hain",
  },
];

const RedeemQuizWithReward = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // coin reward system
  const getReward = () => {
    if (score === quizData.length) return 100;
    if (score === 3) return 50;
    if (score === 2) return 20;
    return 0;
  };

  const handleNext = () => {
    if (selected === quizData[currentQ].answer) {
      setScore(score + 1);
    }

    if (currentQ === quizData.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQ(currentQ + 1);
      setSelected("");
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelected("");
    setScore(0);
    setShowResult(false);
  };

  // for visual effects based on score
  const getEffectClass = () => {
    if (score === 4)
      return "bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 animate-pulse";
    if (score === 3) return "bg-gradient-to-r from-green-400 to-blue-500";
    if (score === 2) return "bg-gradient-to-r from-gray-300 to-gray-100";
    return "bg-gray-100";
  };
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-5   bg-linear-to-b from-cyan-500 to-blue-600 pt-2 pb-25   ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      <div className="flex justify-between items-center my-4">
        <Backbutton />
        <h1 className="text-xl font-bold text-center text-indigo-600 mb-3">
          🎯 Redeem Quiz
        </h1>
      </div>
      <div className="bg-white  rounded-2xl shadow-xl p-6">
        {!showResult ? (
          <>
            <p className="text-sm text-gray-500 text-center mb-4">
              Question {currentQ + 1} of {quizData.length}
            </p>

            <h2 className="font-semibold text-lg text-gray-800 mb-4">
              {quizData[currentQ].question}
            </h2>

            <div className="space-y-3">
              {quizData[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(opt)}
                  className={`w-full p-3 rounded-xl border text-left font-medium transition ${
                    selected === opt
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={!selected}
              className={`mt-6 w-full py-3 rounded-xl font-semibold transition ${
                selected
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {currentQ === quizData.length - 1 ? "Finish Quiz" : "Next ➜"}
            </button>
          </>
        ) : (
          <div className={`text-center rounded-2xl p-6 ${getEffectClass()}`}>
            <img
              src={
                score === 4
                  ? "https://cdn-icons-png.flaticon.com/512/616/616490.png"
                  : score === 3
                  ? "https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
                  : "https://cdn-icons-png.flaticon.com/512/1828/1828961.png"
              }
              alt="trophy"
              className="w-20 mx-auto mb-3"
            />

            {getReward() > 0 ? (
              <>
                <h2 className="text-2xl font-bold text-indigo-700 mb-2">
                  🎉 Congratulations 🎉
                </h2>
                <p className="text-gray-800 font-semibold mb-2">
                  You answered {score} / {quizData.length} correctly!
                </p>
                <p className="text-lg text-green-600 font-bold mb-4">
                  You won {getReward()} coins 🪙
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-red-600 mb-2">
                  😕 Try Again
                </h2>
                <p className="text-gray-700">You scored {score} out of 4.</p>
                <p className="text-gray-500 mt-1">No reward this time.</p>
              </>
            )}

            <button
              onClick={handleRestart}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Play Again 🔁
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RedeemQuizWithReward;
