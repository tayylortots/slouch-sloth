
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CloudSVG = () => (
  <svg width="125" height="69" viewBox="0 0 125 69" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M99.7194 43.0427C120.519 43.0427 125.053 56.376 124.719 63.0427V68.0427H-12.7806C-18.2806 64.0427 -12.7806 52.5427 -4.78058 50.5427C-6.28058 48.0427 -9.78058 40.5427 -0.280579 34.0427C3.71942 31.2427 11.3861 32.876 14.7194 34.0427C9.71942 29.0427 3 13.9372 23 4.24365C45.2806 -6.55527 55.7194 5.04266 62.7194 19.0427C77.7194 14.0427 99.7194 15.0427 99.7194 43.0427Z" fill="white"/>
  </svg>
);

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
      {/* Clouds */}
      <div className="absolute bottom-20 right-10 opacity-80">
        <CloudSVG />
      </div>
      <div className="absolute bottom-10 left-10 opacity-80 transform scale-125">
        <CloudSVG />
      </div>
      
      {/* Content */}
      <div className="text-center mb-16 z-10">
        <h1 className="text-5xl font-bold font-montserrat text-purple-400 mb-6">
          Slouch Sloth!
        </h1>
        <p className="text-xl text-slate-700 mb-10 font-montserrat">
          Help Sloth fix his posture by fixing yours.
        </p>
        
        <Link to="/app">
          <Button className="bg-purple-400 hover:bg-purple-500 text-white px-10 py-6 text-lg rounded-full font-semibold">
            Start
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
