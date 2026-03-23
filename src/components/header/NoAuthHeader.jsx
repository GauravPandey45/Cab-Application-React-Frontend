import React from "react";
import { useNavigate,Link } from "react-router-dom";

function NoAuthHeader() {
  const navigate = useNavigate();

  return (
    <header className="fixed w-full h-20 bg-gray-400 text-black">
      <div className="flex justify-between items-center h-full">
          <ul className="flex flex-row gap-16 mx-10">
            <Link to={"/"}>
            <li className="font-semibold">Rider</li>
            </Link>
            <Link to={"/driver-signup"}>
            <li className="font-semibold">Driver</li>
            </Link>
            <Link to={"/"}>
            <li className="font-semibold">Home</li>
            </Link>
          </ul>
          <div className="flex flex-row gap-8 mx-5 text-md">
              <button 
              className="w-20 h-10 rounded-2xl font-semibold bg-black text-white"
              onClick={()=>{navigate("/login")}}
              >
              Login
              </button>
              <button 
              className="w-20 h-10 rounded-2xl font-semibold bg-black text-white"
              onClick={()=>{navigate("/signup")}}
              >
              SignUp
              </button>
          </div>
      </div>
    </header>
  );
}

export default NoAuthHeader;