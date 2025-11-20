import React from "react";
import { Ellipsis, Share2 } from "lucide-react";

const ShareButton = () => {
  const handleShare = async () => {
    const shareData = {
      title: "My Awesome Website",
      text: "Hey! Check out this amazing website 👇",
      url: "https://yourwebsite.com",
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        console.log("Shared successfully!");
      } catch (error) {
        console.log("Share cancelled or failed:", error);
      }
    } else {
      alert("Sharing not supported on this device. 😅");
    }
  };

  return (
    <button onClick={handleShare}>
      <Ellipsis className="w-9 h-9 bg-sky-500 text-white rounded-full outline-none " />
    </button>
  );
};

export default ShareButton;
