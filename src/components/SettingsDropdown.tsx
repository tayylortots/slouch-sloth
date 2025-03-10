
import React from 'react';
import { useSloth } from '@/context/SlothContext';
import { Button } from '@/components/ui/button';
import { Settings, Bell, Volume2, VolumeX, Shuffle, Check, X } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose
} from '@/components/ui/dialog';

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
  
  const [open, setOpen] = React.useState(false);
  const [settingsChanged, setSettingsChanged] = React.useState(false);
  
  const handleIntervalChange = (value: number[]) => {
    setNotificationInterval(value[0]);
    setSettingsChanged(true);
  };
  
  const handleSoundToggle = (checked: boolean) => {
    setSoundNotifications(checked);
    setSettingsChanged(true);
  };
  
  const handleRandomizeToggle = (checked: boolean) => {
    setRandomizationEnabled(checked);
    setSettingsChanged(true);
  };
  
  const handleTestNotification = () => {
    triggerNotification(true); // Explicitly mark as test notification
  };

  const handleConfirm = () => {
    setSettingsChanged(false);
    setOpen(false);
  };
  
  return (
    <div className={cn("relative", className)}>
      <Dialog open={open} onOpenChange={setOpen}>
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setOpen(true)}
          className="rounded-md bg-sloth-accent hover:bg-purple-300 hover:text-white group"
        >
          <Settings className="h-5 w-5 text-purple-400 group-hover:text-white" />
        </Button>
        
        <DialogContent className="glass border-none max-w-sm">
          <DialogHeader className="flex items-center justify-between">
            <DialogTitle className="flex items-center">
              <Settings className="h-4 w-4 text-sloth-primary mr-2" />
              <span>Settings</span>
            </DialogTitle>
            <DialogDescription className="sr-only">
              Adjust your notification settings
            </DialogDescription>
            <DialogClose className="inline-flex h-7 w-7 appearance-none items-center justify-center rounded-md text-sm font-medium opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
          </DialogHeader>
          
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
                value={[notificationInterval]} 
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
            
            <div className="flex flex-col gap-3">
              <Button 
                variant="outline-purple" 
                onClick={handleTestNotification}
                className="w-full"
              >
                Test Notification
              </Button>
              
              <Button 
                variant="white" 
                onClick={handleConfirm}
                className={cn(
                  "w-full flex items-center justify-center",
                  !settingsChanged && "opacity-50 pointer-events-none"
                )}
                disabled={!settingsChanged}
              >
                <Check className="mr-1" />
                Confirm Settings
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SettingsDropdown;
