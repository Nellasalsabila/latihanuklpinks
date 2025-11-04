"use client";
import Image from "next/image";

export default function IqbaalCard() {
  return (
    <div className="bg-pink-50 rounded-3xl shadow-lg w-80 p-6 flex flex-col items-center">
      {/* Foto profil */}
      <Image
        src="/baale.jpg" 
        alt="Iqbaal Ramadhan"
        width={80}
        height={80}
        className="rounded-full mb-3"
      />

      
      <h2 className="text-lg font-bold text-pink-900">Iqbaal Ramadhan</h2>
      <p className="text-sm text-gray-500 mb-4">Student</p>

      {/* Daftar Status */}
      <h3 className="text-pink-800 font-semibold text-base mb-2">
        November Attendance
      </h3>

      <div className="w-full space-y-3">
        <StatusItem label="On Duty" amount="0" color="text-green-700" />
        <StatusItem label="Sick" amount="2" color="text-red-600" />
        <StatusItem label="Alpha" amount="0" color="text-gray-700" />
        <StatusItem label="Permission" amount="1" color="text-blue-700" />
      </div>
    </div>
  );
}

function StatusItem({
  label,
  amount,
  color,
}: {
  label: string;
  amount: string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl px-4 py-2 shadow-sm">
      <div className="flex items-center gap-3">
        <span className={`font-semibold ${color}`}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-bold text-lg">{amount}</span>
        <button className="text-xs bg-pink-200 hover:bg-pink-300 text-pink-800 px-3 py-1 rounded-md">
          press
        </button>
      </div>
    </div>
  );
}
