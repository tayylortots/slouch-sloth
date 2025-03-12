
import React, { useState, useEffect } from 'react';
import { useSloth } from '@/context/SlothContext';
import { ClockIcon } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { DevicesMobileIcon } from '@/components/ui/DevicesMobileIcon';

const ReminderCountdown = () => {
  const { notificationInterval, randomizationEnabled, nextReminderTime } = useSloth();
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const isMobile = useIsMobile();
  
  useEffect(() => {
    // If there's no next reminder time, don't show countdown
    if (!nextReminderTime) {
      setTimeRemaining(null);
      return;
    }
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const timeLeft = nextReminderTime - now;
      
      if (timeLeft <= 0) {
        setTimeRemaining(0);
      } else {
        setTimeRemaining(timeLeft);
      }
    };
    
    // Update immediately
    updateCountdown();
    
    // Then update every second
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [nextReminderTime]);
  
  // Format the time remaining
  const formatTimeRemaining = () => {
    if (timeRemaining <= 0) return "Reminder coming soon";
    
    const minutes = Math.floor(timeRemaining / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    // Format with minutes and seconds
    return `${minutes}:${seconds.toString().padStart(2, '0')} until next reminder`;
  };
  
  return (
    <div className="flex flex-col items-center justify-center text-sloth-muted mt-2 mb-4 text-sm max-w-3xl mx-auto w-full">
      {isMobile && (
        <div className="flex items-center justify-center text-yellow-600 mb-2 bg-yellow-100 px-3 py-1 rounded-full text-xs">
          <DevicesMobileIcon className="h-3 w-3 mr-1 inline-block" />
          <span>This experience is better on desktop</span>
        </div>
      )}
      
      {/* Only render the timer if notifications are enabled and we have time data */}
      {notificationInterval > 0 && timeRemaining !== null && (
        <div className="flex items-center justify-center">
          <ClockIcon className="h-4 w-4 mr-1.5 inline-block" />
          <span>{formatTimeRemaining()}</span>
        </div>
      )}
    </div>
  );
};

export default ReminderCountdown;
