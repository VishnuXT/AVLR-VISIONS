import React from "react";
import { Outlet } from "react-router-dom";
import logo from "../Assests/Icons/AVR.svg";
import Navbar from "../Components/NavBar/Navbar";

const Mainlayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between px-6 py-4 bg-white shadow-md">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="AVR logo" className="h-10 w-auto" />
          <h1 className="text-xl font-bold text-gray-800">AVR Vision</h1>
        </div>

        {/* Navbar */}
        <div className="mt-2 sm:mt-0">
          <Navbar />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow px-4 sm:px-8 py-6">
        <Outlet />
      </main>

      {/* Footer (optional, we’ll add later) */}
      <footer className="text-center py-4 text-gray-500 text-sm border-t">
        © {new Date().getFullYear()} AVR Vision. All rights reserved.
      </footer>
    </div>
  );
};

export default Mainlayout;
