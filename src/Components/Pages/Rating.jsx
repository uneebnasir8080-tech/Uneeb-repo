import React from "react";
import { rating } from "../../assets/assets";

const Rating = () => {
  return (
    <div className="bg-gray-100 px-8 md:px-2" id="pricing">
      <div className="grid sm:grid-cols-1 md:grid-cols-2 place-items-center ">
        {/* headins */}
        <div className="flex flex-col gap-1 md:my-8 my-15">
          <h1 className="text-3xl font-semibold text-black/80">
            Helping a local
          </h1>
          <h1 className="text-3xl font-semibold text-green-600">
            business reinvent itself
          </h1>
          <p className="text-md md:text-sm text-gray-800">
            We reached here with your hard work and dedication
          </p>
        </div>

        {/* ratings */}
        <div className="grid grid-cols-2   md:gap-10 gap-5 my-10">
          {rating.map((data) => (
            <div key={data.id}>
              <div className="flex gap-3">
                <img src={data.img} alt="img" className="h-12" />
                <div>
                  <p className="text-2xl font-bold text-black/70">
                    {data.rates}
                  </p>
                  <p className="text-sm text-gray-500">{data.msg}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rating;
