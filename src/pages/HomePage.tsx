
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
      {/* Clouds */}
      <div className="absolute bottom-20 right-10 w-32 h-24 bg-white rounded-full opacity-80"></div>
      <div className="absolute bottom-10 left-10 w-48 h-32 bg-white rounded-full opacity-80"></div>
      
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
