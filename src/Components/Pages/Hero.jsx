import React from "react";
import { hero } from "../../assets/assets";

const Hero = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row bg-[#F5F7FA]  md:h-129 text-center md:text-left  md:justify-center md:items-center gap-20 pt-35 md:pt-20">
        {/* text section  */}
        <div>
          <h1 className="text-3xl md:text-5xl font-semibold my-2 text-gray-600 ">
            Lessons and insights
          </h1>
          <h1 className="text-3xl md:text-5xl font-semibold my-2 text-green-600">
            from 8 years
          </h1>
          <p className="text-md md:text-xs my-2 text-gray-500 p-3 md:p-0">
            Where to grow your business as a photographer: Site or social media?
          </p>
          <button className="bg-green-600 text-white/90 px-8 py-2 hover:scale-103 duration-300 hover:text-white rounded-sm my-4">
            Register
          </button>
        </div>
        {/* img section  */}
        <div className="md:block hidden">
          <img src={hero.computer} alt="" className="h-90 w-90 mx-auto " />
        </div>
      </div>
    </div>
  );
};

export default Hero;
