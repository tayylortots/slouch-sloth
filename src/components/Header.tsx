
import React from 'react';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import SettingsDropdown from '@/components/SettingsDropdown';
import StartOver from '@/components/StartOver';

interface HeaderProps {
  className?: string;
}

const Header = ({ className }: HeaderProps) => {
  // Using state property to preserve timer state when navigating
  return (
    <header className={cn("flex items-center justify-center mb-8", className)}>
      <div className="flex items-center glass px-4 py-2 rounded-xl shadow-sm">
        <Link 
          to="/" 
          className="rounded-md bg-sloth-accent p-2 mr-3 transition-colors hover:bg-purple-300 hover:text-white group"
          state={{ preserveTimerState: true }}
        >
          <Home className="h-5 w-5 text-purple-400 group-hover:text-white" />
        </Link>
        <SettingsDropdown className="mr-3" />
        <StartOver />
      </div>
    </header>
  );
};

export default Header;
