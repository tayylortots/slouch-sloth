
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
      
      // Generate 100 confetti pieces
      const newPieces: ConfettiPiece[] = Array.from({ length: 100 }).map((_, index) => {
        const colors = [
          '#E5DEFF', // Soft Purple
          '#F2FCE2', // Soft Green
          '#FEF7CD', // Soft Yellow
          '#FEC6A1', // Soft Orange
          '#FFDEE2', // Soft Pink
          '#FDE1D3', // Soft Peach
          '#D3E4FD', // Soft Blue
        ];
        
        return {
          id: index,
          x: Math.random() * 100, // position as percentage of container width
          y: -10 - Math.random() * 10, // start above the viewport
          size: 5 + Math.random() * 10,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          xVelocity: -1 + Math.random() * 2, // horizontal movement
          yVelocity: 1 + Math.random() * 2, // falling speed
          rotationSpeed: -2 + Math.random() * 4, // rotation speed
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
  }, [active, isActive, duration]);
  
  // Animate confetti pieces
  useEffect(() => {
    if (!isActive || pieces.length === 0) return;
    
    const animationFrame = requestAnimationFrame(() => {
      setPieces(prevPieces => 
        prevPieces.map(piece => ({
          ...piece,
          y: piece.y + piece.yVelocity,
          x: piece.x + piece.xVelocity,
          rotation: piece.rotation + piece.rotationSpeed,
        })).filter(piece => piece.y < 120) // Remove pieces that fall out of view
      );
    });
    
    return () => cancelAnimationFrame(animationFrame);
  }, [pieces, isActive]);
  
  if (!isActive) return null;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.x}%`,
            top: `${piece.y}%`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            borderRadius: '2px',
            transform: `rotate(${piece.rotation}deg)`,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
