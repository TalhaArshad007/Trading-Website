import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppStore';
import { Link, Links, useNavigate } from 'react-router-dom';

const Courses = () => {
  const { Trade } = useContext(AppContext);
  const navigate = useNavigate();

  // States for filters
  const [dropdownLevel, setDropdownLevel] = useState("");
  const [checkboxLevel, setCheckboxLevel] = useState("");
  const [sortOption, setSortOption] = useState("Most Popular");
  const [searchQuery, setSearchQuery] = useState("");

  // Reset all filters
  const resetFilters = () => {
    setDropdownLevel("");
    setCheckboxLevel("");
    setSearchQuery("");
    setSortOption("Most Popular");
  };

  // Filter courses
  const filteredCourses = Trade.filter((course) => {
    const matchDropdown = dropdownLevel ? course.level === dropdownLevel : true;
    const matchCheckbox = checkboxLevel ? course.level === checkboxLevel : true;
    const matchSearch = searchQuery
      ? course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (course.details && course.details.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;

    return matchDropdown && matchCheckbox && matchSearch;
  });

  // Sort courses
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortOption === "Most Popular") {
      return (b.students || 0) - (a.students || 0);
    } else if (sortOption === "Newest First") {
      return new Date(b.date) - new Date(a.date);
    } else if (sortOption === "Price: Low to High") {
      return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
    } else if (sortOption === "Price: High to Low") {
      return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
    }
    return 0;
  });

  // Navigation handlers
  const handlePreview = (id) => navigate(`/preview/${id}`);
  const handleDetails = (id) => navigate(`/course/${id}`);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Header Section */}
      <div className="px-6 md:px-20 pt-12 pb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mt-12 text-yellow-400 mb-4">
          Explore Our Courses
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Master new skills with our comprehensive curriculum designed for all experience levels. Start your learning journey today.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row px-6 md:px-20 pb-16">

        {/* Left sidebar - Filters */}
        <div className="w-full lg:w-1/4 mb-8 lg:mb-0 lg:pr-8">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 sticky top-6">

            {/* Search Filter */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-yellow-400 mb-3">🔍 Search Courses</h3>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title or description..."
                  className="w-full bg-gray-700/50 text-white px-4 py-3 pr-10 rounded-xl border border-gray-600 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Dropdown Filter */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-yellow-400 mb-3">🎯 Filter by Level</h3>
              <select
                value={dropdownLevel}
                onChange={(e) => setDropdownLevel(e.target.value)}
                className="w-full bg-gray-700/50 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-200"
              >
                <option value="">All Levels</option>
                <option value="Begginer">Begginer</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            {/* Checkbox Filter */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-yellow-400 mb-3">📊 Quick Filters</h3>
              <div className="space-y-3">
                {["Begginer", "Intermediate", "Advanced"].map((level) => (
                  <label key={level} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 cursor-pointer transition-colors duration-200">
                    <input
                      type="checkbox"
                      checked={checkboxLevel === level}
                      onChange={() =>
                        setCheckboxLevel(checkboxLevel === level ? "" : level)
                      }
                      className="w-4 h-4 accent-yellow-400 rounded focus:ring-2 focus:ring-yellow-400"
                    />
                    <span className="text-gray-200 font-medium">{level}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Reset Filters Button */}
            <div className="mb-6">
              <button
                onClick={resetFilters}
                className="w-full bg-gray-700/50 text-white px-4 py-3 rounded-xl border border-gray-600 hover:bg-gray-600/50 hover:border-gray-500 transition-all duration-200 font-medium flex items-center justify-center"
              >
                <span className="mr-2">🔄</span> Reset All Filters
              </button>
            </div>

            {/* Results Count */}
            <div className="mt-6 pt-6 border-t border-gray-700/50">
              <p className="text-gray-400 text-sm">
                Showing <span className="text-yellow-400 font-semibold">{sortedCourses.length}</span> of{' '}
                <span className="text-yellow-400 font-semibold">{Trade.length}</span> courses
              </p>
            </div>
          </div>
        </div>

        {/* Right side: Courses Grid */}
        <div className="w-full lg:w-3/4">

          {/* Sort Options */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Available Courses <span className="text-yellow-400 ml-2">({sortedCourses.length})</span>
              </h2>
            </div>

            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Sort by:</span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="bg-gray-700/50 text-white px-3 py-2 rounded-lg border border-gray-600 text-sm focus:border-yellow-400"
              >
                <option>Most Popular</option>
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Courses Grid */}
          {sortedCourses.length === 0 ? (
            <div className="text-center py-16 bg-gray-800/30 rounded-2xl border border-gray-700/50">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-300 mb-2">No courses found</h3>
              <p className="text-gray-400 max-w-md mx-auto">
                Try adjusting your filters to see more results, or browse our full course catalog.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-200"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedCourses.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col h-full bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-yellow-400/30 hover:transform hover:scale-[1.02] transition-all duration-300 group"
                >
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.level === 'Begginer' ? 'bg-green-500 text-black' :
                          item.level === 'Intermediate' ? 'bg-red-500 text-black' :
                            'bg-yellow-400 text-black'
                        }`}>
                        {item.level}
                      </span>

                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex-grow space-y-3">
                      <h5 className="text-lg font-bold text-white group-hover:text-yellow-400 transition-colors duration-200 line-clamp-2">
                        {item.title}
                      </h5>
                      <p className="text-gray-400 text-sm line-clamp-2">{item.details}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4 text-gray-400">
                          <span>⏱️ {item.time}</span>
                          <span>👥 {item.students || '100+'} students</span>
                        </div>
                        <span className="text-yellow-400 font-bold text-lg">{item.price}</span>
                      </div>
                    </div>

                    {/* Buttons always bottom */}
                    <div className="flex gap-3 pt-4 mt-auto ">
                      <button
                        onClick={() => handlePreview(item.id)}
                        className="w-1/2 bg-gray-700/50 text-white cursor-pointer px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-600/50 border border-gray-600 transition-all duration-200"
                      >
                        Preview
                      </button>
                     <button
  className="w-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2.5 rounded-xl text-sm font-semibold hover:from-yellow-300 hover:to-orange-400 transition-all duration-200 shadow-lg shadow-yellow-400/20"
>
  <Link to="/signup" className="block w-full h-full">
    Enroll Now
  </Link>
</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Courses;
