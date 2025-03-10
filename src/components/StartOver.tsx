
import React, { useState } from 'react';
import { RefreshCcw } from 'lucide-react';
import { useSloth } from '@/context/SlothContext';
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

const StartOver = () => {
  const { resetProgress } = useSloth();
  const [open, setOpen] = useState(false);
  
  const handleReset = () => {
    resetProgress();
    setOpen(false);
  };
  
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button 
          variant="outline" 
          className="w-full border-sloth-accent/60 text-sloth-primary hover:bg-sloth-accent/20 hover:text-sloth-primary"
        >
          <RefreshCcw className="h-4 w-4 mr-2" />
          Start Over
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
