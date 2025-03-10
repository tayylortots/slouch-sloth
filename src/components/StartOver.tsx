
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

interface StartOverProps {
  className?: string;
}

const StartOver = ({ className }: StartOverProps) => {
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
          variant="ghost" 
          size="icon"
          className={cn("rounded-md bg-sloth-accent hover:bg-purple-300 hover:text-white group", className)}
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
