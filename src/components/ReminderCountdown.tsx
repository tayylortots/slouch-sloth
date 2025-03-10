
import React, { useState, useEffect } from 'react';
import { useSloth } from '@/context/SlothContext';
import { ClockIcon } from 'lucide-react';

const ReminderCountdown = () => {
  const { notificationInterval, randomizationEnabled, nextReminderTime } = useSloth();
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  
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
  
  // If notifications are disabled or we don't have time data yet
  if (notificationInterval <= 0 || timeRemaining === null) {
    return null;
  }
  
  // Format the time remaining
  const formatTimeRemaining = () => {
    if (timeRemaining <= 0) return "Reminder coming soon";
    
    const minutes = Math.floor(timeRemaining / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    if (minutes > 0) {
      return `${minutes} min${minutes !== 1 ? 's' : ''} until next reminder`;
    } else {
      return "Less than a minute until next reminder";
    }
  };
  
  return (
    <div className="flex items-center justify-center text-sloth-muted mt-2 mb-4 text-sm max-w-3xl mx-auto w-full">
      <ClockIcon className="h-4 w-4 mr-1.5 inline-block" />
      <span>{formatTimeRemaining()}</span>
    </div>
  );
};

export default ReminderCountdown;
