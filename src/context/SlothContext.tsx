import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from "sonner";

export type SlothStage = 1 | 2 | 3 | 4 | 5;

interface SlothContextType {
  stage: SlothStage;
  clicks: number;
  clicksToNextStage: number;
  totalClicks: number;
  fixPosture: () => void;
  testFixPosture: () => void;
  showNotification: boolean;
  dismissNotification: () => void;
  triggerNotification: (isTest?: boolean) => void;
  celebrating: boolean;
  notificationInterval: number; 
  setNotificationInterval: (minutes: number) => void;
  isEvolutionAnimating: boolean;
  soundEnabled: boolean;
  setSoundNotifications: (enabled: boolean) => void;
  resetProgress: () => void;
  randomizationEnabled: boolean;
  setRandomizationEnabled: (enabled: boolean) => void;
  showFinalCongratulations: boolean;
  dismissFinalCongratulations: () => void;
  isTestNotification: boolean;
  nextReminderTime: number | null;
}

const stageThresholds = {
  1: 9,    // Stage 1 to 2: 9 clicks
  2: 24,   // Stage 2 to 3: 24 clicks
  3: 49,   // Stage 3 to 4: 49 clicks
  4: 199,  // Stage 4 to 5: 199 clicks
  5: Infinity // Final stage
};

const SlothContext = createContext<SlothContextType | undefined>(undefined);

