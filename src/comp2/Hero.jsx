import React from "react";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0f172a] text-white overflow-hidden">
      
      {/* 🔷 Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-900 via-slate-900 to-cyan-900 opacity-90"></div>

      {/* 🔷 Soft Glow Circle */}
      <div className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -top-10 left-10 sm:w-80 sm:h-80 sm:left-4 sm:top-4"></div>

      {/* 🔷 Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 sm:px-4 w-full">

        {/* Medical Logo */}
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-full bg-linear-to-r from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg text-2xl">
            🩺
          </div>
          <h2 className="text-xl font-semibold">
            MediCare
            <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full">
              Online
            </span>
          </h2>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-200">
          Book Trusted Doctors <br />
          <span className="text-cyan-400">Anytime, Anywhere.</span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-gray-300 text-lg sm:text-base">
          Search specialists, compare profiles, and book appointments instantly.
        </p>

        {/* 🔎 Search Box */}
        <div className="mt-12 flex flex-col md:flex-row items-center bg-white/10 backdrop-blur-md rounded-full p-3 max-w-3xl mx-auto shadow-xl gap-3">

          <input
            type="text"
            placeholder="Search Doctor or Specialty"
            className="flex-1 bg-transparent text-white placeholder-gray-300 px-6 py-3 focus:outline-none w-full sm:px-4 sm:py-2"
          />

          <button className="bg-cyan-500 text-black px-6 py-3 rounded-full hover:bg-cyan-400 transition font-semibold sm:px-4 sm:py-2">
            Find Doctor →
          </button>

        </div>

      </div>
    </section>
  );
}

export default Hero;