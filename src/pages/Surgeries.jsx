import { useNavigate } from "react-router-dom";
import Testcomp from "../comp2/testcomp";



function Surgeries() {
  const surgeries = [
    {
      id: 1,
      title: "Venous Thrombectomy (DVT)",
      discount: "10% Discount",
      imageUrl: "https://img.freepik.com/free-photo/doctor-examining-patient-hospital_1150-45234.jpg",
    },
    {
      id: 2,
      title: "Acute Limb Embolectomy",
      discount: "10% Discount",
      imageUrl: "https://img.freepik.com/free-photo/doctor-consulting-elderly-patient-clinic_1150-44775.jpg",
    },
    {
      id: 3,
      title: "EVAR (Endovascular Aneurysm Repair)",
      discount: "10% Discount",
      imageUrl: "https://img.freepik.com/free-photo/surgeon-with-patient-hospital_1150-46162.jpg",
    },
    {
      id: 4,
      title: "Spinal Fusion Surgery",
      discount: "15% Discount",
      imageUrl: "https://img.freepik.com/free-photo/spinal-surgery_1150-47465.jpg",
    },
    {
      id: 5,
      title: "Knee Replacement Surgery",
      discount: "20% Discount",
      imageUrl: "https://img.freepik.com/free-photo/orthopedic-surgeon-discussing-with-patient_1150-48745.jpg",
    },
    {
      id: 6,
      title: "Hip Replacement Surgery",
      discount: "18% Discount",
      imageUrl: "https://img.freepik.com/free-photo/doctor-assisting-patient-walk-with-crutches_1150-46058.jpg",
    },
    {
      id: 7,
      title: "Cataract Surgery",
      discount: "12% Discount",
      imageUrl: "https://img.freepik.com/free-photo/surgeon-examining-patient-eye_1150-30673.jpg",
    },
    {
      id: 8,
      title: "Heart Bypass Surgery",
      discount: "25% Discount",
      imageUrl: "https://img.freepik.com/free-photo/doctor-explaining-heart-surgery-to-patient_1150-47439.jpg",
    },
    {
      id: 9,
      title: "Brain Tumor Surgery",
      discount: "10% Discount",
      imageUrl: "https://img.freepik.com/free-photo/doctor-performing-brain-surgery_1150-46147.jpg",
    },
  ];



  const navigate= useNavigate();

    const navigater = (surgery)=>{

      navigate('/test' ,{state : surgery} )

    }
  


  return (
    <>
    <div className="p-6">
      <h2 className="text-center text-3xl font-semibold my-8 text-blue-800">
        Verified Health Treatments, Procedures, Surgeries
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

         {surgeries.map((surgery) => (
          <div key={surgery.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition ease-in-out duration-300 text-center">
            <img
              src={surgery.imageUrl}
              alt={surgery.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-medium text-blue-700">{surgery.title}</h3>
            <div className="text-sm text-gray-500">{surgery.discount}</div>
            <p className="text-sm text-gray-500 mb-4">Get free call</p>
            <button 
            onClick={()=> navigater(surgery)}
            className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600">

              Get Information
            </button>
          </div>
        ))}
       
      </div>
    </div>

    </>
  );
}

export default Surgeries;