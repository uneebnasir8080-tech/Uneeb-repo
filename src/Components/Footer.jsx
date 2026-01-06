import React from "react";
import { footer1 } from "../assets/assets";
import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#263238] py-15 px-4 md:px-1">
      <div className="grid grid-cols-2 lg:grid-cols-3 place-items-center">
        {/* first column */}
        <div className="flex flex-col gap-7">
          {/* logo */}
          <div>
            <img src={footer1.footer} alt="logo" className="h-6" />
          </div>
          <div className="tex-md md:text-sm text-white/50">
            <p>Copyright © 2020 Landify UI Kit.</p>
            <p>All rights reserved</p>
          </div>
          <div className="flex gap-3 text-xl text-white/80">
            <a href="">
              {" "}
              <FaInstagram />
            </a>
            <a href="">
              {" "}
              <FaTwitter />
            </a>
            <a href="">
              {" "}
              <FaYoutube />
            </a>
          </div>
        </div>
        {/* second column  */}
        <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-15">
          <div>
            <h1 className="font-semibold text-2xl md:text-lg my-3 text-white">
              Company
            </h1>
            <ul className="text-white/60 text-md md:text-sm flex flex-col gap-2">
              <li>About Us</li>
              <li>Blog</li>
              <li>Contact Us</li>
              <li>Pricing</li>
              <li>Testimonials</li>
            </ul>
          </div>
          <div className="hidden lg:block">
            <h1 className="font-semibold text-lg my-3 text-white">Support</h1>
            <ul className="text-white/60 text-sm flex flex-col gap-2">
              <li>Help Center</li>
              <li>Terms of service</li>
              <li>Privacy</li>
              <li>Legal Policy</li>
              <li>Status</li>
            </ul>
          </div>
        </div>
        {/* third column  */}
        <div className="flex flex-col gap-4 lg:block hidden">
          <h1 className="text-xl font-semibold text-white my-4">
            Stay up to date
          </h1>
          <input
            type="Email"
            placeholder="Your email address"
            id="email"
            className="bg-gray-600 text-white rounded-lg text-sm py-2 w-60 px-1"
          />
        </div>
      </div>
    </div>
  );
};

export default Footer;
