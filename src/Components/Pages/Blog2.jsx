import React from "react";
import { blog } from "../../assets/assets";
// import blog1 from "../../assets/image 18.png";
import { FaArrowRight } from "react-icons/fa";
// import { FaArrowRight } from "react-icons/fa";

const Blog2 = () => {
  return (
    <div id="blog">
      <div className="my-22 " >
        {/* heading */}
        <div className="text-center my-8 px-5 md:px-2">
          <h1 className="text-3xl font-semibold text-black/90 my-3">
            Caring is the new marketing
          </h1>
          <p className="max-w-150 mx-auto text-md md:text-sm text-gray-700">
            The Nextcent blog is the best place to read about the latest
            membership insights, trends and more. See who's joining the
            community, read about how our community are increasing their
            membership income and lot's more.​
          </p>
        </div>
        {/* blogss */}
        <div className="grid lg:grid-cols-3 gap-2 mx-4 md:grid-cols-1 place-items-center ">
          {blog.map((data) => (
            <div key={data.id} className="mx-3">
              {/* img */}
              <div
                className="bg-[url('/src/assets/image%2020.png')] lg:w-90 md:w-130 sm:w-130 -z-10  mb-15 relative  h-70 bg-cover bg-no-repeat bg-center rounded-lg pt-50 lg:my-1 md:my-10
                    justify-center"
              >
                <div className="h-auto lg:w-60 md:w-80 sm:w-80 text-center bg-[#F5F7FA] text-gray-600 p-5 rounded-sm mx-auto  ">
                  <h1>{data.title}</h1>
                  <button className="flex mx-auto items-center gap-1 my-2 text-green-600 font-semibold cursor-pointer">
                    {data.btn} <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog2;
