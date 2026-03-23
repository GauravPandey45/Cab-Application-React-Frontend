import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/authSlice";

function AuthHeader({authUser}) {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout())
    navigate('/login');
  }

  return (
    <header className="fixed w-full h-20 bg-gray-400 text-black">
      <div className="flex justify-between items-center h-full">
          <ul className="flex flex-row gap-16 mx-10 text-md">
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
          <div className="flex flex-row justify-between items-center text-md gap-5">
            <div className=" w-28 h-10 border border-1 border-black bg-white rounded-2xl flex justify-center items-center">
              <img src="user.png" className="w-7 h-6 ml-3"/>
              <h1 className="w-24 h-7 mr-3 font-semibold text-center text-black">{authUser}</h1>
            </div>
              <button 
              className="w-24 h-10 rounded-2xl font-semibold bg-black text-white mx-4"
              onClick={()=>{handleLogout()}}
              >
              Logout
              </button>
          </div>
      </div>
    </header>
  );
}

export default AuthHeader;