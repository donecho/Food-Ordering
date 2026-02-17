import React, { useContext } from "react";
import { motion } from "framer-motion";
import { assets } from "../../assets/images/assets";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  // get it from the StoreContext
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
      initial={{ opacity: 0 }} // start hidden + slightly below
      whileInView={{ opacity: 1 }} // animate when visible
      transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
      viewport={{ once: true }}
    >
      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover hover:opacity-95 transition duration-300"
        />

        {/* Plus / Minus / Count */}
        <div className="absolute bottom-2 right-2">
          {!cartItems[id] ? (
            <div
              className="bg-white rounded-full shadow-md p-1 cursor-pointer"
              onClick={() => addToCart(id)}
            >
              <img className="w-5" src={assets.add_icon_white} alt="Add" />
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-white rounded-full shadow-md px-3 py-1">
              <img
                onClick={() => removeFromCart(id)}
                src={assets.remove_icon_red}
                alt="Remove"
                className="w-5 cursor-pointer"
              />
              <p className="text-gray-800 font-medium">{cartItems[id]}</p>
              <img
                onClick={() => addToCart(id)}
                src={assets.add_icon_green}
                alt="Add"
                className="w-5 cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title + Rating */}
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-gray-800">{name}</p>
          <img src={assets.rating_starts} alt="rating" className="w-20" />
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2">{description}</p>

        {/* Price */}
        <p className="text-green-600 font-bold text-base">${price}</p>
      </div>
    </motion.div>
  );
};

export default FoodItem;
