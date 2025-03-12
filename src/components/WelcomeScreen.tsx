
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSloth } from '@/context/SlothContext';
import { ArrowRight, Bell, Check, Volume2, VolumeX, Zap, Clock } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';

interface WelcomeScreenProps {
  onClose?: () => void;
}

const WelcomeScreen = ({ onClose }: WelcomeScreenProps) => {
  const [hasSeenWelcome, setHasSeenWelcome] = useState(() => {
    return localStorage.getItem('hasSeenWelcome') === 'true';
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [intervalValue, setIntervalValue] = useState(30); // Default 30 minutes
  
  const { 
    triggerNotification, 
    setSoundNotifications, 
    setNotificationInterval 
  } = useSloth();
  
  const goToNextStep = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    } else {
      dismissWelcome();
    }
  };
  
  const handleSoundToggle = (checked: boolean) => {
    setSoundEnabled(checked);
    setSoundNotifications(checked);
  };
  
  const handleIntervalChange = (value: number[]) => {
    setIntervalValue(value[0]);
  };
  
  const dismissWelcome = () => {
    localStorage.setItem('hasSeenWelcome', 'true');
    setHasSeenWelcome(true);
    
    // Apply the selected interval
    setNotificationInterval(intervalValue);
    
    // Call onClose if provided
    if (onClose) {
      onClose();
    }
    
    // Don't set hasSeenTutorial here so the tutorial shows after welcome
    // localStorage.setItem('hasSeenTutorial', 'true'); - removed
    
    // Force reload the page to make sure the tutorial shows
    if (!onClose) {
      window.location.href = '/app';
    }
  };
  
  // This function is used to manually show the welcome screen
  // even if the user has seen it before
  const resetAndShowWelcome = () => {
    setHasSeenWelcome(false);
    setCurrentStep(1);
    setSoundEnabled(true);
    setIntervalValue(30);
  };
  
  // Expose the reset function to the window object
  React.useEffect(() => {
    // @ts-ignore
    window.resetWelcomeScreen = resetAndShowWelcome;
    
    return () => {
      // @ts-ignore
      delete window.resetWelcomeScreen;
    };
  }, []);
  
  if (hasSeenWelcome && !onClose) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-sloth-light">
      <div className="max-w-md w-full mx-4 animate-fade-in">
        {currentStep === 1 && (
          <>
            <div className="text-center mb-8">
              <div className="h-20 w-20 rounded-full bg-sloth-accent inline-flex items-center justify-center mb-6">
                <Bell className="h-10 w-10 text-sloth-primary animate-pulse-subtle" />
              </div>
              
              <h1 className="text-2xl font-bold mb-2 text-sloth-primary">Welcome to Slouch Sloth! 🦥</h1>
              <p className="text-sloth-muted">Your new posture buddy is here to help</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
              <div className="flex gap-6 mb-6">
                <div className="flex-1 bg-purple-50 p-4 rounded-lg text-center">
                  <Zap className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="font-medium text-sm">Get Reminders</h3>
                </div>
                <div className="flex-1 bg-purple-50 p-4 rounded-lg text-center">
                  <Bell className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="font-medium text-sm">Fix Posture</h3>
                </div>
                <div className="flex-1 bg-purple-50 p-4 rounded-lg text-center">
                  <Check className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="font-medium text-sm">Evolve Sloth</h3>
                </div>
              </div>
              
              <h3 className="font-medium mb-3 text-sloth-primary">How It Works:</h3>
              <p className="mb-5 leading-relaxed">
                You'll get reminders to fix your posture. Each time you respond, 
                Sloth will gradually improve his posture too!
              </p>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-medium mb-2 text-sloth-primary">Sloth's Posture Journey:</h3>
                <div className="flex justify-between items-center">
                  <div className="text-center">
                    <div className="text-xs font-medium mb-1">Stage 1</div>
                    <div className="h-16 w-16 rounded-lg bg-white p-1 shadow-sm">
                      <img src="/lovable-uploads/Stage_1.png" alt="Stage 1" className="h-full w-full object-contain" />
                    </div>
                    <div className="text-xs mt-1">Very slouched</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-purple-300" />
                  <div className="text-center">
                    <div className="text-xs font-medium mb-1">Stage 3</div>
                    <div className="h-16 w-16 rounded-lg bg-white p-1 shadow-sm">
                      <img src="/lovable-uploads/Stage_3.png" alt="Stage 3" className="h-full w-full object-contain" />
                    </div>
                    <div className="text-xs mt-1">Improving</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-purple-300" />
                  <div className="text-center">
                    <div className="text-xs font-medium mb-1">Stage 5</div>
                    <div className="h-16 w-16 rounded-lg bg-white p-1 shadow-sm">
                      <img src="/lovable-uploads/Stage_5.png" alt="Stage 5" className="h-full w-full object-contain" />
                    </div>
                    <div className="text-xs mt-1">Perfect!</div>
                  </div>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={goToNextStep}
              className="w-full py-6 bg-sloth-primary hover:bg-sloth-primary/90 text-lg font-medium rounded-xl"
            >
              Let's Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </>
        )}
        
        {currentStep === 2 && (
          <>
            <div className="text-center mb-8">
              <div className="h-20 w-20 rounded-full bg-sloth-accent inline-flex items-center justify-center mb-6">
                <Clock className="h-10 w-10 text-sloth-primary animate-pulse-subtle" />
              </div>
              
              <h1 className="text-2xl font-bold mb-2 text-sloth-primary">Set Reminder Interval</h1>
              <p className="text-sloth-muted">How often would you like to receive posture reminders?</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
              <div className="p-4 bg-purple-50 rounded-lg mb-4">
                <div className="mb-6">
                  <h3 className="font-medium text-base mb-4 text-sloth-primary">Reminder Interval</h3>
                  <Slider
                    defaultValue={[intervalValue]}
                    min={5}
                    max={120}
                    step={5}
                    onValueChange={handleIntervalChange}
                    className="bg-sloth-accent"
                  />
                  <div className="flex justify-between mt-2 text-sm text-sloth-muted">
                    <span>5 min</span>
                    <span>120 min</span>
                  </div>
                </div>
                
                <div className="text-center mb-2">
                  <span className="font-medium text-xl text-sloth-primary">{intervalValue} minutes</span>
                </div>
                <p className="text-xs text-center text-sloth-muted">
                  You can change this later in settings
                </p>
              </div>
            </div>
            
            <Button 
              onClick={goToNextStep}
              className="w-full py-6 bg-sloth-primary hover:bg-sloth-primary/90 text-lg font-medium rounded-xl"
            >
              Continue
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </>
        )}
        
        {currentStep === 3 && (
          <>
            <div className="text-center mb-8">
              <div className="h-20 w-20 rounded-full bg-sloth-accent inline-flex items-center justify-center mb-6">
                {soundEnabled ? (
                  <Volume2 className="h-10 w-10 text-sloth-primary animate-pulse-subtle" />
                ) : (
                  <VolumeX className="h-10 w-10 text-sloth-primary" />
                )}
              </div>
              
              <h1 className="text-2xl font-bold mb-2 text-sloth-primary">Enable Notifications</h1>
              <p className="text-sloth-muted">Sloth will make a sound when it's time to check your posture!</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {soundEnabled ? (
                    <Volume2 className="h-6 w-6 text-sloth-primary" />
                  ) : (
                    <VolumeX className="h-6 w-6 text-sloth-muted" />
                  )}
                  <div>
                    <h3 className="font-medium">{soundEnabled ? 'Sound enabled' : 'Sound disabled'}</h3>
                    <p className="text-xs text-sloth-muted">You can change this later in settings</p>
                  </div>
                </div>
                <Switch 
                  checked={soundEnabled}
                  onCheckedChange={handleSoundToggle}
                />
              </div>
              
              <div className="mt-6 text-center">
                <Button 
                  onClick={() => {
                    if (soundEnabled) {
                      triggerNotification(true);
                    }
                  }}
                  variant="outline-purple"
                  className="mb-2"
                >
                  Test Notification
                </Button>
                <p className="text-xs text-sloth-muted">Click to hear what the notification sounds like</p>
              </div>
            </div>
            
            <Button 
              onClick={dismissWelcome}
              className="w-full py-6 bg-sloth-primary hover:bg-sloth-primary/90 text-lg font-medium rounded-xl"
            >
              Start My Posture Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default WelcomeScreen;
