import React from "react";
import { menu_list } from "../../assets/images/assets";
import { motion } from "framer-motion";
import "./ExploreMenu.css";

const ExploreMenu = ({ category, setCategory }) => {
  const exploreMenu = "flex flex-col gap-5 md:py-5";

  // Variants for the text
  const textVariant = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Variants for each image
  const imageVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.3, ease: "easeOut" } },
  };

  return (
    <div className={exploreMenu}>
      {/* Text */}
      <motion.div
        variants={textVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="space-y-2"
      >
        <h1 className="text-2xl font-semibold">Explore Our Menu</h1>
        <p className="text-gray-600">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores
          aspernatur laborum numquam, molestiae aperiam est dolore enim quibusdam
          officia dolores?
        </p>
      </motion.div>

      <div className="mt-4">
        <p className="text-sm text-gray-400 mb-6 md:mb-14">Scrollable Menu</p>
        <div className="flex justify-start items-center gap-12 text-center my-5 overflow-x-auto px-7 cursor-pointer explore-menu-list">
          {menu_list.map((item, index) => (
            <motion.div
              key={index}
              variants={imageVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-col items-center min-w-[120px] px-6"
            >
              <div
                onClick={() =>
                  setCategory((prev) =>
                    prev === item.menu_name ? "showAll" : item.menu_name
                  )
                }
                className={`w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 overflow-hidden rounded-full transition-all duration-300 ease-in-out ${
                  category === item.menu_name
                    ? "border-8 border-amber-500 opacity-100"
                    : ""
                }`}
              >
                <img
                  className="w-full h-full object-cover"
                  src={item.menu_image}
                  alt={item.menu_name}
                />
              </div>
              <p className="mt-2 text-sm font-medium">{item.menu_name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <hr className="bg-gray-200 mt-3 mb-5 h-1 border-none" />
    </div>
  );
};

export default ExploreMenu;
