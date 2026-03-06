import { Routes, Route } from "react-router-dom";

import Top from "./components/Top";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Land from "./pages/Land";
import Doctors from "./pages/Doctors";
import LabsDiagnostics from "./pages/Labs&Diagnostics";
import Surgeries from "./pages/Surgeries";
import Blogs from "./pages/Blogs";
import DoctorDetail from "./pages/Docdetail";
import Userlog from "./pages/Userlog";
import Dlog from "./pages/Dlog";
import Testcomp from "./comp2/testcomp";

function App() {
  return (
    <>
      <Top />
      <Navbar />

      <Routes>
        <Route path="/" element={<Land />} />
        <Route path="/doctors" element={<Doctors />} />

        <Route path="/doctor/:id" element={<DoctorDetail />} />
        <Route path="/dlog" element={<Dlog/>} />
        <Route path="/labs" element={<LabsDiagnostics />} />
        <Route path="/surgeries" element={<Surgeries />} />
        <Route path="/blog" element={<Blogs />} />
        <Route path="/User" element={<Userlog/>} />
        <Route path='/test' element={<Testcomp />} />
        
      </Routes>

      <Footer />
    </>
  );
}

export default App;