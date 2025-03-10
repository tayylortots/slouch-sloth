
import React from 'react';
import { Home, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import SettingsDropdown from '@/components/SettingsDropdown';

interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  return (
    <header className={cn("flex items-center justify-between mb-8", className)}>
      <div className="flex items-center">
        <Link to="/" className="rounded-full bg-purple-100 p-2 mr-3 transition-colors hover:bg-purple-200">
          <Home className="h-5 w-5 text-purple-400" />
        </Link>
      </div>
      <div className="text-center flex-1">
        {/* Removed "Slouch Sloth" text here */}
      </div>
      <div className="flex items-center">
        <SettingsDropdown />
      </div>
    </header>
  );
};

export default Header;
