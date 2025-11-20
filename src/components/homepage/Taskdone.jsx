import React, { useState } from "react";
import Backbutton from "../../fetures/Backbutton";

// ✅ Task Done Component
function TaskDoneUI({ onBack, task }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-green-50 to-emerald-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-6 text-center">
        {/* Success Animation */}

        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-emerald-200 animate-ping"></div>
          <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-emerald-500 text-white text-4xl shadow-lg">
            ✓
          </div>
        </div>

        <h2 className="text-2xl font-bold text-emerald-600 mb-2">
          Task Completed!
        </h2>
        <p className="text-slate-600 text-sm mb-4">
          You’ve completed: <span className="font-semibold">{task.title}</span>
        </p>

        <div className="text-yellow-500 text-2xl font-bold mb-6">
          +{task.reward} Coins 💰
        </div>

        <button
          onClick={onBack}
          className="px-6 py-3 w-full bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition shadow"
        >
          Back to Tasks
        </button>
      </div>
    </div>
  );
}

// ✅ Main Play & Win App
export default function PlayAndWinApp() {
  const [completedTask, setCompletedTask] = useState(null);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "🎮 Play 1 Game",
      description:
        "Play any mini game for at least 2 minutes to unlock reward.",
      reward: 20,
      done: false,
      progress: false, // task not yet started
    },
    {
      id: 2,
      title: "📺 Watch a Short Ad",
      description: "Watch a 30-second ad to claim your reward instantly.",
      reward: 15,
      done: false,
      progress: false,
    },
    {
      id: 3,
      title: "🎁 Daily Check-in",
      description: "Log in today to maintain your daily streak bonus.",
      reward: 10,
      done: false,
      progress: true, // this one can be available immediately
    },
    {
      id: 4,
      title: "👫 Invite a Friend",
      description: "Invite one friend and earn a big reward when they join.",
      reward: 50,
      done: false,
      progress: false,
    },
  ]);

  const handleComplete = (taskId) => {
    const selected = tasks.find((t) => t.id === taskId);
    setCompletedTask(selected);
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: true } : t))
    );
  };

  // ✅ UI Conditional Rendering
  if (completedTask) {
    return (
      <TaskDoneUI task={completedTask} onBack={() => setCompletedTask(null)} />
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-linear-to-b from-blue-50 to-blue-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-6 text-center">
        <div className="flex justify-between items-center gap-4">
          <div className="py-5">
            <Backbutton />
          </div>
          <h1 className="text-3xl font-extrabold text-blue-600 mb-2">Tasks</h1>
        </div>
        <p className="text-slate-500 text-sm mb-6">
          Complete tasks, earn coins, and unlock daily rewards!
        </p>

        <div className="flex flex-col gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`rounded-xl p-4 border ${
                task.done
                  ? "bg-green-50 border-green-200"
                  : "bg-blue-50 border-blue-100"
              } text-left`}
            >
              <h3
                className={`text-lg font-semibold ${
                  task.done ? "text-green-700" : "text-blue-800"
                }`}
              >
                {task.title}
              </h3>
              <p className="text-slate-600 text-sm mt-1">{task.description}</p>

              <div className="flex justify-between items-center mt-3">
                <span
                  className={`text-sm font-medium ${
                    task.done ? "text-green-600" : "text-green-700"
                  }`}
                >
                  +{task.reward} Coins
                </span>

                {task.done ? (
                  <span className="text-green-600 font-semibold">
                    ✅ Claimed
                  </span>
                ) : (
                  <button
                    disabled={!task.progress} // disable until task action done
                    onClick={() => handleComplete(task.id)}
                    className={`px-4 py-1.5 rounded-full text-sm transition ${
                      task.progress
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {task.progress ? "Claim" : "Locked 🔒"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-xs text-slate-500">
          Finish all tasks to unlock a special bonus 🎁
        </div>
      </div>
    </div>
  );
}
