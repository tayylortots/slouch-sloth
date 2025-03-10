
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSloth } from '@/context/SlothContext';
import { ArrowRight, Bell, Check } from 'lucide-react';

const WelcomeScreen = () => {
  const [hasSeenWelcome, setHasSeenWelcome] = useState(() => {
    return localStorage.getItem('hasSeenWelcome') === 'true';
  });
  
  const { triggerNotification } = useSloth();
  
  const dismissWelcome = () => {
    localStorage.setItem('hasSeenWelcome', 'true');
    setHasSeenWelcome(true);
    
    // Trigger first notification after a short delay
    setTimeout(() => {
      triggerNotification();
    }, 3000);
  };
  
  if (hasSeenWelcome) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-sloth-light">
      <div className="max-w-md w-full mx-4 animate-fade-in">
        <div className="text-center mb-10">
          <div className="h-20 w-20 rounded-full bg-sloth-accent inline-flex items-center justify-center mb-6">
            <Bell className="h-10 w-10 text-sloth-primary animate-pulse-subtle" />
          </div>
          
          <h1 className="text-2xl font-medium mb-2">Welcome to Posture Pal</h1>
          <p className="text-sloth-muted">Meet your new posture buddy</p>
        </div>
        
        <div className="glass rounded-2xl p-6 mb-8">
          <p className="mb-6 leading-relaxed">
            Periodically, you'll get a notification with a sound, reminding you to fix Sloth's posture! 
            When you click the 'Fixed my Posture!' button from this pop-up, you'll see Sloth fix his posture too.
          </p>
          
          <div className="text-sloth-muted text-sm">
            <p className="font-medium mb-2">Sloth's Posture Journey:</p>
            <ul className="space-y-3">
              {[1, 2, 3, 4, 5].map((stage) => (
                <li key={stage} className="flex items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                    stage === 1 ? 'bg-sloth-primary text-white' : 'bg-sloth-accent/50 text-sloth-muted'
                  }`}>
                    {stage === 1 ? <Check className="h-3.5 w-3.5" /> : stage}
                  </div>
                  <span>
                    Stage {stage}: {stage === 1 ? 'Starting point (very hunched)' : 
                    stage === 5 ? 'Perfect posture' : `Less hunched than stage ${stage-1}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <Button 
          onClick={dismissWelcome}
          className="w-full py-6 bg-sloth-primary hover:bg-sloth-primary/90 text-lg"
        >
          Get Started
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
