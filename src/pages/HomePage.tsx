
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Clouds from '@/components/Clouds';
import WelcomeScreen from '@/components/WelcomeScreen';
import { SlothProvider } from '@/context/SlothContext';
import ReminderCountdown from '@/components/ReminderCountdown';

const HomePage = () => {
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const [hasProgress, setHasProgress] = useState(false);
  const [isFirstRun, setIsFirstRun] = useState(true);

  useEffect(() => {
    // Check if user has any progress saved
    const savedStage = localStorage.getItem('slothStage');
    const savedClicks = localStorage.getItem('slothClicks');
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome') === 'true';
    const hasSeenTutorial = localStorage.getItem('hasSeenTutorial') === 'true';
    
    // Set first run status - it's a first run if user hasn't seen welcome or tutorial
    setIsFirstRun(!hasSeenWelcome || !hasSeenTutorial);
    
    if (savedStage && savedClicks) {
      setHasProgress(true);
    }
  }, []);

  const handleShowWelcomeGuide = () => {
    setShowWelcomeGuide(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
      {/* Clouds */}
      <Clouds />
      
      {/* Content */}
      <div className="text-center z-10 mb-4">
        <h1 className="text-5xl font-bold font-montserrat text-purple-400 mb-6">
          Slouch Sloth!
        </h1>
        <p className="text-xl text-slate-700 mb-10 font-montserrat">
          Help Sloth fix his posture by fixing yours.
        </p>
        
        {/* Only show timer if it's not first run and has progress */}
        {hasProgress && !isFirstRun && (
          <div className="mb-4">
            <SlothProvider>
              <ReminderCountdown />
            </SlothProvider>
          </div>
        )}
        
        <div className="flex flex-col gap-4 items-center">
          <Button 
            asChild
            className="bg-purple-400 hover:bg-purple-500 text-white px-10 py-6 text-lg rounded-full font-semibold w-full"
          >
            <Link to="/app">
              {hasProgress && !isFirstRun ? "Resume" : "Start"}
            </Link>
          </Button>
          
          <div className="w-full flex flex-col items-center">
            <Button 
              onClick={handleShowWelcomeGuide}
              className="bg-purple-300 hover:bg-purple-400 text-white px-10 py-6 text-lg rounded-full font-semibold w-full"
            >
              Show Welcome Guide
            </Button>
            <p className="text-xs text-sloth-muted mt-2">This experience is better on desktop</p>
          </div>
        </div>
      </div>
      
      {/* Sloth PNG Image - positioned to bleed off the bottom of the page with no gap */}
      <div className="mt-8 absolute bottom-0 z-0">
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
