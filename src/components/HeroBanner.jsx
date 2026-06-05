import React from "react";
import { heroBanners } from "../data/heroBanners";

const HeroBanner = () => {
  return (
    <section className="w-full bg-blue-20">
      
      <div className="max-w-8xl mx-auto py-4">

        <div className="grid grid-cols-1 gap-6">
 
          {heroBanners.filter(banner => banner.section === "birthday").map((banner) => (
            <div
              key={banner.id}
              className="relative rounded-2xl overflow-hidden"
            >

              {/* IMAGE */}
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-[300px] md:h-[500px] object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end">

                <div className="text-white px-6 md:px-16 max-w-xl ">

                  <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    {banner.title}
                  </h1>

                  <p className="mt-4 text-lg md:text-xl">
                    {banner.subtitle}
                  </p>

                  <button className="mt-6 bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-full text-white font-semibold transition">
                    {banner.buttonText}
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default HeroBanner;