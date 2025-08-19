// components/Header.js
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [showProfile, setShowProfile] = useState(false);
  const toggleProfile = () => setShowProfile(!showProfile);

  return (
    <header className="bg-gray-600 text-white py-4 relative">
      <div className="p-5">easy-ly</div>
      <nav className="space-x-6">
        <a className="hover:text-blue-500" href="#product-list">
          product
        </a>
        <a className="hover:text-blue-500 cart-btn" href="#cart-page">
          🛒 Cart (<span id="cart-count">0</span>)
        </a>
        <a className="hover:text-blue-500" href="#" onClick={toggleProfile}>
          Profile
        </a>
      </nav>

      {showProfile && (
        <div className="absolute right-10 top-16 bg-gray-700 p-4 rounded text-white z-50 min-w-[200px]">
          <h3 className="text-lg font-bold mb-2">Your Profile</h3>
          <p>Name: Djilziannu Arfahilal Ramadhan</p>
          <p>Email: babamilal1699@gmail.com</p>
          <button
            onClick={() => (window.location.href = "/")}
            className="bg-red-500 px-3 py-1 rounded w-full mt-2"
          >
            Log Out
          </button>
          <button
            onClick={toggleProfile}
            className="bg-gray-500 px-3 py-1 rounded w-full mt-2"
          >
            Close
          </button>
        </div>
      )}
    </header>
  );
}
