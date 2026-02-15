import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Section */}
      <div className="text-center py-32 px-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-4">About Our Trading Platform</h1>
        <p className="text-base sm:text-lg max-w-2xl mx-auto">
          We provide innovative and secure trading solutions for all types of investors.
        </p>
      </div>

      {/* Mission Section */}
      <div className="pb-16 px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <img
            src="https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Trading Platform"
            className="rounded-lg shadow-lg w-full h-60 sm:h-80 md:h-80 object-cover"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-semibold text-yellow-400 mb-4">Our Mission</h2>
          <p className="text-base sm:text-lg">
            Our mission is to empower traders with advanced tools and resources to maximize their profits while minimizing risks. We focus on transparency, speed, and reliability.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 px-4 bg-gray-900">
        <h2 className="text-2xl sm:text-3xl font-semibold text-yellow-400 text-center mb-12">What We Offer</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            { icon: '⚡', title: 'Real-Time Trading', desc: 'Access live markets and execute trades with lightning speed and accuracy.' },
            { icon: '📊', title: 'Expert Insights', desc: 'Get guidance and strategies from industry experts to make smarter decisions.' },
            { icon: '🔒', title: 'Secure Platform', desc: 'Trade with confidence knowing your assets are protected with top-tier security.' },
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">{item.icon}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2 text-center">{item.title}</h3>
              <p className="text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-yellow-400 text-center mb-12">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600', name: 'John Doe', role: 'Founder & CEO', exp: '15+ years of trading experience' },
            { img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600', name: 'Jane Smith', role: 'Head of Trading', exp: 'Former Wall Street analyst' },
            { img: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600', name: 'Michael Lee', role: 'Lead Analyst', exp: 'Market research specialist' },
          ].map((member, idx) => (
            <div key={idx} className="text-center bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg border-4 border-yellow-400"
              />
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">{member.name}</h3>
              <p className="text-gray-300 mb-2">{member.role}</p>
              <p className="text-sm text-gray-400">{member.exp}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: '50K+', label: 'Active Traders' },
            { value: '$2B+', label: 'Volume Traded' },
            { value: '99.9%', label: 'Uptime' },
            { value: '24/7', label: 'Support' },
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="text-3xl sm:text-4xl font-bold text-yellow-400 mb-2">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 px-4 bg-black text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-yellow-400 mb-4">Join Us Today</h2>
        <p className="mb-8 text-base sm:text-lg max-w-2xl mx-auto">
          Start your trading journey with us and experience a professional and secure platform designed for success.
        </p>
        <Link
          to="/courses"
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition duration-300 inline-block mx-2 mb-2 sm:mb-0"
        >
          Get Started
        </Link>
        <Link
          to="/contact"
          className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition duration-300 inline-block mx-2"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
};

export default About;
