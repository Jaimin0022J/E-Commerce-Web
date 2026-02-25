import React from "react";
import ProductCard from "../Components/ProductCard";


const Home = ({setCart}) => {

  return (
    <div>
     <ProductCard setCart={setCart} />
    </div>
  );
};

export default Home;
