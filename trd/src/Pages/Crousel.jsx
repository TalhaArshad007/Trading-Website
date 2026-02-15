import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Carousel() {
  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=256&q=80",
      name: "David Wilson",
      role: "Day Trader",
      quote:
        "The strategies I learned through Dollar Keeper have consistently helped me identify profitable trades. Worth every penny!",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=256&q=80",
      name: "Sarah Johnson",
      role: "Retail Trader",
      quote:
        "Dollar Keeper's courses completely changed my approach to trading. The concepts are explained so simply, even a beginner can master them.",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=256&q=80",
      name: "Michael Chen",
      role: "Software Engineer",
      quote:
        "I tried many trading courses before, but they were too complicated. Dollar Keeper breaks everything into simple, actionable steps.",
    },
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timeoutRef = useRef(null);

  // Reset timer when index or paused state changes
  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    
    if (!paused) {
      timeoutRef.current = setTimeout(
        () => setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1)),
        3000
      );
    }

    return () => resetTimeout();
  }, [index, paused, slides.length]);

  const goToNext = () => {
    setIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  };

  const goToPrevious = () => {
    setIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const goToSlide = (slideIndex) => {
    setIndex(slideIndex);
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="w-full py-10 max-w-[1400px] mx-auto text-white">
        <div className="max-w-5xl mx-auto px-4">
          {/* Heading */}
          <h2 className="text-4xl text-center font-bold mb-4 bg-clip-text text-yellow-400 bg-gradient-to-r from-yellow-400">
            Success Stories
          </h2>
          <p className="text-gray-400 mb-12 text-center">
            See how real traders improved their journey with proven strategies.
          </p>

          {/* Main Carousel Container */}
          <div className="relative">
            {/* Carousel Content */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative overflow-hidden mx-4 md:mx-16 rounded-3xl border border-gray-700/40 shadow-lg bg-gray-800/30"
            >
              {/* Slide Content */}
              <div className="min-h-[260px] flex items-center justify-start p-6 md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slides[index].id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full"
                  >
                    <img
                      src={slides[index].image}
                      alt={slides[index].name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-gray-700 shadow-lg flex-shrink-0"
                    />
                    <div className="text-center sm:text-left w-full">
                      <h4 className="font-semibold text-white text-xl mb-1">
                        {slides[index].name}
                      </h4>
                      <p className="text-blue-400 mb-3">{slides[index].role}</p>
                      <p className="italic text-lg text-gray-200 leading-relaxed">
                        "{slides[index].quote}"
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToSlide(i)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      i === index 
                        ? "bg-blue-500 scale-110" 
                        : "bg-gray-500 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Left Arrow - Outside the carousel */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-2 md:left-8 z-20">
              <button
                onClick={goToPrevious}
                className="p-3 md:p-4 rounded-full hover:bg-black/70 text-white bg-gray-800/90 shadow-xl transition-all duration-200 hover:scale-110 border border-gray-600"
                aria-label="Previous slide"
              >
                <FaArrowLeft size={20} className="md:w-6 md:h-6" />
              </button>
            </div>

            {/* Right Arrow - Outside the carousel */}
            <div className="absolute top-1/2 -translate-y-1/2 -right-2 md:right-8 z-20">
              <button
                onClick={goToNext}
                className="p-3 md:p-4 rounded-full hover:bg-black/70 text-white bg-gray-800/90 shadow-xl transition-all duration-200 hover:scale-110 border border-gray-600"
                aria-label="Next slide"
              >
                <FaArrowRight size={20} className="md:w-6 md:h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}