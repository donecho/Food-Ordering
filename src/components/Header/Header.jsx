import React from "react";
import { button_green } from "../../styles/button";
import headerImage from "../../assets/images/header-image.jpg";
import { motion } from "framer-motion";

const Header = () => {
  const header = "relative h-96 w-full bg-gray-100 rounded-3xl overflow-hidden my-12";

  return (
    <div className={header}>
      <img
        src={headerImage}
        alt="myanmarfood"
        className="object-cover h-full w-full"
      />
      <motion.div
        className="absolute bottom-2 md:bottom-6 left-2 md:left-6 text-white px-2 md:px-4 w-full md:w-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5 }}
        style={{ textShadow: "1px 1px 3px black" }}
      >
        <h2 className="text-2xl md:text-4xl mb-2 md:mb-4">
          You can order your desire food here
        </h2>
        <p className="text-xs md:text-sm mb-2 md:mb-4 text-justify">
          ကျွန်ုပ်တို့၏ MyanmarFoods Website တွင် မြန်မာ့ရိုးရာအစားအစာများကို
          အဆင်ပြေအောင် မှာယူနိုင်ပါသည်။ မုန့်ဟင်းခါး၊
          ဟင်းတစ်ခုပြင်တစ်ခုပေါင်းစုံအပါအဝင် မြန်မာ့ရိုးရာအနွယ်အစားအစာများစွာကို
          ရရှိနိုင်ပြီး၊ စိတ်ကြိုက်ရွေးချယ်မှာယူနိုင်ပါသည်။
        </p>
        <button className={`rounded-sm md:rounded-full ${button_green}`}>View Menu</button>
      </motion.div>
    </div>
  );
};

export default Header;
