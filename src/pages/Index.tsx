
import React, { useEffect } from 'react';
import { SlothProvider } from '@/context/SlothContext';
import SlothIllustration from '@/components/SlothIllustration';
import PostureNotification from '@/components/PostureNotification';
import ProgressTracker from '@/components/ProgressTracker';
import Settings from '@/components/Settings';
import WelcomeScreen from '@/components/WelcomeScreen';
import Header from '@/components/Header';
import StartOver from '@/components/StartOver';
import Clouds from '@/components/Clouds';
import CongratulationsModal from '@/components/CongratulationsModal';

// Preload all sloth images
const preloadImages = () => {
  const imageNames = [
    'Stage 1.png',
    'Stage 2.png',
    'Stage 3.png',
    'Stage 4.png',
    'Stage 5.png'
  ];
  
  // Use consistent path approach for preloading
  imageNames.forEach(name => {
    // Primary path
    const primaryPath = `/lovable-uploads/${name}`;
    const img1 = new Image();
    img1.src = primaryPath;
    console.log(`Preloading image: ${primaryPath}`);
    
    // Fallback path
    const fallbackPath = `/${name}`;
    const img2 = new Image();
    img2.src = fallbackPath;
    console.log(`Preloading fallback image: ${fallbackPath}`);
  });
};

const Index = () => {
  // Preload images when the component mounts
  useEffect(() => {
    preloadImages();
  }, []);

  return (
    <SlothProvider>
      <div className="min-h-screen flex flex-col px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
        {/* Add clouds in same position as homepage */}
        <Clouds />
        
        <Header />
      
        <main className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
          {/* Sloth illustration takes most of the space */}
          <div className="flex-1 flex items-center justify-center mb-8 min-h-[300px]">
            <SlothIllustration />
          </div>
          
          {/* Progress tracker */}
          <div className="mb-6">
            <ProgressTracker />
          </div>
          
          {/* Settings */}
          <div className="mb-4">
            <Settings />
          </div>
          
          {/* Start over button */}
          <div className="mb-10 max-w-md mx-auto w-full">
            <StartOver />
          </div>
          
          <footer className="text-center text-xs text-sloth-muted pb-4">
            <p>Slouch Sloth &copy; {new Date().getFullYear()}</p>
          </footer>
        </main>
        
        {/* Notification overlay */}
        <PostureNotification />
        
        {/* Welcome screen */}
        <WelcomeScreen />
        
        {/* Congratulations Modal */}
        <CongratulationsModal />
      </div>
    </SlothProvider>
  );
};

export default Index;
