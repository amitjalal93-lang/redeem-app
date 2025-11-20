import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
const Backbutton = () => {
  const navigate = useNavigate();
  const goBack = () => {
    navigate(-1);
  };
  return (
    <div>
      <button
        onClick={goBack}
        className="flex items-center gap-1 text-blue-600 font-extrabold"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>
    </div>
  );
};

export default Backbutton;
