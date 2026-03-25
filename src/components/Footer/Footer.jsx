import React from 'react';
import logo from '../../assets/logo.png'

const Footer = () => {
    return (
        <div>
             {/* Footer Section */}
        <div className="bg-[#060b1a] text-white mt-[-60px] pt-24 pb-6  font-bold">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10 text-sm">
            {/* About */}
            <div>
              <h3 className="font-semibold mb-2">About Us</h3>
              <p className="text-gray-400">
                We are a passionate team dedicated to providing the best
                services to our customers.
              </p>
            </div>

            {/* Logo (alt only) */}
            <div className="flex justify-center items-center">
              <img src={logo} alt="cricket logo" />
            </div>

            {/* Subscribe */}
            <div>
              <h3 className="font-semibold mb-2">Subscribe</h3>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-3 py-2 text-white rounded-l-lg text-black w-full"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-r-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="text-center text-gray-500 mt-10 text-xs">
            @2024 Your Company All Rights Reserved.
          </div>
        </div>
        </div>
    );
};

export default Footer;