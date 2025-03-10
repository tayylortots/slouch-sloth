
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CloudSVG = () => (
  <svg width="140" height="69" viewBox="0 0 140 69" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M25.0167 43.799C4.21669 43.799 -0.316642 57.1323 0.0166909 63.799V68.799H137.517C143.017 64.799 137.517 53.299 129.517 51.299C131.017 48.799 134.517 41.299 125.017 34.799C121.017 31.999 113.35 33.6323 110.017 34.799C115.017 29.799 119.417 16.999 105.017 5.79899C87.0167 -8.201 69.0167 5.79899 62.0167 19.799C47.0167 14.799 25.0167 15.799 25.0167 43.799Z" fill="white"/>
  </svg>
);

const FlippedCloudSVG = () => (
  <svg width="140" height="69" viewBox="0 0 140 69" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}>
    <path d="M25.0167 43.799C4.21669 43.799 -0.316642 57.1323 0.0166909 63.799V68.799H137.517C143.017 64.799 137.517 53.299 129.517 51.299C131.017 48.799 134.517 41.299 125.017 34.799C121.017 31.999 113.35 33.6323 110.017 34.799C115.017 29.799 119.417 16.999 105.017 5.79899C87.0167 -8.201 69.0167 5.79899 62.0167 19.799C47.0167 14.799 25.0167 15.799 25.0167 43.799Z" fill="white"/>
  </svg>
);

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
      {/* Clouds */}
      <div className="absolute top-1/4 -right-10 opacity-80 transform scale-125">
        <FlippedCloudSVG />
      </div>
      <div className="absolute left-0 bottom-1/3 opacity-80 transform scale-[1.875]">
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
