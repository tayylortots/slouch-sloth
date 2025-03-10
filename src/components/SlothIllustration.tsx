
import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';

// Map each stage to its corresponding sloth image filename
const slothImages = {
  1: 'Stage_1.png', // Most hunched (stage 1)
  2: 'Stage_2.png', // Stage 2 (still pretty hunched)
  3: 'Stage_3.png', // Stage 3 (slightly hunched)
  4: 'Stage_4.png', // Stage 4 (almost straight)
  5: 'Stage_5.png'  // Perfect posture (stage 5)
};

// Utility function to get correct image path
const getImagePath = (filename: string): string => {
  return `/lovable-uploads/${filename}`;
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [errorDetails, setErrorDetails] = useState<string>('');
  
  useEffect(() => {
    // Reset error state when stage changes
    setImageError(false);
    setErrorDetails('');
    
    // Get the filename for the current stage
    const filename = slothImages[stage];
    
    // Set the image source directly without checking if it loads
    // This approach works better with the browser cache after refresh
    const path = getImagePath(filename);
    setImageSrc(path);
    
    // Log for debugging
    console.log(`Setting sloth image src to: ${path}`);
    
  }, [stage]);
  
  // Handle image loading errors
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    const errorMsg = `Failed to load sloth image from: ${imageSrc}. Image src: ${target.src}, Complete path: ${window.location.origin}${imageSrc}`;
    console.error(errorMsg);
    setErrorDetails(errorMsg);
    setImageError(true);
  };
  
  // Determine the appropriate size class based on the stage
  const getImageSizeClass = () => {
    return stage === 1 
      ? "w-full h-auto max-w-[170px]" // Smaller size for stage 1
      : "w-full h-auto max-w-[160px]"; // Smaller size for stages 2-5
  };
  
  return (
    <div className="relative w-full h-full flex items-center justify-center py-2">
      <div className="relative">
        {imageSrc && !imageError ? (
          <img 
            src={imageSrc} 
            alt={`Sloth at posture stage ${stage}`}
            className={getImageSizeClass()}
            onError={handleImageError}
          />
        ) : (
          <div className={`h-56 flex flex-col items-center justify-center bg-gray-100 rounded-md relative z-10 p-4 ${getImageSizeClass()}`}>
            <p className="text-gray-500 mb-4">Sloth image could not be loaded 🦥</p>
            <div className="text-xs text-gray-400 text-center">
              <p>Failed to load image for stage {stage}</p>
              <p className="mt-2 text-red-400">{errorDetails}</p>
              <p className="mt-4">Make sure the images exist in the public/lovable-uploads/ directory</p>
              <p className="mt-2">Try refreshing the page or check the console for more details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlothIllustration;
