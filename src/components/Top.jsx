import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
function top() {
  return (
   <div className="bg-gray-800 text-gray-300 text-sm py-2 px-10 flex justify-between items-center ">
           <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
               <FaPhoneAlt />
               <span>(414) 857 - 0107</span>
             </div>
   
             <div className="flex items-center gap-2">
               <CiMail />
               <span>yummy@bistrobliss</span>
             </div>
           </div>
           <div className="flex gap-4">
             <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center ">
               <FaFacebook />{" "}
             </div>
             <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center">
               <FaGithub />{" "}
             </div>
             <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center">
               <FaInstagram />{" "}
             </div>
             <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center">
               <CiTwitter />{" "}
             </div>
           </div>
         </div>
  )
}

export default top