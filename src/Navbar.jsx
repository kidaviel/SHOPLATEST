import React from "react";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Shop from "./pages/Shop";
import { Link } from "react-router";
import { useContext } from "react";
import { shopContext } from "./App";

const Navbar = ({}) => {
  const { quantity } = useContext(shopContext);
  console.log("quantity", quantity);
  return (
    <nav
      className="flex justify-around bg-amber-950
    p-4 text-white"
    >
      Navbar
      <div className="flex gap-4">
        <Link to="/">Homee</Link>
        <Link to="shop">Shop</Link>
        <Link to="cart">Cart ({quantity})</Link>
      </div>
    </nav>
  );
};

export default Navbar;
