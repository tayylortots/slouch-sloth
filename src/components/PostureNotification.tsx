
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSloth } from '@/context/SlothContext';
import { CheckCircle, BellRing } from 'lucide-react';

const PostureNotification = () => {
  const { 
    showNotification, 
    dismissNotification, 
    fixPosture, 
    testFixPosture, 
    isTestNotification 
  } = useSloth();

  // Escape key to dismiss
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && showNotification) {
        dismissNotification();
      }
    };

    window.addEventListener('keydown', handleEscapeKey);
    return () => window.removeEventListener('keydown', handleEscapeKey);
  }, [dismissNotification, showNotification]);

  if (!showNotification) return null;

  const handleFixPosture = () => {
    if (isTestNotification) {
      testFixPosture();
    } else {
      fixPosture();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/10 animate-fade-in">
      <div 
        className="glass rounded-2xl shadow-lg p-6 max-w-md w-full mx-4 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-sloth-accent flex items-center justify-center mb-4">
            <BellRing className="h-6 w-6 text-sloth-primary animate-pulse-subtle" />
          </div>
          <h3 className="text-xl font-medium mb-2">
            {isTestNotification ? "Test Notification" : "Posture Check!"}
          </h3>
          <p className="text-sloth-muted text-center mb-6">
            {isTestNotification 
              ? "This is a test notification. It won't affect your progress." 
              : "Sloth is worried about your posture. Time to sit up straight!"}
          </p>
          
          <div className="flex flex-col w-full gap-3">
            <Button 
              onClick={handleFixPosture}
              className="w-full py-6 text-base bg-sloth-primary hover:bg-sloth-primary/90 transition-all"
            >
              <CheckCircle className="mr-2 h-5 w-5" />
              {isTestNotification ? "Got it!" : "Fixed my posture!"}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={dismissNotification}
              className="w-full py-5 text-sm text-sloth-muted hover:text-sloth-text border-sloth-muted/20"
            >
              {isTestNotification ? "Close" : "Remind me later"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostureNotification;
