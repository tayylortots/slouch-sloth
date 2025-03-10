
import React, { useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { Button } from '@/components/ui/button';
import { Settings, Bell, ChevronDown, ChevronUp, Volume2, VolumeX, Shuffle } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

interface SettingsDropdownProps {
  className?: string;
}

const SettingsDropdown = ({ className }: SettingsDropdownProps) => {
  const { 
    notificationInterval, 
    setNotificationInterval, 
    triggerNotification,
    soundEnabled,
    setSoundNotifications,
    randomizationEnabled,
    setRandomizationEnabled
  } = useSloth();
  
  const [isOpen, setIsOpen] = useState(false);
  
  const handleIntervalChange = (value: number[]) => {
    setNotificationInterval(value[0]);
  };
  
  const handleSoundToggle = (checked: boolean) => {
    setSoundNotifications(checked);
  };
  
  const handleRandomizeToggle = (checked: boolean) => {
    setRandomizationEnabled(checked);
  };
  
  const handleTestNotification = () => {
    triggerNotification(true); // Explicitly mark as test notification
  };
  
  return (
    <div className={cn("relative", className)}>
      <Button 
        variant="ghost" 
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-md bg-sloth-accent hover:bg-purple-300 hover:text-white group"
      >
        <Settings className="h-5 w-5 text-purple-400 group-hover:text-white" />
      </Button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-[280px] glass rounded-xl overflow-hidden z-20 shadow-lg">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Settings className="h-4 w-4 text-sloth-primary mr-2" />
                <h3 className="text-sm font-medium">Settings</h3>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsOpen(false)}
                className="h-6 w-6"
              >
                <ChevronUp className="h-4 w-4 text-sloth-muted" />
              </Button>
            </div>
            
            <div className="pt-4 border-t border-sloth-accent/30 mt-1">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Bell className="h-4 w-4 text-sloth-primary mr-2" />
                    <h3 className="text-sm font-medium">Reminder Interval</h3>
                  </div>
                  <span className="text-sm font-medium bg-sloth-accent px-2 py-1 rounded-full text-sloth-primary">
                    {notificationInterval} min
                  </span>
                </div>
                
                <Slider 
                  defaultValue={[notificationInterval]} 
                  min={5} 
                  max={60} 
                  step={5}
                  onValueChange={handleIntervalChange}
                  className="mt-2"
                  disabled={randomizationEnabled}
                />
                
                <div className="flex justify-between mt-1 text-xs text-sloth-muted">
                  <span>5 min</span>
                  <span>60 min</span>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Shuffle className="h-4 w-4 text-sloth-primary mr-2" />
                    <h3 className="text-sm font-medium">Randomize Reminders</h3>
                  </div>
                  <Switch 
                    checked={randomizationEnabled}
                    onCheckedChange={handleRandomizeToggle}
                  />
                </div>
                {randomizationEnabled && (
                  <p className="text-xs text-sloth-muted mt-1 ml-6">
                    Random intervals between 25 minutes and 2 hours
                  </p>
                )}
              </div>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    {soundEnabled ? (
                      <Volume2 className="h-4 w-4 text-sloth-primary mr-2" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-sloth-muted mr-2" />
                    )}
                    <h3 className="text-sm font-medium">Sound Notifications</h3>
                  </div>
                  <Switch 
                    checked={soundEnabled}
                    onCheckedChange={handleSoundToggle}
                  />
                </div>
              </div>
              
              <Button 
                variant="outline-purple" 
                onClick={handleTestNotification}
                className="w-full"
              >
                Test Notification
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsDropdown;
