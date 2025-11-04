import React from "react";
import logoUrl from "../../assets/logo.png";

import "../faculty.css";
import { useNavigate } from "react-router-dom";

const HeaderComponent = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/", { replace: true });
  };
  return (
    <nav className="min-h-20 flex justify-between pr-14 pl-14 items-center border-b-2 border-b-main">
      <img src={logoUrl} alt="ceg_logo" className="w-16"></img>

      <button
        onClick={() => handleLogout()}
        className="border-main py-3 px-6 border-2 rounded-lg font-medium text-sm hover:bg-main hover:text-white duration-200 ease-in-out cursor-pointer"
      >
        Logout
      </button>
    </nav>
  );
};

export default HeaderComponent;
