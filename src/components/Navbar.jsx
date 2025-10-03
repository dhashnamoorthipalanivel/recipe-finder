import React, { useState } from 'react';
import { LuUserRound, LuX } from 'react-icons/lu';
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import logo from '../assets/images/logo.jpg';

const Navbar = () => {
  const menuLink = ['Home', 'About', 'Recipe', 'Blog', 'Contact']
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  return (
    <nav className="bg-white">
      <div className="w-full px-4 md:px-6 lg:px-8 py-2 flex items-center justify-between">
        <img src={logo} alt="Site Logo" className="h-16 w-auto" />

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 items-center text-[17px]">
          {menuLink.map((item) => (
            <li
              key={item}
              onClick={() => setActiveLink(item)}
              className={`flex items-center gap-2 cursor-pointer transition ${activeLink === item
                  ? 'font-semibold text-gray-950'
                  : 'font-medium text-gray-950 hover:text-orange-400'
                }`}
            >
              {activeLink === item && (
                <span className="h-2 w-2 rounded-full bg-orange-400"></span>
              )}
              {item}
            </li>
          ))}
        </ul>

        {/* Desktop Search + User */}
        <div className="hidden md:flex items-center gap-5">
          <input
            type="text"
            placeholder="Search..."
            className="border  border-gray-300 outline-none rounded-2xl px-3 bg-gray-50 py-1 focus:outline-none focus:ring-1 focus:ring-orange-400 focus:border-none"
          />
          <button className="p-2 bg-gray-950 rounded-full text-white hover:bg-gray-100 hover:text-gray-950 transition">
            <LuUserRound size={20} />
          </button>
        </div>

        {/* Mobile Right Side */}
        <div className="md:hidden flex items-center gap-3">
          <input
            type="text"
            placeholder="Search..."
            className=" border border-gray-300 rounded-2xl px-3 py-1 w-[160px] focus:outline-none focus:ring-1 focus:ring-orange-400 focus:border-none"
          />
          <button className="p-2 bg-gray-950 text-white rounded-full hover:bg-gray-100 hover:text-gray-950 transition">
            <LuUserRound size={20} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-md focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <LuX size={26} /> : <HiOutlineMenuAlt3 size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4">
          <ul className="flex flex-col gap-4 mt-3 items-left">
            {menuLink.map((item) => (
              <li
                key={item}
                onClick={() => setActiveLink(item)}
                className={`flex items-center gap-2 cursor-pointer transition ${activeLink === item
                    ? 'font-semibold text-gray-950'
                    : 'font-medium text-gray-950 hover:text-orange-400'
                  }`}
              >
                {activeLink === item && (
                  <span className="h-2 w-2 rounded-full bg-orange-400"></span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
