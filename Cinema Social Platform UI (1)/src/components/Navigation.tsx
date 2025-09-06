import { Film, Search, MessageCircle, Users, User, Home } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isAuthenticated?: boolean;
  onSignOut?: () => void;
}

export function Navigation({ currentPage, onPageChange, isAuthenticated = false, onSignOut }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Search },
    { id: 'dashboard', label: 'Dashboard', icon: Film },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="bg-black/95 border-b border-amber-500/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Film className="h-8 w-8 text-amber-500" />
            <span className="text-xl text-white">CineConnect</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                    currentPage === item.id
                      ? 'text-amber-500 bg-amber-500/10'
                      : 'text-gray-300 hover:text-amber-500'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <Button 
                variant="ghost" 
                className="text-gray-300 hover:text-amber-500"
                onClick={onSignOut}
              >
                Sign Out
              </Button>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  className="text-gray-300 hover:text-amber-500"
                  onClick={() => onPageChange('signin')}
                >
                  Sign In
                </Button>
                <Button 
                  className="bg-amber-500 hover:bg-amber-600 text-black"
                  onClick={() => onPageChange('signup')}
                >
                  Join Now
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}