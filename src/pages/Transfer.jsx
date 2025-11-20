import React from "react";
import Exchange from "../components/transferdetalis/Exchange";
import { useTheme } from "../providers/ThemeProvider";

const Transfer = () => {
  const { darkMode } = useTheme();
  return (
    <div
      className={`px-2 pt-2 pb-25 ${
        darkMode
          ? "bg-gray-900 text-gray-500"
          : "bg-l-to-b from-cyan-50 to-cyan-200"
      }`}
    >
      <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold text-cyan-400 mb-6 pt-4">
        💎 Redeem & Cash Exchange
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 px-4 sm:px-6">
        {cards?.map((item) => (
          <Exchange key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Transfer;

const cards = [
  {
    id: 1,
    src: "playstore.png",
    alt: "w-10",
    coin: "1,200",
    ammout: "10",
    money: "10 Redeem Code",
  },
  {
    id: 2,
    src: "playstore.png",
    alt: "w-10",
    coin: "3,500",
    ammout: "30",
    money: "30 Redeem Code",
  },
  {
    id: 3,
    src: "playstore.png",
    alt: "w-10",
    coin: "5,900",
    ammout: "50",
    money: "50 Redeem Code",
  },
  {
    id: 4,
    src: "playstore.png",
    alt: "w-10",
    coin: "9,200",
    ammout: "80",
    money: "80 Redeem Code",
  },
  {
    id: 5,
    src: "playstore.png",
    alt: "w-10",
    coin: "18,000",
    ammout: "160",
    money: "160 Redeem Code",
  },
  {
    id: 6,
    src: "playstore.png",
    alt: "w-10",
    coin: "36,800",
    ammout: "350",
    money: "350 Redeem Code",
  },
  {
    id: 7,
    src: "free.png",
    alt: "w-10",
    coin: "12,599",
    ammout: "80",
    money: "80 Top-up",
  },
  {
    id: 9,
    src: "free.png",
    alt: "w-10",
    coin: "40,000",
    ammout: "240",
    money: "240 Top-up",
  },
  {
    id: 10,
    src: "free.png",
    alt: "w-10",
    coin: "7,000",
    ammout: "50",
    money: "$50 Weekly Lite",
  },
  {
    id: 11,
    src: "free.png",
    alt: "w-10",
    coin: "21,200",
    ammout: "159",
    money: "159 Weekly",
  },
  {
    id: 12,
    src: "gogglepay.png",
    alt: "w-20 sm:w-24",
    coin: "1,500",
    ammout: "10",
    money: "10 Google Pay Cash",
  },
  {
    id: 13,
    src: "gogglepay.png",
    alt: "w-20 sm:w-24",
    coin: "2,900",
    ammout: "25",
    money: "25 Google Pay Cash",
  },
  {
    id: 14,
    src: "gogglepay.png",
    alt: "w-20 sm:w-24",
    coin: "5,400",
    ammout: "50",
    money: "50 Google Pay Cash",
  },
  {
    id: 15,
    src: "phonepay.png",
    alt: "w-10",
    coin: "1,400",
    ammout: "10",
    money: "10 PhonePe Cash",
  },
  {
    id: 16,
    src: "phonepay.png",
    alt: "w-10",
    coin: "2,800",
    ammout: "25",
    money: "25 PhonePe Cash",
  },
  {
    id: 17,
    src: "phonepay.png",
    alt: "w-10",
    coin: "5,299",
    ammout: "50",
    money: "50 PhonePe Cash",
  },
  {
    id: 18,
    src: "pubg.png",
    alt: "w-10",
    coin: "1,800",
    ammout: "80",
    money: "80 UC",
  },
  {
    id: 19,
    src: "pubg.png",
    alt: "w-10",
    coin: "3,900",
    ammout: "160",
    money: "160 UC",
  },
];
