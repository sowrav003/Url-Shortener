import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar bg-[#9ee2e5] p-8 flex justify-evenly items-center">
      <div className="flex justify-center items-center space-x-4 cursor-pointer">
        <img src="src/assets/logo.png" alt="Logo" className="h-10" />
        <h1 className="text-[#070653] text-3xl font-bold">SanpLink</h1>
      </div>
      <ul className="nav-links text-gray-700 font-bold text-xl flex space-x-6">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>

      </ul>
      <div className="hamburger text-white cursor-pointer hidden">&#9776;</div>
    </nav>
  );
};

export default Navbar;
