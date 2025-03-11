
import React, { useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { Progress } from '@/components/ui/progress';
import { Check, ChevronRight, InfoIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ProgressTracker = () => {
  const { stage, clicks, clicksToNextStage, totalClicks } = useSloth();
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  
  // Calculate percentage for current stage
  const calculateProgress = () => {
    if (stage === 5) return 100; // Final stage
    
    const threshold = {
      1: 9,    // Stage 1: 9 clicks
      2: 24,   // Stage 2: 24 clicks
      3: 49,   // Stage 3: 49 clicks
      4: 199,  // Stage 4: 199 clicks
    }[stage];
    
    return Math.round((clicks / threshold) * 100);
  };
  
  return (
    <div className="w-full max-w-md mx-auto">
      {/* Current progress */}
      <div className="bg-white p-5 rounded-xl mb-4 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-1">
            <Tooltip open={isTooltipOpen} onOpenChange={setIsTooltipOpen}>
              <TooltipTrigger asChild>
                <div 
                  onClick={() => setIsTooltipOpen(!isTooltipOpen)} 
                  className="cursor-pointer hover:text-purple-500 transition-colors"
                >
                  <InfoIcon className="h-4 w-4 text-[#1A1F2C] hover:text-purple-500 transition-colors" />
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">Progress is automatically saved</p>
              </TooltipContent>
            </Tooltip>
            <h3 className="font-medium text-sm text-sloth-muted">Current Progress</h3>
          </div>
          {stage < 5 ? (
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-sloth-accent text-sloth-primary">
              {clicks} / {clicks + clicksToNextStage} clicks
            </span>
          ) : (
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-sloth-accent text-sloth-primary">
              Complete!
            </span>
          )}
        </div>
        
        <Progress value={calculateProgress()} className="h-2 bg-sloth-accent" />
        
        <div className="mt-3 text-sm text-sloth-muted flex justify-between">
          <span>Stage {stage}</span>
          {stage < 5 && <span className="flex items-center">Stage {stage + 1} <ChevronRight className="h-3 w-3 ml-1" /></span>}
        </div>
      </div>
      
      {/* Stages tracker */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <h3 className="font-medium text-sm text-sloth-muted mb-4">Posture Journey</h3>
        
        <div className="flex items-center justify-between relative mb-1">
          {/* Line connecting stages */}
          <div className="absolute left-5 right-5 top-1/2 h-0.5 bg-sloth-accent -z-10" />
          
          {/* Stage dots */}
          {[1, 2, 3, 4, 5].map((stageNum) => (
            <div 
              key={stageNum}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                stageNum <= stage 
                  ? "bg-sloth-primary border-sloth-primary text-white" 
                  : "bg-white border-sloth-accent text-sloth-muted"
              )}
            >
              {stageNum < stage ? (
                <Check className="h-4 w-4" />
              ) : (
                <span className="text-sm font-medium">{stageNum}</span>
              )}
            </div>
          ))}
        </div>
        
        <div className="flex justify-between mt-1 px-1.5 text-xs text-sloth-muted">
          <span>Start</span>
          <span className="ml-auto">Perfect</span>
        </div>
        
        <div className="mt-6 pt-4 border-t border-sloth-accent/30">
          <div className="flex justify-between">
            <span className="text-sm text-sloth-muted">Total posture fixes:</span>
            <span className="font-medium">{totalClicks}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
