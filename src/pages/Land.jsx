import React from "react";
import Hero from "../comp2/Hero";
import Help from "../comp2/help";
import FreeMedicalAdvice from "../comp2/advice";
import DoctorsSection from "../comp2/DoctorsSection";
import CustomerReviews from "../comp2/CustomerReviews";
import DownloadApp from "../comp2/DownloadApp";

function Land() {
  return (
    <div>
      <Hero/>
      <Help/>
      <FreeMedicalAdvice/>
      <DoctorsSection/>
      <CustomerReviews/>
      <DownloadApp/>
    </div>
  );
}

export default Land;  