import React, { useState, useEffect, useRef } from "react";
import { Bell, Moon, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../providers/ThemeProvider";

const SettingsPage = () => {
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(
    "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  );
  const [notifications, setNotifications] = useState(true);

  // Load saved data
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) setSelectedImage(savedImage);

    const savedNotifications = localStorage.getItem("notifications");
    if (savedNotifications) setNotifications(savedNotifications === "true");
  }, []);

  // Profile image handler
  const handleProfileClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result);
        localStorage.setItem("profileImage", reader.result);
        window.dispatchEvent(new Event("storage"));
      };
      reader.readAsDataURL(file);
    }
  };

  // Notification toggle
  const toggleNotifications = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    localStorage.setItem("notifications", newValue);
    window.dispatchEvent(new Event("storage"));
  };

  const gotoRegister = () => navigate("/register");
  const gotoAccount = () => navigate("/account");

  return (
    <div
      className={`px-6 pb-20 min-h-screen transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      {/* Header */}
      <div className="border-b border-dashed border-gray-300 pb-6 pt-4">
        <h1 className="text-center text-4xl font-extrabold text-indigo-500">
          Settings ⚙️
        </h1>
      </div>

      {/* Profile Section */}
      <div className="flex flex-col items-center mt-6">
        <div
          className="relative cursor-pointer"
          onClick={handleProfileClick}
          title="Tap to change photo"
        >
          <img
            src={selectedImage}
            alt="User Avatar"
            className="w-24 h-24 rounded-full border-4 border-indigo-300 shadow-md object-cover hover:scale-105 transition-transform"
          />
          <input
            id="profileInput"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            ref={fileInputRef}
            className="hidden"
          />
        </div>
        <h2 className="font-bold text-xl mt-3">Amit Jalal</h2>
        <p className="text-gray-500 text-sm">amitjalal@example.com</p>
      </div>

      {/* Settings Options */}
      <div className="mt-10 space-y-5">
        {/* Dark Mode */}
        <div
          className={`flex items-center justify-between rounded-xl shadow-md p-4 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <Moon className="text-indigo-500" />
            <span className="font-semibold">Dark Mode</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleTheme}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-indigo-500 transition"></div>
            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
          </label>
        </div>

        {/* Notifications */}
        <div
          className={`flex items-center justify-between rounded-xl shadow-md p-4 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <Bell className="text-indigo-500" />
            <span className="font-semibold">Notifications</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={toggleNotifications}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-indigo-500 transition"></div>
            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
          </label>
        </div>

        {/* Account Info */}
        <div
          className={`flex items-center justify-between rounded-xl shadow-md p-4 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <User className="text-indigo-500" />
            <span className="font-semibold">Account Info</span>
          </div>
          <button
            onClick={gotoAccount}
            className="text-indigo-500 font-semibold hover:underline"
          >
            Manage
          </button>
        </div>

        {/* Logout */}
        <div
          className={`flex items-center justify-between rounded-xl shadow-md p-4 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <LogOut className="text-red-500" />
            <span className="font-semibold">Logout</span>
          </div>
          <button
            onClick={gotoRegister}
            className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
