"use client";
import React from "react";

export default function Calendar() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-90 max-w-md mx-auto">
      {/* Header bulan */}
      <div className="flex items-center justify-between mb-4">
        <button className="text-gray-500 hover:text-gray-700 text-lg">←</button>
        <h2 className="text-lg font-semibold text-gray-800">November 2025</h2>
        <button className="text-gray-500 hover:text-gray-700 text-lg">→</button>
      </div>

      {/* Nama hari */}
      <div className="grid grid-cols-7 text-center text-gray-500 text-sm mb-2">
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
        <div>Sun</div>
      </div>

      {/* Tanggal */}
      <div className="grid grid-cols-7 text-center gap-y-3 text-gray-800">
        <div className="text-gray-300">27</div>
        <div className="text-gray-300">28</div>
        <div className="text-gray-300">29</div>
        <div className="text-gray-300">30</div>
        <div className="text-gray-800">1</div>
        <div>2</div>
        <div>3</div>

         <div className="bg-red-300 text-red-900 font-semibold w-8 h-8 flex items-center justify-center rounded-full mx-auto">4</div>
        <div>5</div>
        <div>6</div>
        <div>7</div>
        <div>8</div>
        <div>9</div>
        <div>10</div>

        <div className="bg-red-300 text-red-900 font-semibold w-8 h-8 flex items-center justify-center rounded-full mx-auto">11</div>
        <div>12</div>
        <div>13</div>
        <div>14</div>
        <div>15</div>
        <div>16</div>
        <div>17</div>

        <div className="bg-red-300 text-red-900 font-semibold w-8 h-8 flex items-center justify-center rounded-full mx-auto">18</div>
        <div>19</div>
        <div>20</div>
        <div>21</div>
        <div>22</div>
        <div>23</div>
        <div>24</div>

       <div className="bg-red-300 text-red-900 font-semibold w-8 h-8 flex items-center justify-center rounded-full mx-auto">25</div>
        <div>26</div>
        <div>27</div>
        <div>28</div>
        <div>29</div>
        <div>30</div>
        <div>31</div>
      </div>
    </div>
  );
}
