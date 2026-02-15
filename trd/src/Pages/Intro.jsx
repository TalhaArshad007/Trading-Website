// Intro.jsx
import React, { useContext } from 'react';
import { AppContext } from '../context/AppStore';
import Heading from './Heading';

const Intro = () => {
  const { data } = useContext(AppContext);

  return (
    <section className="py-14 px-6 md:px-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <Heading
          text="Why Choose"
          heading="Dollar Keeper"
        />

        {/* Centered paragraph */}
        <div>
          <p className="text-white text-center max-w-xl mx-auto  ">
            Our platform is designed to make trading education accessible to everyone, regardless of their background or experience level.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {data.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group bg-gray-800 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-start border border-gray-700 hover:border-blue-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
              >
                {/* Icon container */}
                <div className="mb-4 p-4 bg-gradient-to-br to-blue-600 rounded-2xl group-hover:to-blue-500 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="text-md text-white" />
                </div>

                {/* Feature heading */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                  {item.heading}
                </h3>

                {/* Feature description */}
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>

                {/* Hover effect line */}
                <div className="w-0 group-hover:w-12 h-0.5 bg-blue-500 mt-2 transition-all duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Intro;
