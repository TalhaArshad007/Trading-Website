import React from "react";
import { NavLink } from "react-router-dom";
import { FaCheckCircle, FaClock, FaUsers } from "react-icons/fa";
import Intro from "./Intro";
import Featured from "./Featured";
import Crousel from "./Crousel";
import Journey from "./Journey";
const Home = () => {
  return (
    <>
      {/* Background Image Section */}
      <div
        className="relative h-156 bg-cover bg-center flex flex-col justify-center items-center text-white px-6 overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-1.2.1&auto=format&fit=crop&q=80')`,
        }}
      >
        {/* Dark Overlay (lg & md only, sm par remove) */}
        <div className="absolute inset-0 bg-black opacity-80 "></div>

        {/* Yellow Glow - Top Right */}
        <div className="absolute top-0 -right-20 w-65 h-65  bg-yellow-400 opacity-30 rounded-full blur-3xl"></div>

        {/* Yellow Glow - Left Center */}
        <div className="absolute -left-20 top-2/3 -translate-y-1/2 w-65 h-65 bg-yellow-400 opacity-30 rounded-full blur-3xl"></div>

        {/* Content */}
        <div className="relative text-center max-w-3xl z-10">
          <h1 className="text-3xl md:text-6xl font-extrabold mb-4">
            <span className="text-yellow-400 drop-shadow-md">
              Master Trading
            </span>{" "}
            <br className="sm:hidden" />
            <span className="text-white">with Simple Strategies</span>
          </h1>

          <p className="text-lg md:text-xl mb-6">
            Learn effective trading techniques explained in simple English . Join thousands of successful traders who started their journey with{" "}
            Dollar Keeper.
          </p>

          {/* Buttons */}
          <div className="flex justify-center space-x-4 mb-8">
            <NavLink
              to="/courses"
              className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-300 transition"
            >
              Browse Course
            </NavLink>
            <NavLink
              to="/about"
              className="px-6 py-2 border-2 border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black font-semibold transition"
            >
              Learn More
            </NavLink>
          </div>

          {/* Details */}
          <div className="flex flex-col md:flex-row justify-center gap-6 text-lg font-medium">
            <div className="flex items-center space-x-2">
              <FaCheckCircle className="text-yellow-400" />
              <span>30-Day Money-Back Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaClock className="text-yellow-400" />
              <span>Lifetime Access</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaUsers className="text-yellow-400" />
              <span>10,000+ Students</span>
            </div>
          </div>
        </div>
      </div>

      {/* Intro Component (ab background ke neeche hoga) */}
     <div>
       <Intro />
       <Featured/>
       <Crousel/>
       <Journey/>
     </div>
    </>
  );
};

export default Home;
