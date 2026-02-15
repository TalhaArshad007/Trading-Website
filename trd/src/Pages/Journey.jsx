import React from 'react'
import Heading from './Heading'
import { Link } from 'react-router-dom'

const Journey = () => {
  return (
    <div className="min-h-screen bg-black text-white py-6 px-4 sm:pt-16 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl py-8 px-4 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6">
            <Heading text="Ready to Start Your" heading="Trading Journey?"/>
          </h1>
          <p className="text-lg sm:text-lg mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Join thousands of successful students who have transformed their financial future with our simple, effective trading education.
          </p>

          {/* Cards Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            
            {/* Card 1 - Basic Membership */}
            <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-blue-500 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Basic Membership</h3>
                <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-4">
                  $199 <span className="text-sm sm:text-lg text-gray-400">/ one-time</span>
                </div>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Access to 10+ beginner courses</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Practice exercises & quizzes</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Trading templates & worksheets</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Forum community access</span>
                </li>
              </ul>

              <Link to="/courses">
                <button className="w-full bg-yellow-400 text-black font-semibold py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-sm sm:text-base cursor-pointer">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Card 2 - Premium Membership */}
            <div className="bg-gradient-to-br rounded-2xl p-6 sm:p-8 border border-white hover:border-purple-300 transition-all duration-300 hover:transform hover:-translate-y-2 relative">
              {/* Popular Badge */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                  MOST POPULAR
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Premium Membership</h3>
                <div className="text-2xl sm:text-3xl font-bold text-purple-300 mb-4">
                  $399 <span className="text-sm sm:text-lg text-gray-300">/ one-time</span>
                </div>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Access to all 30+ courses</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Live trading sessions (weekly)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Trading strategy workbooks</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">One-on-one mentoring session</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm sm:text-base">Private Discord community</span>
                </li>
              </ul>

              <Link to="/courses">
                <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 text-sm sm:text-base cursor-pointer">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Journey
