// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {  createContext, useEffect, useState } from "react";

// export const CartContext = createContext();

//  export const CartProvider = ({ children }) => {
//  const [carts , setCart  ] = useState ([]);
// useEffect (()=>{ loadCartItems();}, [] );
// const [ totalPrice, setTotalPrice]

// const loadCartItems = async ()=>{
// let carts = await AsyncStorage.getItem("carts");
// carts = carts? JSON.parse(carts): [];
// setCart(carts);
// totalSum(carts);
// };


// const    aadToCart = async  ( item ) => {
// const itemExist = carts.findIndex((cart) => cart.id === item.id );  
// if ( itemExist ===-1 ) {
//    const newCartItems = [ ...carts, item];      
//  await  AsyncStorage.setItem("carts," JSON.stringify(newCartItems));
//    setCart (newCartItems );
//    totalSum (newCartItems)
// }


// };

// const deleteItemFromCart = async (item ) => {
//    const newItems = carts.filter((cart)=>cart.id!==item.id);
//  await   AsyncStorage.setItem("carts ", JSON.stringify( newItems)  );
//   setCart(newItems);
// totalSum(newItems);

// };

// const totalSum = (carts)=> {
// const totalSum = carts.reduce((amount,item) => amount+item.price, 0   );
// setTotalPrice(totalSum)

// }


//   const value =  {
//     carts,
//     aadToCart,
//     totalPrice,
//     deleteItemFromCart
//  };
// return <CartContext.Provider  value={value}  >  { children} </CartContext.Provider>

// };
 