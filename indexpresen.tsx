import React from "react";

const StatusCard = () => {
  const percentage = 87;

  return (
    <div className="flex items-center justify-between bg-pink-100 rounded-2xl shadow-md p-3 w-[360px]">
    
      <div>
        <h2 className="text-pink-700 font-semibold text-xl">Status</h2>
        <p className="text-pink-500">November 2025</p>
      </div>

     
      <div className="h-12 w-[1px] bg-pink-300 mx-4"></div>

      <div className="relative w-20 h-20">
        <svg className="w-full h-full" viewBox="0 0 36 36">
          <path
            className="text-pink-200"
            strokeWidth="3.5"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845
               a 15.9155 15.9155 0 0 1 0 31.831
               a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="text-orange-500"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={`${percentage}, 100`}
            stroke="currentColor"
            fill="none"
            d="M18 2.0845
               a 15.9155 15.9155 0 0 1 0 31.831
               a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-orange-600 font-bold text-lg">
          {percentage}%
        </div>
      </div>
    </div>
  );
};

export default StatusCard;
