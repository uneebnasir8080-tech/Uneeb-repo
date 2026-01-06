import React, { useState } from "react";
import { nav } from "../assets/assets";
import { FaArrowRight, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuShow, setmenuShow] = useState(false);
  return (
    <div >
      <nav className="fixed right-0 left-0 bg-white z-10">
        <div className="flex justify-between">
          {/* logo */}
          <div className="pl-15  p-6">
            <a href="/">
              <img src={nav.navLogo} alt="logo" className="h-6 w-28" />
            </a>
          </div>
          {/* items  */}
          <div className=" hidden md:block lg:block">
            <div className="pr-15 flex">
              <ul className="flex   p-6 font-semibold text-lg text-gray-600 cursor-pointer">
                <a href="/">
                  {" "}
                  <li className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5">
                    Home
                  </li>
                </a>
                <a href="#banner">
                  <li className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 sm:mr-5">
                    Features
                  </li>
                </a>
                <a href="#community">
                  <li className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5">
                    Community
                  </li>
                </a>
                <a href="#blog">
                  <li className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5">
                    Blog
                  </li>
                </a>
                <a href="#pricing">
                  <li className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5">
                    Pricing
                  </li>
                </a>
              </ul>
              <a
                href="register"
                className="bg-green-500 p-2 lg:p-3 my-4 flex text-white/90 rounded-sm font-semibold hover:scale-104 duration-400 hover:text-white "
              >
                Register  <span >  Now</span>
                <FaArrowRight className="mt-1 mx-3 " />
              </a>
            </div>
          </div>
          {/* mobile menu  */}
          {/* bars */}
          <div className="md:hidden p-6 ">
            {menuShow ? (
              <FaTimes
                onClick={() => {
                  setmenuShow(!menuShow);
                }}
                className="text-2xl cursor-pointer"
              />
            ) : (
              <FaBars
                onClick={() => {
                  setmenuShow(!menuShow);
                }}
                className="text-2xl cursor-pointer"
              />
            )}
          </div>
        </div>
        {/* mobile items  */}
        {menuShow && (
          <div>
            {/* items  */}
            <div className=" md:hidden">
              <div className="flex flex-col">
                <ul className="flex  flex-col items-center p-6 font-semibold text-lg text-gray-600 cursor-pointer gap-3">
                  <a href="/">
                    {" "}
                    <li
                      className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5"
                      onClick={() => {
                        setmenuShow(!menuShow);
                      }}
                    >
                      Home
                    </li>
                  </a>
                  <a href="feature">
                    <li
                      className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 sm:mr-5"
                      onClick={() => {
                        setmenuShow(!menuShow);
                      }}
                    >
                      Features
                    </li>
                  </a>
                  <a href="community">
                    <li
                      className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5"
                      onClick={() => {
                        setmenuShow(!menuShow);
                      }}
                    >
                      Community
                    </li>
                  </a>
                  <a href="blog">
                    <li
                      className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5"
                      onClick={() => {
                        setmenuShow(!menuShow);
                      }}
                    >
                      Blog
                    </li>
                  </a>
                  <a href="#">
                    <li
                      className="hover:scale-102 hover:text-gray-900 duration-300 lg:mr-10 md:mr-5"
                      onClick={() => {
                        setmenuShow(!menuShow);
                      }}
                    >
                      Pricing
                    </li>
                  </a>
                </ul>
                <a
                  href="#"
                  className="bg-green-500 p-3 w-80 mx-auto  my-3 flex text-white/90 items-center  justify-center rounded-sm font-semibold hover:scale-104 duration-400 hover:text-white"
                  onClick={() => {
                    setmenuShow(!menuShow);
                  }}
                >
                  Register Now
                  <FaArrowRight className="mt-1 mx-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
