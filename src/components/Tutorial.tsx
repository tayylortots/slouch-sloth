
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSloth } from '@/context/SlothContext';
import { 
  Bell, 
  Settings, 
  Timer, 
  BarChart3, 
  ChevronRight, 
  CheckCircle2,
  X
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';

interface TutorialBubbleProps {
  targetRef: React.RefObject<HTMLElement>;
  children: React.ReactNode;
  title: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  onNext: () => void;
  isLast?: boolean;
  onClose: () => void;
}

const TutorialBubble: React.FC<TutorialBubbleProps> = ({
  targetRef,
  children,
  title,
  position,
  onNext,
  isLast = false,
  onClose
}) => {
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const bubbleRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const calculatePosition = () => {
      if (!targetRef.current || !bubbleRef.current) return;
      
      const targetRect = targetRef.current.getBoundingClientRect();
      const bubbleRect = bubbleRef.current.getBoundingClientRect();
      
      let top = 0;
      let left = 0;
      
      // Adjust offsets to ensure tooltips don't cover content
      const horizontalOffset = 15;
      const verticalOffset = 15;
      
      switch (position) {
        case 'top':
          top = targetRect.top - bubbleRect.height - verticalOffset;
          left = targetRect.left + (targetRect.width / 2) - (bubbleRect.width / 2);
          break;
        case 'bottom':
          top = targetRect.bottom + verticalOffset;
          left = targetRect.left + (targetRect.width / 2) - (bubbleRect.width / 2);
          break;
        case 'left':
          top = targetRect.top + (targetRect.height / 2) - (bubbleRect.height / 2);
          left = targetRect.left - bubbleRect.width - horizontalOffset;
          break;
        case 'right':
          top = targetRect.top + (targetRect.height / 2) - (bubbleRect.height / 2);
          left = targetRect.right + horizontalOffset;
          break;
      }
      
      // Ensure the bubble stays within the viewport
      if (left < 10) left = 10;
      if (top < 10) top = 10;
      if (left + bubbleRect.width > window.innerWidth - 10) {
        left = window.innerWidth - bubbleRect.width - 10;
      }
      if (top + bubbleRect.height > window.innerHeight - 10) {
        top = window.innerHeight - bubbleRect.height - 10;
      }
      
      setCoords({ top, left });
    };
    
    calculatePosition();
    
    // Recalculate on window resize
    window.addEventListener('resize', calculatePosition);
    return () => window.removeEventListener('resize', calculatePosition);
  }, [targetRef, position]);
  
  return (
    <div
      ref={bubbleRef}
      className="fixed z-50 bg-white p-4 rounded-xl shadow-xl w-64 animate-fade-in"
      style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-sloth-primary">{title}</h3>
        <button 
          onClick={onClose}
          className="p-1 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="h-4 w-4 text-slate-500" />
        </button>
      </div>
      
      <div className="text-sm text-sloth-muted mb-3">
        {children}
      </div>
      
      <Button 
        onClick={onNext} 
        className="w-full bg-sloth-primary hover:bg-sloth-primary/90"
      >
        {isLast ? 'Finish' : 'Next'} <ChevronRight className="ml-1 h-4 w-4" />
      </Button>
    </div>
  );
};

interface TutorialProps {
  onComplete: () => void;
}

