import React from "react";
import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: "easeInOut" } },
  };

  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-10 font-['Outfit']">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Left */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-white mb-3">The Myanmar Food</h2>
          <p className="text-sm mb-4">
            Traditional Myanmar foods served with love and quality. Order your
            favorite dishes anytime!
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500"><FaFacebookF size={20} /></a>
            <a href="#" className="hover:text-pink-500"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-black dark:hover:text-white"><FaTiktok size={20} /></a>
          </div>
        </motion.div>

        {/* Center */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-white mb-2">Quick Links</h3>
          <a href="#" className="hover:text-amber-400 block">Home</a>
          <a href="#" className="hover:text-amber-400 block">About Us</a>
          <a href="#" className="hover:text-amber-400 block">Delivery</a>
          <a href="#" className="hover:text-amber-400 block">Privacy Policy</a>
        </motion.div>

        {/* Right */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 1 }}
        >
          <h3 className="text-lg font-semibold text-white mb-2">Get in Touch</h3>
          <p className="text-sm">Email: info@myanmarfood.com</p>
          <p className="text-sm">Phone: +95 123 456 789</p>
          <p className="text-sm">Address: Yangon, Myanmar</p>
        </motion.div>
      </div>

      {/* Divider */}
      <hr className="my-6 border-gray-700" />

      {/* Copyright */}
      <motion.p
        className="text-center text-sm text-gray-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        © {new Date().getFullYear()} The Myanmar Food Company. All rights reserved.
      </motion.p>
    </footer>
  );
};

export default Footer;
