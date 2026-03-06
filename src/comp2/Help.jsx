import React from "react";

function HelpingSection() {
  return (
    <div className="py-8 px-4 bg-white">
      <h2 className="text-3xl font-semibold text-blue-800 mb-6 text-center">
        How can we help you today?
      </h2>

      {/* First Row of Cards */}
      <div className="flex flex-wrap justify-center space-x-4 mb-6 gap-6 md:gap-8">
        {/* Video Consultation Card */}
        <div className="bg-blue-100 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <img
            src="https://img.freepik.com/free-photo/doctor-wearing-mask_1150-40614.jpg"
            alt="Video Consultation"
            className="w-16 h-16 rounded-full mx-auto mb-4"
          />
          <h3 className="font-medium text-blue-700">Video Consultation</h3>
          <p className="text-sm text-gray-600">PMC Verified Doctors</p>
        </div>

        {/* In-clinic Visit Card */}
        <div className="bg-orange-100 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <img
            src="https://img.freepik.com/free-photo/doctor-wearing-glasses_1150-46867.jpg"
            alt="In-clinic Visit"
            className="w-16 h-16 rounded-full mx-auto mb-4"
          />
          <h3 className="font-medium text-blue-700">In-clinic Visit</h3>
          <p className="text-sm text-gray-600">Book Appointment</p>
        </div>

        {/* Instant Doctor Card */}
        <div className="bg-blue-50 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <img
            src="https://img.freepik.com/free-photo/doctor-tablet_1150-46977.jpg"
            alt="Instant Doctor"
            className="w-16 h-16 rounded-full mx-auto mb-4"
          />
          <h3 className="font-medium text-blue-700">INSTANT DOCTOR +</h3>
          <p className="text-sm text-gray-600">Get Instant Relief in a Click</p>
        </div>
      </div>

      {/* Second Row of Services */}
      <div className="flex flex-wrap justify-center space-x-4 gap-6 md:gap-8">
        {/* Labs */}
        <div className="bg-green-100 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <h3 className="font-medium text-blue-700">Labs</h3>
        </div>

        {/* Medicines */}
        <div className="bg-red-100 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <h3 className="font-medium text-blue-700">Medicines</h3>
        </div>

        {/* Health Hub */}
        <div className="bg-purple-100 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <h3 className="font-medium text-blue-700">Health Hub</h3>
        </div>

        {/* Hospitals */}
        <div className="bg-indigo-100 p-6 rounded-xl shadow-lg w-full sm:w-64 text-center">
          <h3 className="font-medium text-blue-700">Hospitals</h3>
        </div>
      </div>
    </div>
  );
}

export default HelpingSection;