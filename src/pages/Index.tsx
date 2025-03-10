
import React from 'react';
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

const Index = () => {
  return (
    <SlothProvider>
      <div className="min-h-screen flex flex-col px-4 py-6 md:py-10 bg-purple-100 relative overflow-hidden">
        {/* Add clouds in same position as homepage */}
        <Clouds />
        
        <Header />
      
        <main className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
          {/* Sloth illustration takes most of the space */}
          <div className="flex-1 flex items-center justify-center mb-4 min-h-[300px]"> {/* Changed mb-8 to mb-4 */}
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
