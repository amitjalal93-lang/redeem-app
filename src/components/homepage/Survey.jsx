import React, { useState } from "react";
import Backbutton from "../../fetures/Backbutton";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../providers/ThemeProvider";
const SurveyForm = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (question, value) => {
    setAnswers({ ...answers, [question]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const unanswered = questions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0) {
      setError("⚠️ Please complete the entire survey before submitting!");
      return;
    }

    setError("");
    setSubmitted(true);
  };
  const Navigate = useNavigate();

  const handleFillAgain = () => {
    Navigate("/home");
  };

  const questions = [
    {
      id: 1,
      question: "How often do you use our app?",
      options: ["Daily", "Weekly", "Monthly", "Rarely"],
    },
    {
      id: 2,
      question: "Which feature do you like the most?",
      options: ["Redeem Codes", "Daily Streak", "Referral", "Games"],
    },
    {
      id: 3,
      question: "How easy is it to use the app?",
      options: ["Very Easy", "Easy", "Average", "Difficult"],
    },
    {
      id: 4,
      question: "Have you ever redeemed a reward successfully?",
      options: ["Yes", "No"],
    },
    {
      id: 5,
      question: "How satisfied are you with the redeem process?",
      options: ["Very Satisfied", "Satisfied", "Neutral", "Unsatisfied"],
    },
    {
      id: 6,
      question: "Would you like to get more types of gift cards?",
      options: ["Yes", "Maybe", "No"],
    },
    {
      id: 7,
      question: "Do you face any issue while copying redeem code?",
      options: ["Yes", "Sometimes", "No"],
    },
    {
      id: 8,
      question: "How likely are you to recommend this app to friends?",
      options: ["Definitely", "Maybe", "Not Sure", "No"],
    },
    {
      id: 9,
      question: "What motivates you the most to use our app?",
      options: [
        "Free Rewards",
        "Daily Coins",
        "Fun Challenges",
        "Easy Earning",
      ],
    },
    {
      id: 10,
      question: "Any suggestion to improve our app?",
      type: "text",
      placeholder: "Write your feedback here...",
    },
  ];
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-5 pt-2 pb-25 ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      <div className="bg-white shadow-lg rounded-2xl  p-5">
        {!submitted ? (
          <>
            <div className="flex justify-between items-center my-2">
              <Backbutton />
              <h1 className="text-2xl font-bold text-center text-indigo-600 mb-5">
                📋 Survey
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {questions.map((q) => (
                <div key={q.id} className="bg-gray-50 p-3 rounded-xl">
                  <label className="block font-semibold text-gray-700 mb-2">
                    {q.id}. {q.question}
                  </label>

                  {q.type === "text" ? (
                    <textarea
                      rows="3"
                      placeholder={q.placeholder}
                      value={answers[q.id] || ""}
                      onChange={(e) => handleChange(q.id, e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {q.options.map((option) => (
                        <label
                          key={option}
                          className={`cursor-pointer border rounded-lg py-2 px-3 text-sm text-center ${
                            answers[q.id] === option
                              ? "bg-indigo-600 text-white border-indigo-600"
                              : "border-gray-300 hover:bg-indigo-100"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q${q.id}`}
                            value={option}
                            className="hidden"
                            onChange={() => handleChange(q.id, option)}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                Submit Survey ✅
              </button>

              {/* ⚠️ Error message ab submit ke niche hai */}
              {error && (
                <div className="bg-red-100 text-red-700 px-3 py-2 rounded-md mt-3 text-sm text-center font-medium">
                  {error}
                </div>
              )}
            </form>
          </>
        ) : (
          <div className="text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4436/4436481.png"
              alt="Thank You"
              className="w-24 mx-auto mb-3"
            />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              🎉 Thank You!
            </h2>
            <p className="text-gray-700 text-sm">
              Your answers help us make your experience better! 💎
            </p>

            <button
              onClick={handleFillAgain}
              className="mt-5 bg-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyForm;
