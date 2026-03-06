import React from "react";
import doc from '../pics/doc3.jpg'
function FreeMedicalAdvice() {
  return (
    <div className="p-6 bg-green-100 rounded-xl shadow-lg flex items-center justify-between">
      {/* Left Content */}
      <div className="flex-1">
        <h2 className="text-2xl font-semibold text-blue-800">Get free medical advice by asking a doctor</h2>
        <ul className="text-gray-600 mt-2">
          <li className="flex items-center mb-2">
            <span className="text-green-700">✔</span> Ask a question anonymously
          </li>
          <li className="flex items-center">
            <span className="text-green-700">✔</span> Get a reply from PMC verified doctors
          </li>
        </ul>
      </div>

      {/* Center Buttons */}
     <div className="flex items-center space-x-4 justify-start flex-grow px-20 ">
  <button className="bg-white text-blue-700 py-2 px-4 rounded-lg border border-blue-700 hover:bg-blue-700 hover:text-white">
    View All Questions
  </button>
  <button className="bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-800">
    Ask a Question
  </button>
</div>

      {/* Right Image */}
      <div className="ml-6">
           <img
        src={doc} // Using the imported image here
        alt="Medical Advisor"
        className="w-24 h-24 rounded-full object-cover border-4 border-blue-500 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl mr-8"
      />

      </div>
    </div>
  );
}

export default FreeMedicalAdvice;