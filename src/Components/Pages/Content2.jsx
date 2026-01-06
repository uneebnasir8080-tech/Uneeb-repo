import React from "react";
import { content2 } from "../../assets/assets";

const Content2 = () => {
  return (
    <div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 my-10 place-items-center">
        {/* img section  */}
        <div>
          <img src={content2.img} alt="img" className="h-110 my-15" />
        </div>
        {/* content  */}
        <div className="flex flex-col gap-5 px-10 md:px-18 ">
          <h1 className="text-3xl md:text-4xl font-semibold text-black/80">
            {content2.title}
          </h1>
          <p className="text-md md:text-sm  text-gray-600">{content2.description}</p>
          <button className="bg-green-600 text-white/80 font-semibold px-8 py-2 w-50 rounded-sm cursor-pointer hover:scale-103 duration-200 hover:text-white">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Content2;
