"use client";

import React, { useState } from 'react';
import { Facebook, Instagram, Youtube, Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    consent: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <footer className="bg-gradient-to-b from-neutral-800 to-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Left Section - Company Info */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Logo and Company Name */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                <div className="text-purple-900 font-bold text-xl">🌳</div>
              </div>
              <div className="text-2xl font-bold tracking-wide text-yellow-400">EPG</div>
            </div>

            {/* Registered Address */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-200">REGISTERED ADDRESS</h3>
              <p className="text-gray-300 leading-relaxed">
                Office 302, Kshitij Building, Opp Azad Nagar Metro Station,<br />
                Veera Desai Road, Andheri West, Mumbai, Maharashtra –<br />
                400058
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-200">SOCIAL MEDIA</h3>
              <div className="flex space-x-3">
                <button className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Facebook className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Instagram className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Youtube className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Download App */}
           
          </div>

          {/* Middle Section - Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-semibold mb-6 text-gray-200">QUICK LINK</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline">
                  Channel Partner
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Right Section - Contact Form */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-semibold mb-6 text-gray-200">GET IN TOUCH NOW</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                    <span className="text-white text-lg">🇮🇳</span>
                    <span className="text-gray-400">+</span>
                  </div>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile No."
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full pl-16 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="consent"
                  id="consent"
                  checked={formData.consent}
                  onChange={handleInputChange}
                  className="mt-1 w-4 h-4 bg-white/10 border border-white/20 rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="consent" className="text-sm text-gray-300 leading-relaxed">
                  I consent to receiving RCS, WhatsApp, Email or SMS from Company Name & I have reviewed and agree to 
                  <a href="#" className="text-blue-400 hover:underline ml-1">Terms & Condition</a>, and 
                  <a href="#" className="text-blue-400 hover:underline ml-1">Privacy Policy</a>.
                </label>
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">
            Copyright © 2025 EPG | All rights reserved.
          </p>
        </div>
      </div>

      {/* Chat Widget */}
      
    </footer>
  );
};

export default Footer;
