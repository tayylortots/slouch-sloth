
import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { cn } from '@/lib/utils';

// Map each stage to its corresponding sloth image
const slothImages = {
  1: '/lovable-uploads/Stage 1.png', // Most hunched (stage 1)
  2: '/lovable-uploads/Stage 2.png', // Stage 2 (still pretty hunched)
  3: '/lovable-uploads/Stage 3.png', // Stage 3 (slightly hunched)
  4: '/lovable-uploads/Stage 4.png', // Stage 4 (almost straight)
  5: '/lovable-uploads/Stage 5.png'  // Perfect posture (stage 5)
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [imageError, setImageError] = useState(false);
  
  // Clear image error state when stage changes
  useEffect(() => {
    setImageError(false);
    console.log('Stage changed to:', stage);
  }, [stage]);
  
  const currentImagePath = slothImages[stage];
  
  // Debug the current stage and image path
  console.log('Current stage:', stage, 'Image path:', currentImagePath);
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Display the sloth image or error message */}
      <div className="relative">
        {currentImagePath && !imageError ? (
          <img 
            src={currentImagePath} 
            alt={`Sloth at posture stage ${stage}`}
            className="w-full h-auto max-w-xs relative z-10" // Changed from max-w-md to max-w-xs (25% smaller)
            onError={(e) => {
              console.error('Image failed to load:', (e.target as HTMLImageElement).src);
              setImageError(true);
            }}
          />
        ) : (
          <div className="w-full h-64 max-w-xs flex flex-col items-center justify-center bg-gray-100 rounded-md relative z-10 p-4"> {/* Changed from max-w-md to max-w-xs */}
            <p className="text-gray-500 mb-4">Sloth image could not be loaded 🦥</p>
            <div className="text-xs text-gray-400 text-center">
              <p>Failed to load image for stage {stage}</p>
              <p className="mt-1 break-all">Attempted URL: {currentImagePath}</p>
              <p className="mt-4">Please ensure the images exist in public/lovable-uploads/ directory</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlothIllustration;
