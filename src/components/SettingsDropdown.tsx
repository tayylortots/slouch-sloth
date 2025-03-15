
import React from 'react';
import { useSloth } from '@/context/SlothContext';
import { Button } from '@/components/ui/button';
import { Settings, Bell, Volume2, VolumeX, Shuffle, Check } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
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
  
  const [draftInterval, setDraftInterval] = React.useState(notificationInterval);
  const [draftSoundEnabled, setDraftSoundEnabled] = React.useState(soundEnabled);
  const [draftRandomizationEnabled, setDraftRandomizationEnabled] = React.useState(randomizationEnabled);
  
  React.useEffect(() => {
    if (open) {
      setDraftInterval(notificationInterval);
      setDraftSoundEnabled(soundEnabled);
      setDraftRandomizationEnabled(randomizationEnabled);
      setSettingsChanged(false);
    }
  }, [open, notificationInterval, soundEnabled, randomizationEnabled]);
  
  const handleIntervalChange = (value: number[]) => {
    setDraftInterval(value[0]);
    setSettingsChanged(true);
  };
  
  const handleSoundToggle = (checked: boolean) => {
    setDraftSoundEnabled(checked);
    setSettingsChanged(true);
  };
  
  const handleRandomizeToggle = (checked: boolean) => {
    setDraftRandomizationEnabled(checked);
    setSettingsChanged(true);
  };
  
  const handleTestNotification = () => {
    triggerNotification(true);
  };

  const handleConfirm = () => {
    setNotificationInterval(draftInterval);
    setSoundNotifications(draftSoundEnabled);
    setRandomizationEnabled(draftRandomizationEnabled);
    setSettingsChanged(false);
    setOpen(false);
    
    toast.success("Settings saved successfully", {
      position: "bottom-left",
      duration: 3000,
    });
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
        
        <DialogContent className="bg-white border-none max-w-sm">
          <DialogHeader className="flex items-center justify-between">
            <DialogTitle className="flex items-center">
              <Settings className="h-4 w-4 text-sloth-primary mr-2" />
              <span>Settings</span>
            </DialogTitle>
            <DialogDescription className="sr-only">
              Adjust your notification settings
            </DialogDescription>
          </DialogHeader>
          
          <div className="pt-4 border-t border-sloth-accent/30 mt-1">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Bell className="h-4 w-4 text-sloth-primary mr-2" />
                  <h3 className="text-sm font-medium">Reminder Interval</h3>
                </div>
                <span className="text-sm font-medium bg-sloth-accent px-2 py-1 rounded-full text-sloth-primary">
                  {draftInterval} min
                </span>
              </div>
              
              <div className={cn(
                "transition-opacity duration-200",
                draftRandomizationEnabled ? "opacity-50" : "opacity-100"
              )}>
                <Slider 
                  value={[draftInterval]} 
                  min={2} 
                  max={60} 
                  step={1}
                  onValueChange={handleIntervalChange}
                  className={cn(
                    "mt-2", 
                    draftRandomizationEnabled && "cursor-not-allowed"
                  )}
                  disabled={draftRandomizationEnabled}
                />
                
                <div className="flex justify-between mt-1 text-xs text-sloth-muted">
                  <span>2 min</span>
                  <span>60 min</span>
                </div>
                
                {draftRandomizationEnabled && (
                  <p className="text-xs text-red-500 mt-2 text-center">
                    <strong>Note:</strong> Slider is disabled when randomization is on
                  </p>
                )}
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Shuffle className="h-4 w-4 text-sloth-primary mr-2" />
                  <h3 className="text-sm font-medium">Randomize Reminders</h3>
                </div>
                <Switch 
                  checked={draftRandomizationEnabled}
                  onCheckedChange={handleRandomizeToggle}
                />
              </div>
              {draftRandomizationEnabled && (
                <p className="text-xs text-sloth-muted mt-1 ml-6">
                  Random intervals between 2 minutes and 30 minutes
                </p>
              )}
            </div>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  {draftSoundEnabled ? (
                    <Volume2 className="h-4 w-4 text-sloth-primary mr-2" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-sloth-muted mr-2" />
                  )}
                  <h3 className="text-sm font-medium">Sound Notifications</h3>
                </div>
                <Switch 
                  checked={draftSoundEnabled}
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
