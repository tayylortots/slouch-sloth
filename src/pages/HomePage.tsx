
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Clouds from '@/components/Clouds';
import WelcomeScreen from '@/components/WelcomeScreen';
import { SlothProvider } from '@/context/SlothContext';

const HomePage = () => {
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  const handleShowWelcomeGuide = () => {
    setShowWelcomeGuide(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
      {/* Clouds */}
      <Clouds />
      
      {/* Content */}
      <div className="text-center z-10 mb-4">
        <h1 className="text-5xl font-bold font-montserrat text-purple-400 mb-6 animate-fade-in">
          Slouch Sloth!
        </h1>
        <p className="text-xl text-slate-700 mb-10 font-montserrat animate-fade-in animation-delay-100">
          Help Sloth fix his posture by fixing yours.
        </p>
        
        <div className="flex flex-col gap-4 items-center animate-fade-in animation-delay-200 w-full">
          <Button 
            asChild
            className="bg-purple-400 hover:bg-purple-500 text-white px-10 py-6 text-lg rounded-full font-semibold w-full"
          >
            <Link to="/app">
              Start
            </Link>
          </Button>
          
          <Button 
            onClick={handleShowWelcomeGuide}
            variant="white"
            className="bg-purple-300 hover:bg-purple-500 text-white px-10 py-6 text-lg rounded-full font-semibold w-full"
          >
            Show Welcome Guide
          </Button>
        </div>
      </div>
      
      {/* Sloth PNG Image - positioned to bleed off the bottom of the page with no gap */}
      <div className="mt-8 absolute bottom-0 z-0 animate-fade-in animation-delay-300">
        <img 
          src="/lovable-uploads/cd65d672-db80-4bd1-8a08-a3d5edfeb512.png" 
          alt="Sloth Character" 
          className="w-64 md:w-80"
        />
      </div>

      {/* Welcome Screen */}
      {showWelcomeGuide && (
        <SlothProvider>
          <WelcomeScreen 
            onClose={() => setShowWelcomeGuide(false)}
          />
        </SlothProvider>
      )}
    </div>
  );
};

export default HomePage;
