import "./App.css";
import { Outlet } from "react-router";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { createContext } from "react";

export const shopContext = createContext(null);

function App() {
  const [cart, setCart] = useState([]);
  const [shop, setShop] = useState([]);

  useEffect(() => {
    async function getStoreData() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      return data;
    }

    async function setData() {
      const data = await getStoreData();

      setShop(data);
    }

    setData();
  }, []);

  useEffect(() => console.log(shop), [shop]);

  return (
    <>
      <shopContext.Provider value={{ cart, setCart, shop }}>
        <Navbar />
        <Outlet />
      </shopContext.Provider>
    </>
  );
}

export default App;
