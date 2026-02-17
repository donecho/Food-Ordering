import React, { useState } from "react";
import { assets } from "../../assets/images/assets";
import { button_primary } from "../../styles/button";
import { motion, AnimatePresence } from "framer-motion";

const menuNames = ["home", "menu", "mobile-app", "contact"];

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Variants for mobile menu animation
  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeInOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  return (
    <nav className="bg-gray-900 text-gray-200 font-['Outfit'] shadow-md">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-bold text-white hover:text-amber-500 cursor-pointer transition-colors duration-300">
          The Myanmar Foods
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex flex-1 justify-center gap-10">
          {menuNames.map((name) => (
            <li
              key={name}
              onClick={() => setActiveMenu(name)}
              className={`cursor-pointer relative text-lg font-medium transition-colors duration-300 hover:text-amber-400 ${
                activeMenu === name
                  ? "text-amber-500 after:absolute after:-bottom-2 after:left-0 after:w-full after:h-1 after:bg-amber-500"
                  : ""
              }`}
            >
              {name.replace("-", " ").toUpperCase()}
            </li>
          ))}
        </ul>

        {/* Desktop Right Icons */}
        <div className="hidden md:flex items-center gap-6">
          <div className="p-2 rounded-full hover:bg-gray-800 transition-colors cursor-pointer">
            <img src={assets.search_icon} alt="Search" className="w-6 h-6" />
          </div>

          <div className="relative p-2 rounded-full hover:bg-gray-800 transition-colors cursor-pointer">
            <img src={assets.basket_icon} alt="Basket" className="w-6 h-6" />
            <div className="absolute min-w-[10px] min-h-[10px] bg-red-500 rounded-full -top-1 -right-2"></div>
          </div>

          <button className={`${button_primary} rounded-full px-4 py-2`}>Sign-in</button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden ml-2">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-black text-gray-200 px-6 py-4"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ul className="flex flex-col gap-4">
              {menuNames.map((name) => (
                <li
                  key={name}
                  onClick={() => {
                    setActiveMenu(name);
                    setMobileOpen(false);
                  }}
                  className={`cursor-pointer text-lg font-medium transition-colors duration-300 hover:text-amber-400 ${
                    activeMenu === name ? "text-amber-500" : ""
                  }`}
                >
                  {name.replace("-", " ").toUpperCase()}
                </li>
              ))}
            </ul>

            {/* Mobile Right Icons */}
            <div className="flex flex-col gap-4 mt-6">
              <div className="p-2 rounded-full hover:bg-gray-800 transition-colors cursor-pointer w-max">
                <img src={assets.search_icon} alt="Search" className="w-6 h-6" />
              </div>
              <div className="relative p-2 rounded-full hover:bg-gray-800 transition-colors cursor-pointer w-max">
                <img src={assets.basket_icon} alt="Basket" className="w-6 h-6" />
                <div className="absolute min-w-[10px] min-h-[10px] bg-red-500 rounded-full -top-1 -right-2"></div>
              </div>
              <button className={`${button_primary} rounded-full px-4 py-2 w-max`}>Sign-in</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
