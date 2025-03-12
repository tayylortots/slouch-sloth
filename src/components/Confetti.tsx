
import React, { useEffect, useState } from 'react';

type ConfettiPiece = {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  rotation: number;
  xVelocity: number;
  yVelocity: number;
  rotationSpeed: number;
  shape: 'circle' | 'square' | 'triangle';
};

interface ConfettiProps {
  active: boolean;
  duration?: number;
}

const Confetti: React.FC<ConfettiProps> = ({ active, duration = 5000 }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);
  const [isActive, setIsActive] = useState(false);
  
  // Generate confetti pieces when activated
  useEffect(() => {
    if (active && !isActive) {
      setIsActive(true);
      
      // Generate 150 confetti pieces for a more vibrant celebration
      const newPieces: ConfettiPiece[] = Array.from({ length: 150 }).map((_, index) => {
        // Purple-themed color palette
        const colors = [
          '#8B5CF6', // Vibrant purple (primary)
          '#A78BFA', // Medium purple
          '#D8B4FE', // Light purple
          '#F0EEFF', // Soft purple
          '#C4B5FD', // Lavender
          '#DDD6FE', // Pale lavender
          '#EDE9FE', // Very pale lavender
          '#F5F3FF', // Almost white purple
        ];
        
        // Random shape for more visual interest
        const shapes = ['circle', 'square', 'triangle'] as const;
        
        return {
          id: index,
          x: 10 + Math.random() * 80, // position as percentage of container width (more centered)
          y: -10 - Math.random() * 20, // start above the viewport
          size: 5 + Math.random() * 12,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          xVelocity: -1.5 + Math.random() * 3, // horizontal movement
          yVelocity: 2 + Math.random() * 3, // falling speed
          rotationSpeed: -3 + Math.random() * 6, // rotation speed
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        };
      });
      
      setPieces(newPieces);
      
      // Clear confetti after duration
      const timer = setTimeout(() => {
        setIsActive(false);
        setPieces([]);
      }, duration);
      
      return () => clearTimeout(timer);
    }
    
    // Clear confetti if active is set to false
    if (!active && isActive) {
      setIsActive(false);
      setPieces([]);
    }
  }, [active, isActive, duration]);
  
  // Animate confetti pieces
  useEffect(() => {
    if (!isActive || pieces.length === 0) return;
    
    const animationFrame = requestAnimationFrame(() => {
      setPieces(prevPieces => 
        prevPieces.map(piece => ({
          ...piece,
          // Update position
          y: piece.y + piece.yVelocity * 0.5,
          x: piece.x + piece.xVelocity * 0.5,
          // Slow down as they fall (add gravity effect)
          yVelocity: piece.yVelocity * 1.01,
          // Add some wobble to horizontal movement
          xVelocity: piece.xVelocity * 0.99,
          // Update rotation
          rotation: piece.rotation + piece.rotationSpeed,
        })).filter(piece => piece.y < 120) // Remove pieces that fall out of view
      );
    });
    
    return () => cancelAnimationFrame(animationFrame);
  }, [pieces, isActive]);
  
  if (!isActive) return null;
  
  // Render different shapes based on the shape property
  const renderShape = (piece: ConfettiPiece) => {
    switch (piece.shape) {
      case 'circle':
        return (
          <div
            key={piece.id}
            className="absolute rounded-full"
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
              transform: `rotate(${piece.rotation}deg)`,
              opacity: 0.9,
            }}
          />
        );
      case 'triangle':
        return (
          <div
            key={piece.id}
            className="absolute"
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              width: 0,
              height: 0,
              borderLeft: `${piece.size/2}px solid transparent`,
              borderRight: `${piece.size/2}px solid transparent`,
              borderBottom: `${piece.size}px solid ${piece.color}`,
              transform: `rotate(${piece.rotation}deg)`,
              opacity: 0.9,
            }}
          />
        );
      default: // square
        return (
          <div
            key={piece.id}
            className="absolute"
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
              transform: `rotate(${piece.rotation}deg)`,
              opacity: 0.9,
            }}
          />
        );
    }
  };
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map(renderShape)}
    </div>
  );
};

export default Confetti;
