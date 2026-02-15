import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppStore';

const Preview = () => {
  const { Trade } = useContext(AppContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(false);

  // Find course based on ID
  const course = Trade.find((item) => item.id === parseInt(id));
  if (!course)
    return <p className="text-white text-center mt-20">Course not found!</p>;

  // Enroll button handler
  const handleEnroll = () => alert(`Enrolling in ${course.title}`);

  // Video play handler (15 sec preview)
  const handleVideoPlay = () => {
    setShowVideo(true);
    setTimeout(() => setShowVideo(false), 15000); // 15s auto stop
  };

  return (
    <div className="py-16 px-6 md:px-20 bg-gray-900 text-white min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            {/* Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Courses
            </button>

            {/* Course Title & Details */}
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{course.title}</h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">{course.details}</p>

            {/* Course Tags */}
            <div className="flex flex-wrap gap-4 mb-6">
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm font-medium">{course.level}</span>
              <span className="bg-green-600 px-3 py-1 rounded-full text-sm font-medium">{course.time}</span>
              <span className="bg-purple-600 px-3 py-1 rounded-full text-sm font-medium">Certificate Included</span>
            </div>

            {/* Price & Enroll */}
            <div className="flex items-center gap-4 mb-8">
              <p className="text-3xl font-bold text-yellow-400">{course.price}</p>
              <button
                onClick={handleEnroll}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors duration-200 transform hover:scale-105"
              >
                Enroll Now
              </button>
            </div>
          </div>

          {/* Course Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={course.image}
              alt={course.title}
              className="w-full max-w-md rounded-2xl shadow-2xl object-cover h-80"
            />
          </div>
        </div>

        {/* Course Preview Section */}
        <div className="bg-gray-800 rounded-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Course Preview</h2>

          <div className="bg-black rounded-xl overflow-hidden relative h-100">
            {showVideo ? (
              <>
                {/* Video Placeholder */}
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />

                {/* Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  
                  {/* Left Controls: Prev & Stop */}
                  <div className="flex items-center gap-3">
                    {/* Previous Button */}
                    <button className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>

                    {/* Stop Button */}
                    <button
                      onClick={() => setShowVideo(false)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
                    >
                      <svg xmlns="" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M6 4h3v16H6V4zm5 0h3v16h-3V4z" />

                      </svg>
                    </button>
                    <button className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="flex-1 mx-4 relative h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400"
                      style={{ animation: 'progress 15s linear forwards' }}
                    ></div>
                  </div>

                  {/* Right Controls: Next & Time */}
                  <div className="flex items-center gap-3">
                    {/* Next Button */}

                    {/* Time Counter */}
                    <span className="text-yellow-400 font-bold">15s</span>
                  </div>
                </div>

                {/* CSS Animation */}
                <style jsx>{`
                  @keyframes progress {
                    0% { width: 0%; }
                    100% { width: 100%; }
                  }
                `}</style>
              </>
            ) : (
              <div
                className="w-full h-full cursor-pointer relative flex items-center justify-center"
                onClick={handleVideoPlay}
              >
                <img src={course.image} alt={`${course.title} Preview`} className="w-full h-full object-cover" />

                {/* Play Button */}
                <button className="absolute bg-white rounded-full p-6 hover:scale-110 transform transition-transform">
                  <svg className="w-12 h-12 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* What You'll Learn Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6">What You'll Learn</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Complete understanding of core concepts",
              "Practical real-world projects",
              "Industry best practices",
              "Career development skills",
              "Problem-solving techniques",
              "Portfolio building exercises",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Course Curriculum */}
        <div className="bg-gray-800 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6">Course Curriculum</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((week) => (
              <div key={week} className="bg-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-semibold">Week {week}: Introduction to Core Concepts</h4>
                  <span className="text-gray-400">4 lessons • 2 hours</span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between items-center text-gray-300">
                    <span>Lesson {week}.1: Basic Concepts</span>
                    <span>30 min</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-300">
                    <span>Lesson {week}.2: Practical Examples</span>
                    <span>45 min</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Preview;
