import React from "react";
import { getProducts } from "../Components/Products";
import { useNavigate, useParams } from "react-router-dom";

const Product = ({ setCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = getProducts();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) return <h1>Product Not Found</h1>;

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-gray-300 w-110 h-150 p-5 flex flex-col justify-center items-center rounded-2xl">
        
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

          <div className="flex gap-4 mt-3 ml-15">
            <button
              onClick={() =>
                setCart((prev) => [...prev, product])
              }
              className="bg-gray-400 active:scale-95 hover:scale-105 px-4 font-semibold text-lg py-2 rounded-md"
            >
              Add To Cart
            </button>

            <button
              onClick={() => navigate(-1)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              Go Back
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Product;