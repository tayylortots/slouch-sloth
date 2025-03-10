
import React, { useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { Button } from '@/components/ui/button';
import { Settings as SettingsIcon, Bell, ChevronDown, ChevronUp, Volume2, VolumeX, Shuffle, HelpCircle } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

const Settings = () => {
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
  
  const handleShowWelcomeGuide = () => {
    // @ts-ignore
    if (window.resetWelcomeScreen) {
      // @ts-ignore
      window.resetWelcomeScreen();
    }
  };
  
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="glass rounded-xl overflow-hidden transition-all">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-4 flex items-center justify-between hover:bg-white/50 transition-colors"
        >
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-sloth-accent flex items-center justify-center mr-3">
              <SettingsIcon className="h-4 w-4 text-sloth-primary" />
            </div>
            <span className="font-medium">Settings</span>
          </div>
          {isOpen ? (
            <ChevronUp className="h-5 w-5 text-sloth-muted" />
          ) : (
            <ChevronDown className="h-5 w-5 text-sloth-muted" />
          )}
        </button>
        
        <div 
          className={cn(
            "overflow-hidden transition-all",
            isOpen ? "max-h-[600px] p-4 pt-0" : "max-h-0"
          )}
        >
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
            
            <div className="space-y-3">
              <Button 
                variant="outline" 
                onClick={triggerNotification}
                className="w-full border-sloth-accent/60 text-sloth-primary hover:bg-sloth-accent/20 hover:text-sloth-primary"
              >
                Test Notification
              </Button>
              
              <Button 
                variant="outline" 
                onClick={handleShowWelcomeGuide}
                className="w-full border-sloth-accent/60 text-sloth-primary hover:bg-sloth-accent/20 hover:text-sloth-primary flex items-center justify-center"
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                Show Welcome Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
