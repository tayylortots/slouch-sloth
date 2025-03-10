
import React from 'react';

const SlothSVG: React.FC = () => {
  return (
    <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="90" cy="100" rx="70" ry="80" fill="#8E9196" />
      
      {/* Face */}
      <circle cx="90" cy="70" r="50" fill="#FFFFFF" />
      
      {/* Eyes */}
      <ellipse cx="70" cy="60" rx="8" ry="10" fill="#222222" />
      <ellipse cx="110" cy="60" rx="8" ry="10" fill="#222222" />
      
      {/* Shines in eyes */}
      <circle cx="73" cy="56" r="3" fill="#FFFFFF" />
      <circle cx="113" cy="56" r="3" fill="#FFFFFF" />
      
      {/* Nose */}
      <ellipse cx="90" cy="80" rx="10" ry="8" fill="#403E43" />
      
      {/* Mouth */}
      <path d="M75 90 Q90 100 105 90" stroke="#403E43" strokeWidth="2" fill="none" />
      
      {/* Arms */}
      <path d="M30 110 Q10 130 30 150" stroke="#8E9196" strokeWidth="20" strokeLinecap="round" />
      <path d="M150 110 Q170 130 150 150" stroke="#8E9196" strokeWidth="20" strokeLinecap="round" />
      
      {/* Claws */}
      <path d="M25 155 L20 165" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 157 L28 168" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
      <path d="M35 157 L36 168" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
      
      <path d="M155 155 L160 165" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
      <path d="M150 157 L152 168" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
      <path d="M145 157 L144 168" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export default SlothSVG;
