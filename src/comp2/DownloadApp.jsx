import React from "react";
import { BiLogoPlayStore } from "react-icons/bi";
import { FaApple } from "react-icons/fa";

function DownloadApp() {
  return (
    <div className="flex items-center justify-center bg-white py-10 px-4">
      {/* Left Section */}
      <div className="text-center max-w-md">
        <h2 className="text-3xl font-semibold text-blue-800 mb-4">Download the  App</h2>
        <p className="text-lg text-gray-700 mb-6">
          Download  app today and avail exclusive health discounts.
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-gray-800 text-white py-2 px-4 rounded-md flex items-center space-x-2">
            <BiLogoPlayStore/> {/* Google Play Logo */}
            <span>Get it on Google Play</span>
          </button>
          <button className="bg-gray-800 text-white py-4 px-4 rounded-md flex items-center space-x-2">
            <FaApple /> {/* App Store Logo */}
            <span>Download on the App Store</span>
          </button>
        </div>
      </div>

      {/* Right Section with Mobile Image */}
      <div className="ml-6">
        <img 
          src="https://img.freepik.com/free-photo/close-up-smartphone-with-appointment-reminder-medical-health-app_1150-10856.jpg" 
          alt="Oladoc Mobile App" 
          className="w-72 rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}

export default DownloadApp;