
import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { cn } from '@/lib/utils';

// Note: These would be replaced with actual illustrations from the user
const slothImages = {
  1: '/placeholder.svg', // Most hunched
  2: '/placeholder.svg',
  3: '/placeholder.svg',
  4: '/placeholder.svg',
  5: '/placeholder.svg'  // Perfect posture
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [prevStage, setPrevStage] = useState(stage);
  const [showOldSloth, setShowOldSloth] = useState(false);
  
  // Handle animation between stages
  useEffect(() => {
    if (stage !== prevStage) {
      setPrevStage(prevStage);
      setShowOldSloth(true);
      
      // Start transition
      setTimeout(() => {
        setShowOldSloth(false);
        setPrevStage(stage);
      }, 2000);
    }
  }, [stage, prevStage]);
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Current sloth illustration */}
      <div 
        className={cn(
          "transition-all duration-500 relative",
          celebrating && "animate-celebrate",
          isEvolutionAnimating && "animate-fade-out",
          !isEvolutionAnimating && "animate-float"
        )}
      >
        <img 
          src={slothImages[stage]} 
          alt={`Sloth at posture stage ${stage}`}
          className="w-full h-auto max-w-md relative z-10"
        />
        
        {/* Glow effect behind sloth */}
        <div className={cn(
          "absolute inset-0 bg-sloth-primary/10 blur-3xl rounded-full -z-10 opacity-70",
          celebrating && "animate-pulse-subtle"
        )} />
      </div>
      
      {/* Previous sloth for transition animation */}
      {isEvolutionAnimating && (
        <div className="absolute inset-0 flex items-center justify-center animate-scale-up">
          <img 
            src={slothImages[stage + 1 > 5 ? 5 : stage + 1]} 
            alt={`Sloth evolving to stage ${stage + 1}`}
            className="w-full h-auto max-w-md opacity-0 animate-fade-in" 
            style={{ animationDelay: '1s' }}
          />
        </div>
      )}
      
      {/* Celebration particles */}
      {celebrating && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 rounded-full bg-sloth-primary"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.7 + 0.3,
                transform: `scale(${Math.random() + 0.5})`,
                animation: `fade-out ${Math.random() * 2 + 1}s forwards`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SlothIllustration;
