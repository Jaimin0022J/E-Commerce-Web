import React from "react";

const Cart = ({ cart, setCart }) => {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Cart Items</h1>

      {cart.length === 0 ? (
        <h2 className="text-xl">Cart is Empty</h2>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="border p-4 mb-6 flex justify-center"
          >
            <div className="bg-gray-300 w-110 h-150 p-5 flex flex-col justify-center items-center rounded-2xl">
              
              <img
                className="h-80 w-80 object-cover rounded-2xl shadow-2xl"
                src={item.img}
                alt={item.name}
              />

              <div className="flex flex-col gap-y-2 py-2 text-center">
                <h1 className="font-semibold text-lg">{item.name}</h1>
                <h1 className="font-semibold text-lg">{item.category}</h1>
                <h2 className="font-semibold text-lg text-blue-700">
                  ₹{item.price}
                </h2>
              </div>

              <button
                onClick={() =>
                  setCart((prev) =>
                    prev.filter((p) => p.id !== item.id)
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded mt-3"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;