
import React, { useEffect, useState } from 'react';
import { useSloth } from '@/context/SlothContext';

// Map each stage to its corresponding sloth image filename
const slothImages = {
  1: 'Stage 1.png', // Most hunched (stage 1)
  2: 'Stage 2.png', // Stage 2 (still pretty hunched)
  3: 'Stage 3.png', // Stage 3 (slightly hunched)
  4: 'Stage 4.png', // Stage 4 (almost straight)
  5: 'Stage 5.png'  // Perfect posture (stage 5)
};

const SlothIllustration = () => {
  const { stage, celebrating, isEvolutionAnimating } = useSloth();
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  
  useEffect(() => {
    // Reset error state when stage changes
    setImageError(false);
    
    // Get the filename for the current stage
    const filename = slothImages[stage];
    
    // Use only relative paths, without domain
    // Strip any domain part if it exists (to ensure we're using relative paths)
    const cleanPath = `/lovable-uploads/${filename}`;
    
    console.log(`Attempting to load sloth image: ${cleanPath}`);
    
    // Create new image element to test loading
    const img = new Image();
    
    img.onload = () => {
      console.log(`Successfully loaded image from: ${cleanPath}`);
      setImageSrc(cleanPath);
      setImageError(false);
    };
    
    img.onerror = () => {
      console.error(`Failed to load sloth image from: ${cleanPath}`);
      // Try alternate path
      const altPath = `/${filename}`;
      console.log(`Trying alternate path: ${altPath}`);
      
      const altImg = new Image();
      altImg.onload = () => {
        console.log(`Successfully loaded image from alternate path: ${altPath}`);
        setImageSrc(altPath);
        setImageError(false);
      };
      
      altImg.onerror = () => {
        console.error(`Failed to load sloth image from alternate path: ${altPath}`);
        setImageError(true);
        setImageSrc(null);
      };
      
      altImg.src = altPath;
    };
    
    // Force the path to be relative by ensuring it starts with / 
    img.src = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
    
  }, [stage]);
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative">
        {!imageError && imageSrc ? (
          <img 
            src={imageSrc} 
            alt={`Sloth at posture stage ${stage}`}
            className="w-full h-auto max-w-xs relative z-10" // max-w-xs for smaller size
          />
        ) : (
          <div className="w-full h-64 max-w-xs flex flex-col items-center justify-center bg-gray-100 rounded-md relative z-10 p-4">
            <p className="text-gray-500 mb-4">Sloth image could not be loaded 🦥</p>
            <div className="text-xs text-gray-400 text-center">
              <p>Failed to load image for stage {stage}</p>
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
