import { Bell, TicketPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "../providers/ThemeProvider";

const Home = () => {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const items = [
    { img: "streak1.png", title: "Daily Streak", link: "/streak" },
    {
      img: "spinwheel1.png",
      title: "Spin Wheel",
      link: "/spin",
      animate: "animate-spin",
    },
    { img: "gamess1.png", title: "Games", link: "/games" },
    { img: "enam1.png", title: "Play & Win", link: "/play" },
    { img: "tasks1.png", title: "Task Done", link: "/tasks" },
    { img: "store1.png", title: "Redeem", link: "/exchange" },
  ];

  const [profileImage, setProfileImage] = useState("man.png");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  useEffect(() => {
    // Load profile image and notifications from localStorage
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) setProfileImage(savedImage);

    const savedNotifications = localStorage.getItem("notifications");
    if (savedNotifications)
      setNotificationsEnabled(savedNotifications === "true");

    // Sync when localStorage changes (from Settings)
    const storageListener = () => {
      const img = localStorage.getItem("profileImage");
      if (img) setProfileImage(img);

      const notif = localStorage.getItem("notifications");
      setNotificationsEnabled(notif === "true");
    };

    window.addEventListener("storage", storageListener);
    return () => window.removeEventListener("storage", storageListener);
  }, []);

  // Navigation functions
  const gotosurvey = () => navigate("/survey");
  const gotoredeem = () => navigate("/quiz");
  const gotonnoftication = () => navigate("/notification");
  const gotorefer = () => navigate("/refer");
  const gotopurchase = () => navigate("/mypurches");
  const gotocoincenter = () => navigate("/coincenter");

  return (
    <div
      className={`px-5 pt-2 pb-20 min-h-screen ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      {/* Profile + Refer + Bell */}
      <div className="flex justify-between items-center my-6">
        <div className="relative">
          <img
            src={profileImage}
            alt="Profile"
            onClick={handleImageClick}
            className="w-12 h-12 rounded-full shadow-md cursor-pointer hover:opacity-80 transition"
          />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = () => {
                  const imageData = reader.result;
                  setProfileImage(imageData);
                  localStorage.setItem("profileImage", imageData);
                  window.dispatchEvent(new Event("storage"));
                };
                reader.readAsDataURL(file);
              }
            }}
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2 items-center">
            <img src="pasia.png" alt="Coins" width={28} />
            <div
              onClick={gotorefer}
              className="border-2 border-white rounded-2xl animate-pulse shadow-md bg-gray-900 px-3 py-1 text-white text-sm cursor-pointer hover:bg-gray-800 transition"
            >
              <p className="font-medium">Refer & Earn</p>
              <p className="text-yellow-300 font-bold">200 Coins</p>
            </div>
          </div>

          {/* bell nofication  */}
          <div className="relative inline-block">
            <Bell
              className={`cursor-pointer ${
                notificationsEnabled
                  ? "text-gray-700 hover:text-gray-900"
                  : "text-gray-400 cursor-not-allowed"
              }`}
              onClick={notificationsEnabled ? gotonnoftication : undefined}
            />

            {notificationsEnabled && (
              <span className="absolute top-0 right-0 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full rounded-full bg-red-700 opacity-95 animate-ping"></span>

                <span className="relative  inline-flex rounded-2xl h-2 w-2 bg-red-400"></span>
              </span>
            )}
          </div>
          {/* ended bell nofication code  */}
        </div>
      </div>

      {/* Welcome */}
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-text-primary">
          Welcome, Amit Jalal 👋
        </h1>
        <p className="text-gray-600 text-sm">
          Earn coins & get hundreds of gifts from the Zippy Gains shop!
        </p>
      </div>

      {/* Coin Balance */}
      <div className="flex items-center justify-around mt-4 animate-bounce">
        <h2 className="text-xl font-bold my-4 text-lime-500">
          Your Coin Balance -
        </h2>
        <div
          onClick={gotocoincenter}
          className="flex gap-2 items-center bg-gray-200 rounded-2xl px-4 py-1 w-fit shadow-sm"
        >
          <img src="pasia.png" alt="coin" width={28} />
          <p className="text-lg text-cyan-600 font-bold ">2000</p>
        </div>
      </div>

      {/* Purchase History */}
      <div className="flex items-center justify-around  ">
        <h2 className="text-xl font-bold my-4 text-pink-500">
          Purchases History -
        </h2>
        <div
          onClick={gotopurchase}
          className="flex gap-2 items-center bg-gray-200 rounded-2xl px-6 py-1 w-fit shadow-sm"
        >
          <TicketPlus size={28} className="text-fuchsia-700" />
          <p className="text-lg text-cyan-600 font-bold">10</p>
        </div>
      </div>

      {/* Banner Card */}
      <div className="bg-purple-200 my-6 rounded-2xl p-5 shadow-md w-80 mx-auto">
        <div className="flex justify-between items-center">
          <p className="text-gray-600 font-medium flex items-center gap-1">
            <span className="text-lg">📶</span> 6770
          </p>
          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-full shadow-sm">
            <img src="pasia.png" alt="coin" className="w-5 h-5" />
            <p className="font-semibold text-gray-700 text-sm">100+</p>
          </div>
        </div>

        <div className="mt-3">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            <span className="text-purple-600 dark:text-purple-400">
              Today’s
            </span>
            Zippy
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-500 mt-1">
            What’s your biggest daily tech struggle?
          </p>
        </div>

        <button
          onClick={gotoredeem}
          className="block mx-auto mt-4 bg-white text-purple-600 border border-purple-400 rounded-full px-4 py-1 text-sm font-medium hover:bg-purple-50 transition"
        >
          View Result
        </button>
      </div>

      {/* Earn Instantly */}
      <div className="relative bg-linear-to-r from-green-300 to-green-400 rounded-2xl p-5 shadow-md overflow-hidden my-4">
        <img
          src="coinbag.png"
          alt="Coin Bag"
          width={150}
          className="absolute right-2 top-1 z-0 opacity-80"
        />
        <div className="relative z-10">
          <h1 className="text-lg font-bold mb-2 text-black dark:text-white">
            Earn Instantly 💰
          </h1>
          <p className="text-black text-sm dark:text-gray-900">
            Start earning coins right away by completing quick and easy surveys
            made just for you.
          </p>
          <button
            onClick={gotosurvey}
            className="bg-black rounded-2xl px-6 py-2 text-white mt-4 shadow-md hover:bg-gray-800 transition animate-bounce"
          >
            Redeem
          </button>
        </div>
      </div>

      {/* Daily Reward */}
      <h2 className="text-2xl font-extrabold my-5 text-cyan-400  ">
        Daily Reward
      </h2>

      <div className="overflow-x-auto gap-4 overflow-y-hidden my-4 scrollbar-hide touch-pan-x">
        <div className="flex space-x-6 gap-3 px-1 py-1 w-max">
          {items.map((item, i) => (
            <div
              key={i}
              onClick={() => navigate(item.link)}
              className="flex flex-col items-center cursor-pointer transition-all duration-300 hover:scale-110 hover:drop-shadow-lg"
            >
              <div className="bg-linear-to-b from-white to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-3 shadow-md flex items-center justify-center w-[95px] h-[95px]">
                <img
                  src={item.img}
                  alt={item.title}
                  className={`w-full h-full object-contain select-none ${item.animate}`}
                />
              </div>
              <p className="text-center mt-2 font-semibold text-white dark:text-gray-700 select-none">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Motivational Offers */}
      <h2 className="text-2xl font-extrabold my-5 text-purple-400 ">
        Motivational Thought 🎁
      </h2>
      <div className="overflow-x-auto flex space-x-4 snap-x snap-mandatory px-2 py-3 scroll-smooth touch-pan-x">
        {[
          { img: "image3.png", text: "Redeem karo, legend bano" },
          { img: "image4.png", text: "Play hard, redeem harder" },
          { img: "image5.png", text: "Game khel, paisa pell" },
          { img: "image6.png", text: "Code lagao, GPay bajao" },
          { img: "image7.png", text: "Pro gamers redeem daily" },
        ].map((item, i) => (
          <div
            key={i}
            className="relative w-[220px] h-[150px] shrink-0 snap-center transform-gpu transition-transform duration-500 ease-in-out hover:rotate-y-12"
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <img
              src={item.img}
              alt=""
              className="w-full h-full object-cover rounded-xl shadow-md transition-transform duration-500 ease-in-out hover:rotate-y-12"
            />
            {item.text && (
              <p className="absolute inset-0 flex items-center justify-center text-white text-center text-lg font-bold drop-shadow-lg bg-black/30 rounded-xl">
                {item.text}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
