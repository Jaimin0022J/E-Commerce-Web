import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/home";
import Cart from "./Pages/Cart";
import Auth from "./Pages/Auth";
import Navbar from "./Components/Navbar";
import Product from "./Pages/Product";

const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <div className="bg-gray-500 min-h-screen">
      <Navbar cart={cart} />

      <Routes>
        <Route path="/" element={<Home setCart={setCart} />} />

        <Route path="/Cart" element={<Cart cart={cart} setCart={setCart} />} />

        <Route path="/Auth" element={<Auth />} />

        <Route path="/Product/:id" element={<Product setCart={setCart} />} />
      </Routes>
    </div>
  );
};

export default App;
