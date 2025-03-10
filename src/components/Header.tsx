
import React from 'react';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  return (
    <header className={cn("flex items-center justify-between mb-4", className)}>
      <div className="flex items-center">
        <Link to="/" className="rounded-full bg-purple-100 p-2 mr-3 transition-colors hover:bg-purple-200">
          <Home className="h-5 w-5 text-purple-400" />
        </Link>
      </div>
      <div className="flex-1">
        {/* Header text removed */}
      </div>
      <div className="w-9"></div> {/* Spacer for balance */}
    </header>
  );
};

export default Header;
