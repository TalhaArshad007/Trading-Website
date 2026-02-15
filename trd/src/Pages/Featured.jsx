import React, { useContext } from 'react';
import { AppContext } from '../context/AppStore';
import { useNavigate } from 'react-router-dom';

const Featured = () => {
  const { Trade } = useContext(AppContext);
  const navigate = useNavigate();

  // Navigation functions
  const handlePreview = (id) => navigate(`/preview/${id}`);
  const handleDetails = () => navigate('/about');   // ✅ Fixed for About page
  const handleAllCourses = () => navigate('/courses');

  return (
    <section className="py-16 px-6 md:px-20 bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Heading */}
      <div className="flex flex-col lg:flex-row items-center justify-between mb-16">
        <div className="mb-6 lg:mb-0 text-center lg:text-left">
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Featured <span className="text-yellow-400">Courses</span>
          </h2>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Master the markets with our most popular and highly-rated trading courses
          </p>
        </div>
        <button
          onClick={handleAllCourses}
          className="group cursor-pointer relative bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-500/25"
        >
          View All Courses
          <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {Trade.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="group bg-gray-900 rounded-xl overflow-hidden shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-700 hover:border-yellow-400/30"
          >
            {/* Image with hover buttons */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Level tag */}
              <span
                className={`absolute top-4 right-4 ${
                  item.level === 'Advanced'
                    ? 'bg-red-500'
                    : item.level === 'Intermediate'
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
                } text-black text-sm font-bold px-4 py-2 rounded-full shadow-lg`}
              >
                {item.level}
              </span>

              {/* Hover buttons (desktop) */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => handlePreview(item.id)}
                  className="flex-1 bg-white/90 cursor-pointer text-black px-4 py-2 rounded-lg font-semibold text-sm hover:bg-white transition-colors text-center"
                >
                  Preview
                </button>
                <button
                  onClick={handleDetails}
                  className="flex-1 bg-yellow-400 cursor-pointer text-black px-4 py-2 rounded-lg font-semibold text-sm hover:bg-yellow-300 transition-colors text-center"
                >
                  Details
                </button>
              </div>
            </div>

            {/* Course details */}
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-yellow-400 group-hover:text-white transition-colors duration-300 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
                {item.details}
              </p>

              {/* Info section */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div className="flex items-center space-x-2 text-gray-400">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-sm font-medium">{item.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400 font-bold text-lg">{item.price}</span>
                </div>
              </div>

              {/* Mobile buttons */}
              <div className="flex space-x-2 pt-2 lg:hidden">
                <button
                  onClick={() => handlePreview(item.id)}
                  className="flex-1 bg-gray-700 text-white cursor-pointer px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-600 transition-colors text-center border border-gray-600"
                >
                  Preview
                </button>
                <button
                  onClick={handleDetails}
                  className="flex-1 bg-yellow-400 text-black cursor-pointer px-4 py-2 rounded-lg font-semibold text-sm hover:bg-yellow-300 transition-colors text-center"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;
