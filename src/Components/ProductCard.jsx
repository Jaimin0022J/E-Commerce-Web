import React from "react";
import { getProducts } from "../Components/Products";
import { Link } from "react-router-dom";

const ProductCard = ({ setCart }) => {
  const products = getProducts();

  return (
    <div className="h-full w-full grid grid-cols-3 pt-40 gap-y-15 place-items-center">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-gray-300 w-110 h-150 hover:scale-105 transition-all duration-300 p-5 flex flex-col justify-center items-center rounded-2xl"
        >
          <img
            className="h-80 w-80 object-cover rounded-2xl shadow-2xl"
            src={product.img}
            alt={product.name}
          />

          <div className="flex flex-col gap-y-2 py-2 text-center">
            <h1 className="font-semibold text-lg">{product.name}</h1>
            <h1 className="font-semibold text-lg">{product.category}</h1>
            <h2 className="font-semibold text-lg text-blue-700">
              ₹{product.price}
            </h2>

            <div className="flex gap-5 justify-center items-center">
              <Link
                to={`/product/${product.id}`}
                className="bg-blue-600 px-4 hover:scale-105 text-white active:scale-95 font-semibold text-lg py-2 rounded-md"
              >
                View Details
              </Link>

              <button
                onClick={() =>
                  setCart((prev) => [...prev, product])
                }
                className="bg-gray-400 active:scale-95 hover:scale-105 px-4 font-semibold text-lg py-2 rounded-md"
              >
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCard;