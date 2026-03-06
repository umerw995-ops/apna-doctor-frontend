import React from "react";

function DoctorSection() {
  const doctors = [
    {
      name: "Dr. Marian Khalid",
      specialty: "Gynecologist",
      experience: "10 years",
      rating: 4.9,
      price: 1000,
      imageUrl: "https://img.freepik.com/free-photo/portrait-beautiful-smiling-doctor_1150-44237.jpg",
      link: "https://www.marham.pk/doctors/lahore/dermatologist/dr-rabia-imran",
    },
    {
      name: "Dr. Rabia Imran",
      specialty: "Dermatologist",
      experience: "8 years",
      rating: 4.9,
      price: 2000,
      imageUrl: "https://img.freepik.com/free-photo/portrait-young-woman-wearing-hijab-smiling-casual-clothing_1150-45895.jpg",
      link: "https://www.marham.pk/doctors/lahore/dermatologist/dr-rabia-imran",
    },
    {
      name: "Dr. Sameera Naveed",
      specialty: "Psychiatrist",
      experience: "15 years",
      rating: 4.9,
      price: 3000,
      imageUrl: "https://img.freepik.com/free-photo/young-woman-psychologist_1150-48498.jpg",
      link: "https://www.marham.pk/doctors/lahore/psychiatrist/dr-sameera-naveed",
    },
    {
      name: "Dr. Ahmed Ali",
      specialty: "Cardiologist",
      experience: "12 years",
      rating: 4.8,
      price: 2500,
      imageUrl: "https://img.freepik.com/free-photo/portrait-doctor-with-heart-shape-hand_1150-46956.jpg",
      link: "https://www.marham.pk/doctors/lahore/cardiologist/dr-ahmed-ali",
    },
    {
      name: "Dr. Sara Ali",
      specialty: "Dentist",
      experience: "9 years",
      rating: 4.7,
      price: 1500,
      imageUrl: "https://img.freepik.com/free-photo/smiling-dentist-office_1150-46949.jpg",
      link: "https://www.marham.pk/doctors/lahore/dentist/dr-sara-ali",
    },
  ];

  return (
    <div className="flex items-center justify-center py-6 px-4 bg-gray-100 min-h-screen">
      <div className="w-full max-w-5xl">
        <h2 className="text-3xl font-semibold text-blue-800 mb-6 text-center">
          Doctors in Pakistan
        </h2>

        {/* Horizontal Scrolling Container */}
        <div className="flex space-x-6 overflow-x-auto p-2">
          {doctors.map((doctor, index) => (
            <a
              key={index}
              href={doctor.link}
              className="bg-blue-200 p-6 rounded-xl shadow-lg w-64 text-center transform transition duration-300 hover:scale-105 hover:bg-blue-300"
            >
              <img
                src={doctor.imageUrl}
                alt={doctor.name}
                className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="font-medium text-blue-700 mb-2">{doctor.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{doctor.specialty}</p>
              <p className="text-sm text-gray-600 mb-2">{doctor.experience} experience</p>
              <div className="text-yellow-500 mb-2">
                <span>★ {doctor.rating}/5</span>
              </div>
              <p className="font-semibold text-blue-700">Rs. {doctor.price}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DoctorSection;