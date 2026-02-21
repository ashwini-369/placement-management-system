import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LandingHeroPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleCreateAccount = () => {
    if (email.trim()) {
      navigate('/student/signup', {
        state: { prefillEmail: email }
      });
    } else {
      navigate('/student/signup');
    }
  };

  const handleScrollAbout = () =>
    document.getElementById('about').scrollIntoView();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#020617] via-[#0f172a] to-black"
    >
      {/* Glow effect circles */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

      {/* grid tech background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl text-center px-4">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight drop-shadow-md">
          
          {/* Placement-Pro color */}
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-transparent bg-clip-text">
            Placement-Pro
          </span>
          <br />

          {/* YIT portal gradient */}
          <span className="bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 text-transparent bg-clip-text">
            YIT Portal
          </span>
        </h1>

        <p className="mt-6 text-gray-300 text-lg sm:text-xl font-light">
          Discover opportunities, track progress, and connect with your TPO — all in one place.
        </p>

        {/* email box */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            className="px-5 py-3 w-80 sm:w-96 rounded-xl shadow-md focus:outline-none focus:ring-4 focus:ring-green-400 text-black transition duration-300"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="button"
            className="bg-green-500 hover:bg-green-600 transition duration-300 px-6 py-3 rounded-xl text-white font-semibold shadow-lg"
            onClick={handleCreateAccount}
          >
            Create Account
          </button>
        </div>

        {/* learn more */}
        <div className="mt-8">
          <p
            className="inline-block cursor-pointer mt-4 text-sm text-white opacity-70 hover:opacity-100 transition duration-300 underline underline-offset-4"
            onClick={handleScrollAbout}
          >
            Learn more about YIT
          </p>
        </div>
      </div>
    </section>
  );
}

export default LandingHeroPage;