import React from "react";
import Backbutton from "../../fetures/Backbutton";
import Playstorecode from "../../components/Playstorecode";
import { useTheme } from "../../providers/ThemeProvider";

const Mypurches = () => {
  const purchases = [
    {
      id: 1,
      user: "Amit Jalal",
      avatar: "avatar.png",
      date: "09-11-2025",
      store: "Google Play Store",
      logo: "playstore.png",
      cardTitle: "ZippyGains Gift Card",
      amount: 10,
      code: "F34FKDJSAU384USJK",
    },
    {
      id: 2,
      user: "Amit Jalal",
      avatar: "avatar.png",
      date: "07-11-2025",
      store: "Free Fire",
      logo: "free.png",
      cardTitle: "Free Fire Top-Up",
      amount: 80,
      code: "AMZ25RWDKJ3928X",
    },
    {
      id: 3,
      user: "Amit Jalal",
      avatar: "avatar.png",
      date: "03-11-2025",
      store: "Phone Pay",
      logo: "phonepay.png",
      cardTitle: "PhonePay Gift Card",
      amount: 25,
      code: "PTM15SDF823JKS",
    },
    {
      id: 4,
      user: "Amit Jalal",
      avatar: "avatar.png",
      date: "01-11-2025",
      store: "Google Play Store",
      logo: "playstore.png",
      cardTitle: "Bonus Card",
      amount: 50,
      code: "BONUS50UQWE76",
    },
    {
      id: 5,
      user: "Amit Jalal",
      avatar: "avatar.png",
      date: "30-10-2025",
      store: "Google Play Store",
      logo: "playstore.png",
      cardTitle: "Bonus Card",
      amount: 10,
      code: "NTFLX100CODE",
    },
    {
      id: 6,
      user: "Amit Jalal",
      avatar: "avatar.png",
      date: "28-5-2025",
      store: "Phone Pay ",
      logo: "phonepay.png",
      cardTitle: "Phone Pay Gift Card",
      amount: 50,
      code: "NTFLX100CODE",
    },
  ];
  const { darkMode } = useTheme();
  return (
    <div
      className={`pb-25   ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 py-4 px-4 bg-black/50 border-b shadow sticky top-0 z-50">
        <Backbutton />
        <h1 className="text-xl font-bold text-cyan-600">Purchases History</h1>
        <div className="w-6" /> {/* balance layout */}
      </div>

      {/* Cards */}
      <div className="mt-3 ">
        {purchases.map((item) => (
          <Playstorecode key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Mypurches;
