import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [islogin, setIsLogin] = useState(false);
  return (
    <div className="h-20 w-full fixed z-10 top-0 bg-gray-400 flex">
      <div className="flex mx-50 text-lg font-medium items-center gap-70">
        <div>My Shop</div>
        <div className="px-50 flex gap-40">
          <Link to="/">Home</Link>
          <Link to="/Cart">Cart</Link>
        </div>
        <div>
          <Link
            onClick={() => setIsLogin(true)}
            className={`bg-blue-500 px-3 py-2 rounded-xl`}
            to="/Auth"
          >
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
