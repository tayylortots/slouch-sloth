
import React, { useState, useEffect } from 'react';
import { useSloth } from '@/context/SlothContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Trophy } from 'lucide-react';
import Confetti from './Confetti';

const CongratulationsModal = () => {
  const { stage, showFinalCongratulations, dismissFinalCongratulations } = useSloth();
  const [showConfetti, setShowConfetti] = useState(false);
  
  useEffect(() => {
    if (showFinalCongratulations) {
      setShowConfetti(true);
    }
  }, [showFinalCongratulations]);
  
  const handleDialogClose = (open: boolean) => {
    if (!open) {
      dismissFinalCongratulations();
    }
  };
  
  return (
    <>
      <Confetti active={showConfetti} />
      
      <Dialog open={showFinalCongratulations} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader className="text-center">
            <div className="mx-auto my-2 w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
              <Trophy className="h-8 w-8 text-purple-500" />
            </div>
            <DialogTitle className="text-xl text-center mt-4">Congratulations!</DialogTitle>
          </DialogHeader>
          
          <div className="text-center mb-6 mt-2">
            <p className="text-slate-700">
              You've reached the last stage. You've corrected Sloth's posture, but feel free to continue using Slouch Sloth.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CongratulationsModal;
