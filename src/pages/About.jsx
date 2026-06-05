

import React from "react";
import { aboutData } from "../data/aboutData";

const About = () => {
  return (
    <div className="w-full px-4 py-6">

      {/* HERO SECTION */}
      <section className="relative h-[60vh] bg-white group">

        <img
          src={aboutData.hero.image}
          alt={aboutData.hero.title}
          className="w-full h-full object-cover shadow-lg rounded-2xl"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-2xl">

          <div className="text-center text-white px-4 w-1/2">

            <h1 className="text-5xl md:text-7xl font-bold">
              {aboutData.hero.title}
            </h1>

            <p className="mt-5 text-lg md:text-2xl text-gray-200 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
              {aboutData.hero.subtitle}
            </p>

          </div>

        </div>

      </section>

      {/* ABOUT SECTIONS */}
      {aboutData.sections.map((item) => (
        <section
          key={item.id}
          className={`py-16 mt-6 px-4 ${item.bgColor}`}
        >

          <div
            className={`max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center ${
              item.reverse ? "md:flex-row-reverse" : ""
            }`}
          >

            {/* IMAGE */}
            <div className={`${item.reverse ? "md:order-2" : ""}`}>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
              />
            </div>

            {/* CONTENT */}
            <div
              className={`flex flex-col justify-center ${
                item.textColor
              }`}
            >

              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                {item.title}
              </h2>

              <p className="mt-6 text-lg leading-8">
                {item.description}
              </p>

              <button className="mt-8 w-fit border border-current px-8 py-3 rounded-full hover:bg-black hover:text-white transition duration-300">
                {item.buttonText}
              </button>

            </div>

          </div>

        </section>
      ))}

      {/* WHY CHOOSE US */}
      <section className="py-16 px-4 bg-white">

        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-bold">
            Why Choose Us
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            We make every occasion special with fresh flowers and reliable service.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

            {aboutData.whyChooseUs.map((item) => (
              <div
                key={item.id}
                className="bg-pink-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >

                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

    </div>
  );
};

export default About;