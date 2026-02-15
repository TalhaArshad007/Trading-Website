import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-yellow-400 mb-4 mt-14">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have questions about trading, investments, or our platform? Get in touch with our team. 
            We're here to help you navigate the markets with confidence.
          </p>
        </div>

        {/* Contact Info Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-gray-900 p-6 rounded-lg shadow-md border border-gray-800">
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">Email Us</h3>
            <p className="text-gray-200">support@tradingwebsite.com</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg shadow-md border border-gray-800">
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">Call Us</h3>
            <p className="text-gray-200">+1 (555) 123-4567</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg shadow-md border border-gray-800">
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">Visit Us</h3>
            <p className="text-gray-200">
              123 Trading Street<br />
              Financial District, NYC 10001
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-900 rounded-lg shadow-lg border border-gray-800 p-8">
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-200 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition duration-200"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-200 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition duration-200"
                placeholder="Enter your email address"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-200 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition duration-200 resize-vertical"
                placeholder="Tell us about your inquiry..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-yellow-400 text-black py-3 px-6 rounded-md font-semibold hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 transition duration-200 shadow-md"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
