
import React from 'react';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  return (
    <header className={cn("flex items-center justify-between mb-8", className)}>
      <div className="flex items-center">
        <Link to="/" className="rounded-full bg-sloth-accent p-2 mr-3 transition-colors hover:bg-sloth-accent/80">
          <Home className="h-5 w-5 text-sloth-primary" />
        </Link>
      </div>
      <div className="text-center flex-1">
        <h1 className="text-2xl font-medium">Slouch Sloth</h1>
        <p className="text-sloth-muted text-sm mt-1">Your friendly posture reminder</p>
      </div>
      <div className="w-9"></div> {/* Spacer for balance */}
    </header>
  );
};

export default Header;
