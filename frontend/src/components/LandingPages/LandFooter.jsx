import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandFooter() {
  const navigate = useNavigate();

  const loginLinks = [
    { label: 'Login as TPO', path: '/tpo/login' },
    { label: 'Login as Management', path: '/management/login' },
    { label: 'Login as Super Admin', path: '/admin' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#111827] via-[#1e293b] to-[#020617] text-gray-300 py-12 mt-20 border-t border-gray-700 overflow-hidden">
      
      {/* subtle grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* title */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-green-300 via-blue-400 to-purple-500 text-transparent bg-clip-text">
            Placement-Pro YIT
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Smart Placement Management System
          </p>
        </div>

        {/* login buttons */}
        <div className="flex flex-wrap justify-center items-center max-md:gap-3 md:gap-6 mb-8">
          {loginLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => navigate(link.path)}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:scale-105 px-5 py-2 rounded-lg text-white text-sm font-medium shadow-lg transition duration-300"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* bottom text */}
        <div className="text-center text-sm text-gray-400 border-t border-gray-700 pt-5">
          <p>
            © 2026{' '}
            <span className="font-semibold text-green-400">
              Placement-Pro YIT Portal
            </span>{' '}
            — All rights reserved.
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Developed for YIT Campus Placement Management
          </p>
        </div>
      </div>
    </footer>
  );
}

export default LandFooter;