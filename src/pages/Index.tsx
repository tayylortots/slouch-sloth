
import React from 'react';
import { SlothProvider } from '@/context/SlothContext';
import SlothIllustration from '@/components/SlothIllustration';
import PostureNotification from '@/components/PostureNotification';
import ProgressTracker from '@/components/ProgressTracker';
import Settings from '@/components/Settings';
import WelcomeScreen from '@/components/WelcomeScreen';

const Index = () => {
  return (
    <SlothProvider>
      <div className="min-h-screen flex flex-col px-4 py-6 md:py-10">
        <header className="text-center mb-8">
          <h1 className="text-2xl font-medium">Slouch Sloth</h1>
          <p className="text-sloth-muted text-sm mt-1">Your friendly posture reminder</p>
        </header>
      
        <main className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
          {/* Sloth illustration takes most of the space */}
          <div className="flex-1 flex items-center justify-center mb-8">
            <SlothIllustration />
          </div>
          
          {/* Progress tracker */}
          <div className="mb-6">
            <ProgressTracker />
          </div>
          
          {/* Settings */}
          <div className="mb-10">
            <Settings />
          </div>
          
          <footer className="text-center text-xs text-sloth-muted pb-4">
            <p>Slouch Sloth &copy; {new Date().getFullYear()}</p>
          </footer>
        </main>
        
        {/* Notification overlay */}
        <PostureNotification />
        
        {/* Welcome screen */}
        <WelcomeScreen />
      </div>
    </SlothProvider>
  );
};

export default Index;
