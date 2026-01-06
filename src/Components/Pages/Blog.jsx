import React from "react";
import { blog } from "../../assets/assets";
import { FaArrowRight } from "react-icons/fa";

const Blog = () => {
  return (
    <div>
      <div className="my-15">
        {/* heading */}
        <div className="text-center my-8">
          <h1 className="text-3xl font-semibold text-black/90 my-3">
            Caring is the new marketing
          </h1>
          <p className="max-w-150 mx-auto text-sm text-gray-700">
            The Nextcent blog is the best place to read about the latest
            membership insights, trends and more. See who's joining the
            community, read about how our community are increasing their
            membership income and lot's more.​
          </p>
        </div>
        {/* blogss */}
        <div className="grid lg:grid-cols-3 md:grid-cols-1 ">
          {blog.map((data) => (
            <div
              key={data.id}
              className="flex flex-col items-center text-center"
            >
              <div className="absolute my-6">
                <img src={data.img} alt="img" className="h-70 " />
              </div>
              <div  className=" flex flex-col z-1 bg-[#F5F7FA] text-[#717171] font-semibold mt-50 w-65 rounded-md text- p-4">
                <p className="mt-3 mb-4">{data.title}</p>

                <button className="text-green-600 cursor-pointer flex gap-2 items-center mx-auto">
                  {data.btn} <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
