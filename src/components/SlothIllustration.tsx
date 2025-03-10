
import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { cn } from '@/lib/utils';

// Map each stage to its corresponding sloth image
const slothImages = {
  1: '/lovable-uploads/7e3ede7d-d927-4ce5-9eeb-66809d07c6ea.png', // Most hunched (stage 1)
  2: '/lovable-uploads/8f907c7b-ef98-4827-82c9-124468715075.png', // Stage 2 (still pretty hunched)
  3: '/lovable-uploads/0eaeb9ce-4487-43e1-a4c0-84461dcbad8f.png', // Stage 3 (slightly hunched)
  4: '/lovable-uploads/53f3b408-15b0-4983-8938-0d27bfdd6da0.png', // Stage 4 (almost straight)
  5: '/lovable-uploads/79b78c21-7c76-4519-aeb0-9542d591756f.png'  // Perfect posture (stage 5)
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [prevStage, setPrevStage] = useState(stage);
  const [showOldSloth, setShowOldSloth] = useState(false);
  const [imageError, setImageError] = useState(false);
  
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
  
  // Clear image error state when stage changes
  useEffect(() => {
    setImageError(false);
  }, [stage]);
  
  // Debug the current stage and image path
  console.log('Current stage:', stage, 'Image path:', slothImages[stage]);
  
  // Correctly build the image URL with the full path
  const imageUrl = slothImages[stage];
  
  // Preload image
  useEffect(() => {
    const preloadImage = () => {
      const img = new Image();
      img.src = imageUrl;
      img.onload = () => console.log('Image preloaded successfully:', imageUrl);
      img.onerror = (e) => console.error('Image preload failed:', e);
    };
    
    if (imageUrl) {
      preloadImage();
    }
  }, [imageUrl]);
  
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
        {imageUrl && !imageError ? (
          <img 
            src={imageUrl} 
            alt={`Sloth at posture stage ${stage}`}
            className="w-full h-auto max-w-md relative z-10"
            onError={(e) => {
              console.error('Image failed to load:', e, 'URL:', imageUrl);
              setImageError(true);
            }}
          />
        ) : (
          <div className="w-full h-64 max-w-md flex flex-col items-center justify-center bg-gray-100 rounded-md relative z-10 p-4">
            <p className="text-gray-500 mb-4">Sloth is taking a nap... 🦥</p>
            <div className="text-xs text-gray-400 text-center">
              <p>Failed to load image for stage {stage}</p>
              <p className="mt-1 break-all">Attempted URL: {imageUrl}</p>
              <p className="mt-4">Try checking if the image exists at this path in the public folder</p>
            </div>
          </div>
        )}
        
        {/* Glow effect behind sloth */}
        <div className={cn(
          "absolute inset-0 bg-sloth-primary/10 blur-3xl rounded-full -z-10 opacity-70",
          celebrating && "animate-pulse-subtle"
        )} />
      </div>
      
      {/* Previous sloth for transition animation */}
      {isEvolutionAnimating && (
        <div className="absolute inset-0 flex items-center justify-center animate-scale-up">
          {slothImages[stage + 1 > 5 ? 5 : stage + 1] && (
            <img 
              src={slothImages[stage + 1 > 5 ? 5 : stage + 1]} 
              alt={`Sloth evolving to stage ${stage + 1}`}
              className="w-full h-auto max-w-md opacity-0 animate-fade-in" 
              style={{ animationDelay: '1s' }}
              onError={(e) => {
                console.error('Evolution image failed to load:', e);
              }}
            />
          )}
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
