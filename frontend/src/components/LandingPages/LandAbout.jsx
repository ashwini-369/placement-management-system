import React from 'react';
import Student from '../../assets/student.jpg';
import TPO from '../../assets/tpo.jpg';
import Management from '../../assets/management.jpg';
import Admin from '../../assets/admin.jpg';

function LandAbout() {
  const roles = [
    {
      title: "Student",
      image: Student,
      description:
        "Students can register, explore job opportunities, apply for jobs, and track application status with a personalized dashboard.",
    },
    {
      title: "TPO (Training & Placement Officer)",
      image: TPO,
      description:
        "TPOs manage company data, job postings, application reviews, and generate insightful reports for placement tracking.",
    },
    {
      title: "Management",
      image: Management,
      description:
        "Management can monitor overall placement activities, review analytics, and control system access and quality assurance.",
    },
    {
      title: "Super User (Admin)",
      image: Admin,
      description:
        "Admins handle all roles with super privileges—managing users, system settings, and ensuring smooth operations across modules.",
    },
  ];

  return (
    <div
      id="about"
      className="relative bg-gradient-to-br from-[#020617] via-[#0f172a] to-black py-16 scroll-mt-24 overflow-hidden"
    >
      {/* subtle grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 text-center mb-12 px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-300 via-blue-400 to-purple-500 text-transparent bg-clip-text">
          About YIT & Placement-Pro
        </h2>

        <p className="text-md md:text-lg max-w-3xl mx-auto text-gray-300">
          Placement-Pro is a powerful web-based platform designed to streamline and manage campus placements efficiently at YIT.
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center items-stretch gap-10 px-6">
        {roles.map((role, idx) => (
          <div
            key={idx}
            className="bg-white/5 backdrop-blur-md border border-gray-700 shadow-xl rounded-xl w-80 p-6 flex flex-col items-center transform hover:scale-105 transition duration-300"
          >
            <img
              src={role.image}
              alt={role.title}
              className="w-40 h-40 object-cover rounded-full border-4 border-green-400 shadow-md"
            />

            <h3 className="text-xl md:text-2xl font-semibold mt-4 mb-2 text-green-300 text-center">
              {role.title}
            </h3>

            <p className="text-gray-300 text-sm text-center">
              {role.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LandAbout;