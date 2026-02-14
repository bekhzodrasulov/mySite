import React from "react";
import Burger from "../assets/burger.png";
import Salad from "../assets/Salad.jfif";

const IntroSection = () => {
  return (
    <section className="container mx-auto px-6 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center gap-12">
        
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#4db6ac] leading-tight">
            The home of <br className="hidden md:block" /> 
            <span className="text-gray-900">fresh products</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-lg mx-auto md:mx-0">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry. It has been the industry's standard since the 1500s.
          </p>
          <button className="bg-[#4db6ac] hover:bg-[#3d938a] text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg">
            Learn More
          </button>
        </div>

        <div className="flex-1 relative w-full max-w-md md:max-w-none">
          <div className="absolute -top-4 -left-4 bg-[#4db6ac] text-white p-4 rounded-2xl shadow-xl z-20 animate-bounce">
            <svg xmlns="http://www.w3.org" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748z" />
            </svg>
          </div>

          <div className="relative overflow-hidden rounded-[40px] shadow-2xl">
            <img
              src={Burger}
              alt="Main Fresh Food"
              className="w-full h-auto object-cover transform hover:scale-105 transition-duration-500"
            />
          </div>

          <img
            src={Salad}
            alt="Small Salad"
            className="absolute -bottom-10 -right-6 w-1/2 md:w-2/5 rounded-3xl border-8 border-white shadow-2xl z-10 hidden sm:block"
          />
        </div>

      </div>
    </section>
  );
};

export default IntroSection;
