import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';
import { cn } from '@/lib/utils';

// Map each stage to its corresponding sloth image
// Images should be in the public/lovable-uploads directory
const slothImages = {
  1: 'lovable-uploads/946d15ac-7d87-4938-a174-2da331010823.png', // Most hunched (stage 1)
  2: 'lovable-uploads/8f907c7b-ef98-4827-82c9-124468715075.png', // Stage 2 (still pretty hunched)
  3: 'lovable-uploads/0eaeb9ce-4487-43e1-a4c0-84461dcbad8f.png', // Stage 3 (slightly hunched)
  4: 'lovable-uploads/53f3b408-15b0-4983-8938-0d27bfdd6da0.png', // Stage 4 (almost straight)
  5: 'lovable-uploads/4d745f41-720e-4b92-9279-4989337849e3.png'  // Perfect posture (stage 5) - updated to new image
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [imageError, setImageError] = useState(false);
  
  // Clear image error state when stage changes
  useEffect(() => {
    setImageError(false);
    console.log('Stage changed to:', stage);
  }, [stage]);
  
  // Get the complete image URL
  const getImageUrl = (path: string) => {
    // Ensure the path starts with a slash if it doesn't already
    return path.startsWith('/') ? path : `/${path}`;
  };
  
  const currentImagePath = slothImages[stage];
  const fullImageUrl = currentImagePath ? getImageUrl(currentImagePath) : '';
  
  // Debug the current stage and image path
  console.log('Current stage:', stage, 'Image path:', fullImageUrl);
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Display the sloth image or error message */}
      <div className="relative">
        {currentImagePath && !imageError ? (
          <img 
            src={fullImageUrl} 
            alt={`Sloth at posture stage ${stage}`}
            className="w-full h-auto max-w-md relative z-10"
            onError={(e) => {
              console.error('Image failed to load:', (e.target as HTMLImageElement).src);
              setImageError(true);
            }}
          />
        ) : (
          <div className="w-full h-64 max-w-md flex flex-col items-center justify-center bg-gray-100 rounded-md relative z-10 p-4">
            <p className="text-gray-500 mb-4">Sloth image could not be loaded 🦥</p>
            <div className="text-xs text-gray-400 text-center">
              <p>Failed to load image for stage {stage}</p>
              <p className="mt-1 break-all">Attempted URL: {fullImageUrl}</p>
              <p className="mt-4">Please ensure the images exist in public/lovable-uploads/ directory</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlothIllustration;
