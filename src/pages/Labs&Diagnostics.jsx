import React from "react";

function LabsDiagnostics() {
  const tests = [
    "Complete Blood Count (CBC)",
    "Lipid Profile",
    "Liver Function Test",
    "Thyroid Test (TSH)",
    "Blood Sugar Test",
    "Vitamin D Test",
  ];

  const labs = [
    {
      name: "Chughtai Lab",
      rating: "4.8",
      location: "Lahore",
      image:
        "https://img.freepik.com/free-photo/laboratory-scientist-testing-blood-sample_1150-34781.jpg",
    },
    {
      name: "Excel Lab",
      rating: "4.7",
      location: "Karachi",
      image:
        "https://img.freepik.com/free-photo/medical-laboratory-research_1150-34782.jpg",
    },
    {
      name: "Agha Khan Lab",
      rating: "4.9",
      location: "Islamabad",
      image:
        "https://img.freepik.com/free-photo/medical-research-lab_1150-34783.jpg",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-6">
      
      {/* 🔹 Hero Section */}
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Book Lab Tests & Diagnostics
        </h1>
        <p className="text-gray-600 mb-6">
          Find trusted labs near you and book medical tests online.
        </p>

        <input
          type="text"
          placeholder="Search for tests, labs..."
          className="w-full md:w-1/2 px-4 py-3 border rounded-lg shadow-sm focus:outline-blue-500"
        />
      </div>

      {/* 🔹 Popular Tests */}
      <div className="max-w-6xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-blue-800 mb-6">
          Popular Lab Tests
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {tests.map((test, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="font-medium text-gray-800">{test}</h3>
              <p className="text-sm text-gray-500 mt-2">
                Starting from Rs. 999
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 Featured Labs */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold text-blue-800 mb-6">
          Featured Labs
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {labs.map((lab, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            >
              <img
                src={lab.image}
                alt={lab.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg font-semibold text-blue-900">
                  {lab.name}
                </h3>
                <p className="text-gray-500">{lab.location}</p>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-yellow-500 font-medium">
                    ⭐ {lab.rating}
                  </span>

                  <button className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800">
                    Book Test
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default LabsDiagnostics;