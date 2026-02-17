import React from "react";
import { assets } from "../../assets/images/assets";
import { motion } from "framer-motion";

const AppDownload = () => {
  // Motion variants
  const leftVariant = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.5, ease: "easeOut" } },
  };

  const rightVariant = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="py-44 md:py-64 px-6 md:px-16">
      {/* Responsive grid: 1 column on mobile, 2 on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Left side - text */}
        <motion.div
          className="text-center md:text-left space-y-4"
          variants={leftVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-2xl md:text-3xl font-bold text-gray-800">
            For better Experience <br /> Download <span className="text-green-600">The Myanmar Food</span>
          </p>
          <p className="text-gray-600 text-sm md:text-base">
            Order your favorite meals anytime, anywhere with just one tap.
          </p>
        </motion.div>

        {/* Right side - app logos */}
        <motion.div
          className="flex justify-center md:justify-start gap-4"
          variants={rightVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <img
            src={assets.play_store}
            alt="Play Store"
            className="w-36 cursor-pointer hover:scale-105 transition-transform duration-300"
          />
          <img
            src={assets.app_store}
            alt="App Store"
            className="w-36 cursor-pointer hover:scale-105 transition-transform duration-300"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default AppDownload;
