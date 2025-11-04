import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logoUrl from "./assets/logo.png";
import axios from "axios";

export const HeroAlt = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/", { replace: true });
      return;
    }
    axios
      .get("http://localhost:8080/api/booking/token", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((d) => {
        console.log(d);
        if (d.data === "Representative") {
          navigate("/rep/home", { replace: true });
        } else {
          navigate("/faculty/home", { replace: true });
        }
      });
  }, []);
  return (
    <>
      <nav className="min-h-20 flex justify-between pr-14 pl-14 items-center">
        <img src={logoUrl} alt="ceg_logo" className="w-16"></img>
        <div className="w-custom flex justify-between items-center">
          <Link
            to={"/login/faculty"}
            className="border-main py-3 px-3 border-2 rounded-lg font-medium text-sm hover:bg-main hover:text-white duration-300 ease-in-out"
          >
            Sign in as Faculty
          </Link>
          <Link
            to={"/login/rep"}
            className="border-main py-3 px-3 border-2 rounded-lg font-medium text-sm hover:bg-main hover:text-white duration-300 ease-in-out"
          >
            Sign in as Representative
          </Link>
        </div>
      </nav>
      <div className="hero-container flex items-center justify-center flex-col">
        <div className="flex flex-col">
          <h1 className="text-6xl font-dm  text-center">
            Seamless Space, Smarter Schedules
          </h1>
          <p className="text-lg mt-10 text-center text-white">
            Book halls for assessments and classrooms for coursework—all in one
            place.
            <br />
            Stay organized, stay on track.
          </p>
        </div>
        <div className="w-custom-2 flex items-center justify-between mt-10">
          <Link
            to={"/login/faculty"}
            className="hover:border-main py-3 px-3 border-2 rounded-lg font-medium text-sm bg-transparent text-white duration-300 ease-in-out hover:text-black hover:bg-white"
          >
            Sign in as Faculty
          </Link>
          <Link
            to={"/login/rep"}
            className="hover:border-main py-3 px-3 border-2 rounded-lg font-medium text-sm bg-transparent text-white duration-300 ease-in-out hover:text-black hover:bg-white"
          >
            Sign in as Representative
          </Link>
        </div>
      </div>
    </>
  );
};
