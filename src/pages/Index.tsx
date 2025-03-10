
import React, { useEffect } from 'react';
import { SlothProvider, useSloth } from '@/context/SlothContext';
import SlothIllustration from '@/components/SlothIllustration';
import PostureNotification from '@/components/PostureNotification';
import ProgressTracker from '@/components/ProgressTracker';
import WelcomeScreen from '@/components/WelcomeScreen';
import Header from '@/components/Header';
import Clouds from '@/components/Clouds';
import CongratulationsModal from '@/components/CongratulationsModal';
import Confetti from '@/components/Confetti';

// Function to preload images to avoid flicker on stage change
const preloadImages = () => {
  const imageNames = [
    'Stage_1.png',
    'Stage_2.png',
    'Stage_3.png',
    'Stage_4.png',
    'Stage_5.png'
  ];
  
  imageNames.forEach(name => {
    const path = `/lovable-uploads/${name}`;
    console.log(`Preloading image: ${path}`);
    
    const img = new Image();
    img.src = path;
  });
};

// Inner component to access context
const IndexContent = () => {
  const { celebrating } = useSloth();
  
  return (
    <div className="min-h-screen flex flex-col px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
      <Clouds />
      
      <div className="fade-in" style={{ animationDelay: '100ms' }}>
        <Header />
      </div>
    
      <main className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
        <div className="flex-1 flex items-center justify-center mb-8 min-h-[300px] fade-in" style={{ animationDelay: '200ms' }}>
          <SlothIllustration />
        </div>
        
        <div className="mb-6 fade-in" style={{ animationDelay: '300ms' }}>
          <ProgressTracker />
        </div>
        
        <footer className="text-center text-xs text-sloth-muted pb-4 fade-in" style={{ animationDelay: '400ms' }}>
          <p>Slouch Sloth &copy; {new Date().getFullYear()}</p>
        </footer>
      </main>
      
      <PostureNotification />
      
      <WelcomeScreen />
      
      <CongratulationsModal />
      
      <Confetti active={celebrating} />
    </div>
  );
};

const Index = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      preloadImages();
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <SlothProvider>
      <IndexContent />
    </SlothProvider>
  );
};

export default Index;
