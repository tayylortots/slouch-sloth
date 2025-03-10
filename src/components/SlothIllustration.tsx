
import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { cn } from '@/lib/utils';

// Map each stage to its corresponding sloth image
const slothImages = {
  1: '/lovable-uploads/946d15ac-7d87-4938-a174-2da331010823.png', // Most hunched (stage 1) - Updated with new image
  2: '/lovable-uploads/8f907c7b-ef98-4827-82c9-124468715075.png', // Stage 2 (still pretty hunched)
  3: '/lovable-uploads/0eaeb9ce-4487-43e1-a4c0-84461dcbad8f.png', // Stage 3 (slightly hunched)
  4: '/lovable-uploads/53f3b408-15b0-4983-8938-0d27bfdd6da0.png', // Stage 4 (almost straight)
  5: '/lovable-uploads/79b78c21-7c76-4519-aeb0-9542d591756f.png'  // Perfect posture (stage 5)
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [imageError, setImageError] = useState(false);
  
  // Clear image error state when stage changes
  useEffect(() => {
    setImageError(false);
  }, [stage]);
  
  // Debug the current stage and image path
  console.log('Current stage:', stage, 'Image path:', slothImages[stage]);
  
  // Simple direct image rendering
  const imageUrl = slothImages[stage];
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Current sloth illustration - no animations */}
      <div className="relative">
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
      </div>
      
      {/* Removed all animation-related elements */}
    </div>
  );
};

export default SlothIllustration;
