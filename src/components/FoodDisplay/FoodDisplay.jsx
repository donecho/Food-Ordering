import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import { motion } from "framer-motion";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  const maxStagger = 4;

  return (
    <div className=" mb-5">
      <h2 className="text-2xl mb-3">Top dishes near you!</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
        {food_list.map((item, index) => {
          const staggerIndex = (index % maxStagger) + 1; // 1 → 8, then repeat
          const delay = staggerIndex * 0.1;
          
          if (category === "showAll" || category === item.category) {
             console.log(category)
             return (
            <motion.div
              key={item._id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }} // triggers when 30% visible
              transition={{ duration: 0.6, delay, ease: "easeInOut" }}
            >
              <FoodItem
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            </motion.div>
          );
          }
         
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
