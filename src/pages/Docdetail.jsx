import React from "react";
import { useParams } from "react-router-dom";

function DoctorDetail() {
  const { id } = useParams();

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Ali",
      specialization: "Dermatologist",
      experience: "12 Years",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      fee: 2000,
      about: "Expert in skin treatments and laser procedures.",
      education: "MBBS, MSc Dermatology, FACP",
      certifications: "Board Certified in Dermatology",
      hospital: "ABC Hospital, Lahore",
      contact: "021-123456789",
    },
    {
      id: 2,
      name: "Dr. Zafar Ahmed",
      specialization: "Cardiologist",
      experience: "17 Years",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      fee: 3000,
      about: "Specialist in heart diseases and surgeries.",
      education: "MBBS, MD Cardiology, FACC",
      certifications: "Board Certified in Cardiology",
      hospital: "XYZ Heart Clinic, Karachi",
      contact: "021-987654321",
    },
    {
      id: 3,
      name: "Dr. Rabia Imran",
      specialization: "Neurologist",
      experience: "9 Years",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      fee: 2500,
      about: "Brain and nervous system specialist.",
      education: "MBBS, MD Neurology, DNB Neurosurgery",
      certifications: "Certified in Neurology and Neuroimaging",
      hospital: "LMN Neuro Center, Islamabad",
      contact: "021-543216789",
    },
    {
      id: 4,
      name: "Dr. Imran Shah",
      specialization: "Orthopedic",
      experience: "15 Years",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      fee: 2800,
      about: "Expert in bone and joint surgeries.",
      education: "MBBS, MS Orthopedics",
      certifications: "Fellowship in Joint Replacement Surgery",
      hospital: "Orthopedic Care, Lahore",
      contact: "021-345678901",
    },
    {
      id: 5,
      name: "Dr. Sara Khan",
      specialization: "Pediatrician",
      experience: "10 Years",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
      fee: 2200,
      about: "Expert in child care and pediatric medicine.",
      education: "MBBS, MD Pediatrics",
      certifications: "Certified Pediatrician",
      hospital: "Pediatric Care Hospital, Karachi",
      contact: "021-234567890",
    },
    {
      id: 6,
      name: "Dr. Nadeem Iqbal",
      specialization: "Gastroenterologist",
      experience: "14 Years",
      image: "https://randomuser.me/api/portraits/men/20.jpg",
      fee: 2700,
      about: "Specialist in digestive disorders and endoscopy.",
      education: "MBBS, MD Gastroenterology",
      certifications: "Board Certified Gastroenterologist",
      hospital: "Gastro Clinic, Islamabad",
      contact: "021-456789012",
    },
    {
      id: 7,
      name: "Dr. Mehwish Anwar",
      specialization: "Psychiatrist",
      experience: "8 Years",
      image: "https://randomuser.me/api/portraits/women/55.jpg",
      fee: 2400,
      about: "Specialist in mental health and counseling.",
      education: "MBBS, MD Psychiatry",
      certifications: "Board Certified Psychiatrist",
      hospital: "Mental Health Clinic, Lahore",
      contact: "021-567890123",
    },
    {
      id: 8,
      name: "Dr. Arif Hussain",
      specialization: "Urologist",
      experience: "20 Years",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
      fee: 3500,
      about: "Expert in urinary and male reproductive health.",
      education: "MBBS, MS Urology",
      certifications: "Fellowship in Urology",
      hospital: "Urology Clinic, Karachi",
      contact: "021-678901234",
    },
    {
      id: 9,
      name: "Dr. Iman Raza",
      specialization: "Endocrinologist",
      experience: "11 Years",
      image: "https://randomuser.me/api/portraits/women/37.jpg",
      fee: 2600,
      about: "Specialist in hormonal and metabolic disorders.",
      education: "MBBS, MD Endocrinology",
      certifications: "Board Certified in Endocrinology",
      hospital: "Endocrine Care, Lahore",
      contact: "021-789012345",
    },
  ];

  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  if (!doctor) {
    return <div className="p-10 text-center">Doctor Not Found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="bg-white p-10 rounded-2xl shadow max-w-4xl mx-auto">

        <div className="flex gap-8 items-center">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-40 h-40 rounded-full object-cover"
          />

          <div>
            <h1 className="text-3xl font-bold text-blue-700">
              {doctor.name}
            </h1>
            <p className="text-gray-600">
              {doctor.specialization}
            </p>
            <p className="text-gray-500">
              Experience: {doctor.experience}
            </p>
            <p className="mt-3 text-green-600 font-bold">
              Fee: Rs. {doctor.fee}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">
            About Doctor
          </h2>
          <p className="text-gray-600">
            {doctor.about}
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">
            Education and Certifications
          </h2>
          <p className="text-gray-600">
            Education: {doctor.education}
          </p>
          <p className="text-gray-600">
            Certifications: {doctor.certifications}
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">
            Hospital
          </h2>
          <p className="text-gray-600">
            {doctor.hospital}
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">
            Contact Info
          </h2>
          <p className="text-gray-600">
            Contact: {doctor.contact}
          </p>
        </div>

        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Book Appointment
        </button>

      </div>
    </div>
  );
}

export default DoctorDetail;