export const SlothProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stage, setStage] = useState<SlothStage>(() => {
    const savedStage = localStorage.getItem('slothStage');
    return savedStage ? Number(savedStage) as SlothStage : 1;
  });
  
  const [clicks, setClicks] = useState(() => {
    const savedClicks = localStorage.getItem('slothClicks');
    return savedClicks ? Number(savedClicks) : 0;
  });
  
  const [totalClicks, setTotalClicks] = useState(() => {
    const savedTotal = localStorage.getItem('slothTotalClicks');
    return savedTotal ? Number(savedTotal) : 0;
  });
  
  const [notificationInterval, setNotificationInterval] = useState(() => {
    const savedInterval = localStorage.getItem('notificationInterval');
    return savedInterval ? Number(savedInterval) : 30; // Default 30 minutes
  });
  
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const savedSoundSetting = localStorage.getItem('soundEnabled');
    return savedSoundSetting ? savedSoundSetting === 'true' : true; // Default to true
  });
  
  const [randomizationEnabled, setRandomizationEnabled] = useState(() => {
    const savedRandomization = localStorage.getItem('randomizationEnabled');
    return savedRandomization ? savedRandomization === 'true' : false; // Default to false
  });
  
  const [showNotification, setShowNotification] = useState(false);
  const [isTestNotification, setIsTestNotification] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [isEvolutionAnimating, setIsEvolutionAnimating] = useState(false);
  const [currentTimer, setCurrentTimer] = useState<NodeJS.Timeout | null>(null);
  
  const [showFinalCongratulations, setShowFinalCongratulations] = useState(() => {
    const hasReachedFinalStage = localStorage.getItem('hasReachedFinalStage');
    const currentStage = localStorage.getItem('slothStage');
    return currentStage === '5' && !hasReachedFinalStage;
  });
  
  const [nextReminderTime, setNextReminderTime] = useState<number | null>(() => {
    const savedNextReminderTime = localStorage.getItem('nextReminderTime');
    if (savedNextReminderTime) {
      const parsedTime = parseInt(savedNextReminderTime);
      const now = new Date().getTime();
      // If saved time is in the future, use it; otherwise, return null
      return parsedTime > now ? parsedTime : null;
    }
    return null;
  });
  
  const clicksToNextStage = stage < 5 ? stageThresholds[stage] - clicks : 0;
  
  useEffect(() => {
    localStorage.setItem('slothStage', String(stage));
    localStorage.setItem('slothClicks', String(clicks));
    localStorage.setItem('slothTotalClicks', String(totalClicks));
    localStorage.setItem('notificationInterval', String(notificationInterval));
    localStorage.setItem('soundEnabled', String(soundEnabled));
    localStorage.setItem('randomizationEnabled', String(randomizationEnabled));
    
    // Save next reminder time to localStorage
    if (nextReminderTime) {
      localStorage.setItem('nextReminderTime', String(nextReminderTime));
    } else {
      localStorage.removeItem('nextReminderTime');
    }
  }, [stage, clicks, totalClicks, notificationInterval, soundEnabled, randomizationEnabled, nextReminderTime]);
  
  const getRandomInterval = () => {
    return Math.floor(Math.random() * (120 - 25 + 1)) + 25; // Random between 25 and 120 minutes
  };
  
  useEffect(() => {
    // Skip setup if there's already a valid timer in progress
    if (nextReminderTime) {
      const now = new Date().getTime();
      if (nextReminderTime > now) {
        // Calculate remaining time
        const timeoutDuration = nextReminderTime - now;
        
        // Set a new timer for the remaining time
        const timerId = setTimeout(() => {
          triggerNotification(false);
          setNextReminderTime(null);
        }, timeoutDuration);
        
        setCurrentTimer(timerId);
        
        // Clean up function
        return () => {
          if (timerId) clearTimeout(timerId);
        };
      }
    }
    
    // Otherwise, set up a new timer if needed
    if (currentTimer) {
      clearTimeout(currentTimer);
    }
    
    if (notificationInterval <= 0) {
      setNextReminderTime(null);
      return;
    }
    
    let timeoutDuration;
    
    if (randomizationEnabled) {
      timeoutDuration = getRandomInterval() * 60 * 1000; // Convert random minutes to milliseconds
      console.log(`Set random reminder for ${timeoutDuration / 60 / 1000} minutes`);
    } else {
      timeoutDuration = notificationInterval * 60 * 1000; // Convert fixed minutes to milliseconds
    }
    
    const nextTime = new Date().getTime() + timeoutDuration;
    setNextReminderTime(nextTime);
    
    const timerId = setTimeout(() => {
      triggerNotification(false);
      setNextReminderTime(null);
    }, timeoutDuration);
    
    setCurrentTimer(timerId);
    
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [notificationInterval, randomizationEnabled, showNotification]);
  
  const setSoundNotifications = (enabled: boolean) => {
    setSoundEnabled(enabled);
  };
  
  const playNotificationSound = () => {
    if (!soundEnabled) return;
    
    try {
      const audio = new Audio('/notification.mp3');
      audio.volume = 0.7; // Set volume to 70%
      
      console.log('Attempting to play notification sound');
      
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log('Notification sound played successfully');
          })
          .catch(error => {
            console.error('Failed to play notification sound:', error);
            toast.error("Couldn't play notification sound. Click to test notifications again.", {
              position: "bottom-right",
              duration: 3000,
            });
          });
      }
    } catch (error) {
      console.error('Error setting up audio:', error);
    }
  };
  
  const triggerNotification = (isTest: boolean = true) => {
    if (isTest) {
      playNotificationSound();
      toast.success("Posture Check! Test notification works correctly.", {
        position: "bottom-left",
        duration: 5000,
        icon: "🦥",
      });
      return;
    }
    
    setIsTestNotification(false);
    setShowNotification(true);
    playNotificationSound();
    
    if (notificationInterval > 0) {
      let timeoutDuration;
      
      if (randomizationEnabled) {
        timeoutDuration = getRandomInterval() * 60 * 1000;
      } else {
        timeoutDuration = notificationInterval * 60 * 1000;
      }
      
      const nextTime = new Date().getTime() + timeoutDuration;
      setNextReminderTime(nextTime);
    }
  };
  
  const dismissNotification = () => {
    setShowNotification(false);
    setIsTestNotification(false);
  };
  
  const fixPosture = () => {
    if (isEvolutionAnimating) return;
    
    dismissNotification();
    
    const newTotalClicks = totalClicks + 1;
    setTotalClicks(newTotalClicks);
    
    const newClicks = clicks + 1;
    
    if (stage < 5 && newClicks >= stageThresholds[stage]) {
      setIsEvolutionAnimating(true);
      
      setTimeout(() => {
        const newStage = (stage + 1) as SlothStage;
        setStage(newStage);
        setClicks(0);
        setCelebrating(true);
        
        if (newStage === 5) {
          const hasReachedFinalStage = localStorage.getItem('hasReachedFinalStage');
          if (!hasReachedFinalStage) {
            setShowFinalCongratulations(true);
          }
        }
        
        toast.success(`Sloth evolved to Stage ${newStage}!`, {
          position: "top-center",
          duration: 5000,
        });
        
        setTimeout(() => {
          setCelebrating(false);
          setIsEvolutionAnimating(false);
        }, 3000);
      }, 2000);
    } else {
      setClicks(newClicks);
    }
  };
  
  const testFixPosture = () => {
    dismissNotification();
  };
  
  const resetProgress = () => {
    setStage(1);
    setClicks(0);
    setTotalClicks(0);
    localStorage.removeItem('hasReachedFinalStage');
    
    toast.success("Your progress has been reset!", {
      position: "top-center",
    });
  };
  
  const dismissFinalCongratulations = () => {
    setShowFinalCongratulations(false);
    localStorage.setItem('hasReachedFinalStage', 'true');
  };
  
  return (
    <SlothContext.Provider
      value={{
        stage,
        clicks,
        clicksToNextStage,
        totalClicks,
        fixPosture,
        testFixPosture,
        showNotification,
        dismissNotification,
        triggerNotification,
        celebrating,
        notificationInterval,
        setNotificationInterval,
        isEvolutionAnimating,
        soundEnabled,
        setSoundNotifications,
        resetProgress,
        randomizationEnabled,
        setRandomizationEnabled,
        showFinalCongratulations,
        dismissFinalCongratulations,
        isTestNotification,
        nextReminderTime,
      }}
    >
      {children}
    </SlothContext.Provider>
  );
};

export const useSloth = (): SlothContextType => {
  const context = useContext(SlothContext);
  if (context === undefined) {
    throw new Error('useSloth must be used within a SlothProvider');
  }
  return context;
};
