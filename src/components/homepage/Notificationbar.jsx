import React, { useState } from "react";
import {
  Bell,
  Gift,
  AlertCircle,
  CheckCircle,
  Flame,
  ArrowLeft,
  Trash2,
} from "lucide-react";
import Backbutton from "../../fetures/Backbutton";
import { useTheme } from "../../providers/ThemeProvider";
const NotificationPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      icon: <Gift className="text-yellow-500 w-6 h-6" />,
      title: "Congratulations! 🎉",
      message: "You’ve earned 50 coins for redeeming your daily reward.",
      time: "2 mins ago",
      bg: "bg-yellow-50",
    },
    {
      id: 2,
      icon: <CheckCircle className="text-green-500 w-6 h-6" />,
      title: "Redeem Successful ✅",
      message: "Your ₹100 Paytm voucher has been sent to your wallet.",
      time: "10 mins ago",
      bg: "bg-green-50",
    },
    {
      id: 3,
      icon: <Flame className="text-orange-500 w-6 h-6" />,
      title: "Daily Streak 🔥",
      message: "You’re on a 5-day streak! Keep going for a bonus reward.",
      time: "1 hour ago",
      bg: "bg-orange-50",
    },
    {
      id: 4,
      icon: <AlertCircle className="text-red-500 w-6 h-6" />,
      title: "Offer Expiring Soon ⏰",
      message: "Your 2x Reward Offer will expire in 3 hours. Redeem now!",
      time: "3 hours ago",
      bg: "bg-red-50",
    },
    {
      id: 5,
      icon: <AlertCircle className="text-red-500 w-6 h-6" />,
      title: "Offer Expiring Soon ⏰",
      message: "Your 2x Reward Offer will expire in 3 hours. Redeem now!",
      time: "3 hours ago",
      bg: "bg-red-50",
    },
    {
      id: 6,
      icon: <Gift className="text-pink-500 w-6 h-6" />,
      title: "Congratulations! brother 🎉",
      message: "You’ve earned 500 coins for redeeming your daily reward.",
      time: "1 hour ago",
      bg: "bg-yellow-50",
    },
    {
      id: 7,
      icon: <Gift className="text-cyan-500 w-6 h-6" />,
      title: "Congratulations!  🎉",
      message: "You’ve earned 20 coins for redeeming your daily reward.",
      time: "10 hour ago",
      bg: "bg-yellow-50",
    },
  ]);

  // 🗑️ Delete a single notification
  const handleDelete = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  // 🔙 Back button handler
  const { darkMode } = useTheme();
  return (
    <div
      className={`  pb-25   ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 py-4 px-4 bg-gray-900 border-b shadow sticky top-0">
        <Backbutton />
        <div className="flex items-center gap-2 ml-auto mr-auto">
          <Bell className="text-indigo-600 w-6 h-6" />
          <h1 className="text-xl font-bold text-indigo-600">Notifications</h1>
        </div>
      </div>

      {/* Notification List */}
      <div className="mt-4 space-y-4 px-4">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex justify-between items-start gap-4 p-4 rounded-xl shadow-md ${notif.bg}`}
            >
              <div className="flex gap-3">
                <div className="mt-1">{notif.icon}</div>
                <div>
                  <h2 className="font-semibold text-gray-800">{notif.title}</h2>
                  <p className="text-gray-600 text-sm mt-1">{notif.message}</p>
                  <p className="text-gray-400 text-xs mt-2">{notif.time}</p>
                </div>
              </div>

              <button
                onClick={() => handleDelete(notif.id)}
                className="text-gray-400 hover:text-red-500 transition"
                title="Delete notification"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          <div className="text-center mt-20 text-gray-500">
            <Bell className="mx-auto w-12 h-12 opacity-50" />
            <p className="mt-3 text-lg font-medium">No new notifications!</p>
            <p className="text-sm text-gray-400">You’re all caught up 🎉</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;
