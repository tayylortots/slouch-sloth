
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
    <header className={cn("flex items-center justify-center mb-8", className)}>
      <div className="flex items-center bg-purple-100/70 px-4 py-2 rounded-full backdrop-blur-sm shadow-sm">
        <Link to="/" className="rounded-full bg-white p-2 mr-3 transition-colors hover:bg-purple-200">
          <Home className="h-5 w-5 text-purple-400" />
        </Link>
        <div className="w-px h-6 bg-purple-200 mx-2"></div>
        <SettingsDropdown />
      </div>
    </header>
  );
};

export default Header;
