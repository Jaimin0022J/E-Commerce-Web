import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [login, setLogin] = useState(true);
  const navigate = useNavigate()
  return (
    <div className="h-screen w-full bg-gray-500 flex justify-center items-center">
      <div className="h-150 w-120 rounded-3xl shadow-2xl bg-gray-400 mt-20 flex flex-col items-center">
        <div className="h-2 w-full mt-20 flex justify-center items-center ">
          <h1 className="bg-gray-500 px-12 py-3 rounded-2xl text-xl font-semibold">
            {login ? "Login" : "Sigh Up"}
          </h1>
        </div>
        <form
          className="h-60 flex mt-10 flex-col gap-12 justify-center items-center"
          action=""
        >
          <input
            className="bg-gray-50 px-10 py-2 font-medium rounded"
            type="text"
            placeholder="UserName or Email"
          />
          <input
            className="bg-gray-50 px-10 py-2 font-medium rounded"
            type="Password"
            placeholder="Password"
          />
          {!login && (
            <input
              className="bg-gray-50 px-10 py-2 font-medium rounded"
              type="Password"
              placeholder="Conform Password"
            />
          )}
        </form>
        <div className="flex flex-col gap-6 mb-12">
          {login && (
            <h2 className="font-medium">
              Forgot Password
              <span className="text-blue-500 font-medium"> Click Here!</span>
            </h2>
          )}
          {!login && (
            <div className="font-medium flex gap-5 mt-3">
              If You Have Already Acc{" "}
              <span className="text-blue-500" onClick={() => setLogin(true)}>
                Click Here
              </span>
            </div>
          )}
          {login && (
            <div className="font-medium flex gap-5 mt-3">
              If You Don't Have Acc
              <span className="text-blue-500" onClick={() => setLogin(false)}>
                Click Here
              </span>
            </div>
          )}
        </div>

        <button onClick={() => navigate("/")} className="bg-gray-500 px-7 py-3 mb-5 rounded-2xl active:scale-95 hover:scale-105">
          {login ? "Login" : "Sign Up"}
        </button>
      </div>
    </div>
  );
};

export default Auth;
