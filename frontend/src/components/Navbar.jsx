import React, { useState } from "react";
import { PiBooks } from "react-icons/pi";
import { FaGripLines } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <>
      <nav className="relative z-50 bg-zinc-800 text-white px-8 py-3 flex justify-between items-center">
        <div className="text-2xl font-semibold flex items-center">
          <PiBooks className="mx-2 text-4xl" />
          <p>BookHeaven</p>
        </div>
        <div className="md:flex block items-center gap-4 ">
          {/*Menu Items*/}
          <div className="hidden md:flex gap-4 ">
            <Link
              to={"/"}
              className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
            >
              Home
            </Link>
            <Link
              to={"/allBooks"}
              className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
            >
              All Books
            </Link>
            {isLoggedIn && role != "admin" && (
              <>
                <Link
                  to={"/cart"}
                  className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
                >
                  Cart
                </Link>
                <Link
                  to={"/profile"}
                  className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
                >
                  Profile
                </Link>
              </>
            )}
            {isLoggedIn && role === "admin" && (
              <Link
                to={"/profile"}
                className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
              >
                Admin Profile
              </Link>
            )}
          </div>
          {/*Buttons*/}
          {!isLoggedIn && (
            <div className="hidden md:flex gap-4 ">
              <Link
                to={"/login"}
                className="border-blue-600 border-[1px] rounded px-5 py-1 hover:bg-white hover:text-black transition-all hover:scale-110 duration-300 cursor-pointer"
              >
                Login
              </Link>
              <Link
                to={"/signup"}
                className="border-blue-600 border-[1px] rounded py-1 px-5 bg-cyan-500 text-black  hover:bg-white hover:text-black hover:scale-110 transition-all duration-300 cursor-pointer"
              >
                Sign Up
              </Link>
            </div>
          )}
          <button className="text-2xl md:hidden hover:text-zinc-400">
            {!mobileNav && (
              <FaGripLines onClick={() => setMobileNav(!mobileNav)} />
            )}
            {mobileNav && <ImCross onClick={() => setMobileNav(!mobileNav)} />}
          </button>
        </div>
      </nav>
      {/*Moblie Navbar */}
      {mobileNav && (
        <div className="h-screen bg-zinc-800 absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-around">
          <div className="flex flex-col gap-y-8 text-4xl font-semibold text-white">
            <Link
              to={"/"}
              onClick={() => {
                setMobileNav(!mobileNav);
              }}
              className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
            >
              Home
            </Link>
            <Link
              to={"/allBooks"}
              onClick={() => {
                setMobileNav(!mobileNav);
              }}
              className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
            >
              All Books
            </Link>
            {isLoggedIn && role != "admin" && (
              <>
                <Link
                  to={"/cart"}
                  onClick={() => {
                setMobileNav(!mobileNav);
              }}
                  className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
                >
                  Cart
                </Link>
                <Link
                  to={"/profile"}
                  onClick={() => {
                setMobileNav(!mobileNav);
              }}
                  className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
                >
                  Profile
                </Link>
              </>
            )}
            {isLoggedIn && role === "admin" && (
              <Link
                to={"/profile"}
                onClick={() => {
                setMobileNav(!mobileNav);
              }}
                className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
              >
                Admin Profile
              </Link>
            )}
            {!isLoggedIn && (
              <>
                <Link
                  to={"/login"}
                  onClick={() => {
                    setMobileNav(!mobileNav);
                  }}
                  className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
                >
                  Login
                </Link>
                <Link
                  to={"/signup"}
                  onClick={() => {
                    setMobileNav(!mobileNav);
                  }}
                  className="hover:text-blue-600 transition-all transform-3d duration-300 cursor-pointer hover:scale-110 hover:underline"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
