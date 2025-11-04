"use client";
import React from "react";

export default function AttendanceHistory() {
  return (
    <div className="bg-pink-50 p-5 rounded-2xl shadow-md w-97 max-w-lg mx-auto mt-1 border border-pink-200">
      <h2 className="text-xl font-semibold text-amber-800 mb-4 flex items-center gap-2">
        📜 Riwayat Presensi
      </h2>

      <table className="w-full border-collapse text-center text-sm text-amber-900">
        <thead>
          <tr className="bg-red-100 border-b border-yellow-200">
            <th className="py-2">Tanggal</th>
            <th className="py-2">Kehadiran</th>
            <th className="py-2">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
          <tr className="hover:bg-yellow-100">
            <td className="py-2">-</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
