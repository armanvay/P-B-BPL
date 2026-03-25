import React from 'react';

const Email = () => {
    return (
      <div className="mt-20 relative -mb-20">
        {/* Newsletter Section */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-100 to-orange-200 p-10 rounded-2xl text-center shadow-md">
            <h2 className="text-2xl font-bold mb-2">
              Subscribe to our Newsletter
            </h2>
            <p className="text-gray-600 mb-6">
              Get the latest updates and news right in your inbox!
            </p>

            <div className="flex flex-col md:flex-row justify-center items-center gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg border w-64"
              />
              <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

       
      </div>
    );
};

export default Email;