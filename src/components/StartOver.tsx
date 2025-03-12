
import React, { useState } from 'react';
import { RefreshCcw } from 'lucide-react';
import { useSloth } from '@/context/SlothContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from '@/components/ui/button';

const StartOver = ({ className }: { className?: string }) => {
  const { resetProgress, resetTimer } = useSloth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  
  const handleReset = () => {
    // Reset the progress
    resetProgress();
    
    // Reset the timer
    resetTimer();
    
    // Reset welcome and tutorial flags
    localStorage.removeItem('hasSeenWelcome');
    localStorage.removeItem('hasSeenTutorial');
    
    // Close the dialog
    setOpen(false);
    
    // Navigate to home page
    navigate('/');
  };
  
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button 
          variant="ghost" 
          className={cn("rounded-md bg-sloth-accent p-2 transition-colors hover:bg-purple-300 hover:text-white group", className)}
        >
          <RefreshCcw className="h-5 w-5 text-purple-400 group-hover:text-white" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="glass">
        <AlertDialogHeader>
          <AlertDialogTitle>Start over?</AlertDialogTitle>
          <AlertDialogDescription>
            This will reset your progress to Stage 1. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleReset}>Start Over</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default StartOver;
