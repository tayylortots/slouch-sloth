
import React from 'react';

const CloudSVG = () => (
  <svg width="140" height="69" viewBox="0 0 140 69" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M25.0167 43.799C4.21669 43.799 -0.316642 57.1323 0.0166909 63.799V68.799H137.517C143.017 64.799 137.517 53.299 129.517 51.299C131.017 48.799 134.517 41.299 125.017 34.799C121.017 31.999 113.35 33.6323 110.017 34.799C115.017 29.799 119.417 16.999 105.017 5.79899C87.0167 -8.201 69.0167 5.79899 62.0167 19.799C47.0167 14.799 25.0167 15.799 25.0167 43.799Z" fill="white"/>
  </svg>
);

const Clouds = () => {
  return (
    <>
      {/* Top right cloud */}
      <div className="absolute top-1/4 -right-10 opacity-80 animate-fade-in">
        <CloudSVG />
      </div>
      {/* Bottom left cloud */}
      <div className="absolute left-0 bottom-1/3 opacity-80 transform scale-150 animate-fade-in animation-delay-300">
        <CloudSVG />
      </div>
    </>
  );
};

export default Clouds;
