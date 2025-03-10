
import React, { useEffect } from 'react';
import { SlothProvider } from '@/context/SlothContext';
import SlothIllustration from '@/components/SlothIllustration';
import PostureNotification from '@/components/PostureNotification';
import ProgressTracker from '@/components/ProgressTracker';
import WelcomeScreen from '@/components/WelcomeScreen';
import Header from '@/components/Header';
import Clouds from '@/components/Clouds';
import CongratulationsModal from '@/components/CongratulationsModal';

// Function to preload images to avoid flicker on stage change
const preloadImages = () => {
  const imageNames = [
    'Stage_1.png',
    'Stage_2.png',
    'Stage_3.png',
    'Stage_4.png',
    'Stage_5.png'
  ];
  
  // Preload all images from the lovable-uploads directory
  imageNames.forEach(name => {
    const path = `/lovable-uploads/${name}`;
    console.log(`Preloading image: ${path}`);
    
    // Create new image and set source to trigger browser preload
    const img = new Image();
    img.src = path;
  });
};

const Index = () => {
  // Preload images when the component mounts
  useEffect(() => {
    // Add a small delay to ensure DOM is fully loaded
    const timer = setTimeout(() => {
      preloadImages();
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <SlothProvider>
      <div className="min-h-screen flex flex-col px-4 py-4 md:py-6 bg-purple-100 relative overflow-hidden">
        {/* Add clouds in same position as homepage */}
        <Clouds />
        
        <Header className="mb-4" />
      
        <main className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
          {/* Sloth illustration takes most of the space - reduced mb-8 to mb-4 */}
          <div className="flex-1 flex items-center justify-center mb-4 min-h-[250px]">
            <SlothIllustration />
          </div>
          
          {/* Progress tracker - reduced mb-6 to mb-4 */}
          <div className="mb-4">
            <ProgressTracker />
          </div>
          
          <footer className="text-center text-xs text-sloth-muted pb-2">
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
