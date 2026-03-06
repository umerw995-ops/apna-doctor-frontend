import React from "react";
import { Link } from "react-router-dom";

function Doctors() {

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Ali",
      specialization: "Dermatologist",
      experience: "12 Years",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      fee: 2000,
    },
    {
      id: 2,
      name: "Dr. Zafar Ahmed",
      specialization: "Cardiologist",
      experience: "17 Years",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      fee: 3000,
    },
    {
      id: 3,
      name: "Dr. Rabia Imran",
      specialization: "Neurologist",
      experience: "9 Years",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      fee: 2500,
    },
    {
      id: 4,
      name: "Dr. Imran Shah",
      specialization: "Orthopedic",
      experience: "15 Years",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      fee: 2800,
    },
    {
      id: 5,
      name: "Dr. Sara Khan",
      specialization: "Pediatrician",
      experience: "10 Years",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
      fee: 2200,
    },
    {
      id: 6,
      name: "Dr. Nadeem Iqbal",
      specialization: "Gastroenterologist",
      experience: "14 Years",
      image: "https://randomuser.me/api/portraits/men/20.jpg",
      fee: 2700,
    },
    {
      id: 7,
      name: "Dr. Mehwish Anwar",
      specialization: "Psychiatrist",
      experience: "8 Years",
      image: "https://randomuser.me/api/portraits/women/55.jpg",
      fee: 2400,
    },
    {
      id: 8,
      name: "Dr. Arif Hussain",
      specialization: "Urologist",
      experience: "20 Years",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
      fee: 3500,
    },
    {
      id: 9,
      name: "Dr. Iman Raza",
      specialization: "Endocrinologist",
      experience: "11 Years",
      image: "https://randomuser.me/api/portraits/women/37.jpg",
      fee: 2600,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Available Doctors
      </h1>

      <div className="space-y-6 max-w-5xl mx-auto">
        {doctors.map((doc) => (
          <Link to={`/doctor/${doc.id}`} key={doc.id}>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition flex justify-between items-center cursor-pointer">

              {/* LEFT SIDE */}
              <div className="flex items-center gap-6">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-24 h-24 rounded-full object-cover"
                />

                <div>
                  <h2 className="text-xl font-semibold text-blue-700">
                    {doc.name}
                  </h2>
                  <p className="text-gray-600">
                    {doc.specialization}
                  </p>
                  <p className="text-sm text-gray-500">
                    Experience: {doc.experience}
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">
                  Rs. {doc.fee}
                </p>
                <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  View Profile
                </button>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Doctors;