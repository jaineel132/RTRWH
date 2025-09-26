import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Rooftop Rainwater Harvesting Assessment App <span className="text-blue-600">(Beta)</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Assess your rooftop’s rainwater harvesting potential in minutes.
        </p>
        <Link to="/input">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg shadow-lg transition transform hover:scale-105">
            Start Assessment
          </button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;