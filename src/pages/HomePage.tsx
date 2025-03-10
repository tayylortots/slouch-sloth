
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useSloth } from '@/context/SlothContext';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 md:py-10 bg-sloth-accent/30 relative overflow-hidden">
      {/* Clouds */}
      <div className="absolute bottom-20 right-10 w-32 h-24 bg-white rounded-full opacity-80"></div>
      <div className="absolute bottom-10 left-10 w-48 h-32 bg-white rounded-full opacity-80"></div>
      
      {/* Content */}
      <div className="text-center mb-16 z-10">
        <h1 className="text-5xl font-bold text-sloth-primary mb-6">Slouch Sloth!</h1>
        <p className="text-xl text-sloth-text mb-10">Help Sloth fix his posture by fixing yours.</p>
        
        <Link to="/app">
          <Button className="bg-sloth-primary hover:bg-sloth-primary/90 text-white px-10 py-6 text-xl rounded-xl">
            Start
          </Button>
        </Link>
      </div>
      
      {/* Sloth image */}
      <div className="absolute bottom-0 left-10 md:left-20 z-0">
        <img 
          src="/lovable-uploads/915b6e69-25b1-4561-914e-4e3fbb2ac50f.png" 
          alt="Slouch Sloth Character" 
          className="w-48 md:w-64 h-auto"
        />
      </div>
    </div>
  );
};

export default HomePage;