const Tutorial: React.FC<TutorialProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const settingsRef = useRef<HTMLDivElement>(null);
  const reminderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const journeyBarRef = useRef<HTMLDivElement>(null);
  const slothRef = useRef<HTMLDivElement>(null);
  const { triggerNotification } = useSloth();
  
  const totalSteps = 5;
  
  const handleNext = () => {
    if (currentStep >= totalSteps) {
      // After tutorial is complete, trigger the first notification
      setTimeout(() => {
        triggerNotification(false);
      }, 3000);
      onComplete();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };
  
  // Highlight the current element being described
  const getHighlightStyle = (elementRef: React.RefObject<HTMLElement>) => {
    if (!elementRef.current) return {};
    
    const rect = elementRef.current.getBoundingClientRect();
    return {
      top: `${rect.top - 8}px`,
      left: `${rect.left - 8}px`,
      width: `${rect.width + 16}px`, 
      height: `${rect.height + 16}px`
    };
  };
  
  return (
    <>
      {/* Dark overlay */}
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onComplete} />
      
      {/* Reference divs that will be positioned over the actual elements */}
      <div ref={settingsRef} className="fixed z-30" style={{ top: '2.5rem', right: '50%', transform: 'translateX(0.75rem)', width: '30px', height: '30px' }} />
      <div ref={reminderRef} className="fixed z-30" style={{ top: '6.5rem', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '30px' }} />
      <div ref={progressBarRef} className="fixed z-30" style={{ bottom: '12rem', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '30px' }} />
      <div ref={journeyBarRef} className="fixed z-30" style={{ bottom: '8rem', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '30px' }} />
      <div ref={slothRef} className="fixed z-30" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '200px' }} />
      
      {/* Highlight for the current element */}
      {currentStep === 1 && (
        <div 
          className="fixed z-45 rounded-md border-2 border-purple-400 bg-purple-100/30 animate-pulse"
          style={getHighlightStyle(settingsRef)}
        />
      )}
      
      {currentStep === 2 && (
        <div 
          className="fixed z-45 rounded-md border-2 border-purple-400 bg-purple-100/30 animate-pulse"
          style={getHighlightStyle(reminderRef)}
        />
      )}
      
      {currentStep === 3 && (
        <div 
          className="fixed z-45 rounded-md border-2 border-purple-400 bg-purple-100/30 animate-pulse"
          style={getHighlightStyle(progressBarRef)}
        />
      )}
      
      {currentStep === 4 && (
        <div 
          className="fixed z-45 rounded-md border-2 border-purple-400 bg-purple-100/30 animate-pulse"
          style={getHighlightStyle(journeyBarRef)}
        />
      )}
      
      {currentStep === 5 && (
        <div 
          className="fixed z-45 rounded-md border-2 border-purple-400 bg-purple-100/30 animate-pulse"
          style={getHighlightStyle(slothRef)}
        />
      )}
      
      {/* Tutorial bubbles */}
      {currentStep === 1 && (
        <TutorialBubble
          targetRef={settingsRef}
          position="right"
          title="Settings"
          onNext={handleNext}
          onClose={onComplete}
        >
          Click this gear icon to change how often you get reminders or to enable random intervals.
        </TutorialBubble>
      )}
      
      {currentStep === 2 && (
        <TutorialBubble
          targetRef={reminderRef}
          position="right"
          title="Next Reminder"
          onNext={handleNext}
          onClose={onComplete}
        >
          This shows when your next posture reminder will appear. You can change this interval in settings.
        </TutorialBubble>
      )}
      
      {currentStep === 3 && (
        <TutorialBubble
          targetRef={progressBarRef}
          position="right"
          title="Current Progress"
          onNext={handleNext}
          onClose={onComplete}
        >
          This shows your progress toward the next stage. Each time you fix your posture after a reminder, this bar fills up.
        </TutorialBubble>
      )}
      
      {currentStep === 4 && (
        <TutorialBubble
          targetRef={journeyBarRef}
          position="right"
          title="Posture Journey"
          onNext={handleNext}
          onClose={onComplete}
        >
          This tracks your overall improvement from slouching (Stage 1) to perfect posture (Stage 5).
        </TutorialBubble>
      )}
      
      {currentStep === 5 && (
        <TutorialBubble
          targetRef={slothRef}
          position="right"
          title="Meet Your Posture Buddy"
          onNext={handleNext}
          isLast={true}
          onClose={onComplete}
        >
          This is Slouch Sloth! Each time you fix your posture, Sloth will improve his posture too. Help him reach perfect posture!
        </TutorialBubble>
      )}
    </>
  );
};

export default Tutorial;
