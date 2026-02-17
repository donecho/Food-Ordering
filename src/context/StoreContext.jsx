import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/images/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  // We can add any values or functions to that context value
  const [cartItems, setCartItems] = useState({});
  // add value for cart
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({...prev, [itemId]:1}))
    } else {
      setCartItems((prev) => ({...prev, [itemId]:prev[itemId] + 1}))
    }
  }
  // remove function for cart
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({...prev, [itemId]:prev[itemId] - 1}))
  }

  useEffect(() => {
    console.log(cartItems)
    console.log(cartItems[1]) // this is call cartItems object's name call 1. In this case it is call with [] becuase it is number
  }, [cartItems])


  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
