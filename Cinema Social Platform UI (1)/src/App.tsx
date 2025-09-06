import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { ProducerDashboard } from './components/ProducerDashboard';
import { ProfessionalDashboard } from './components/ProfessionalDashboard';
import { TeamWorkspace } from './components/TeamWorkspace';
import { Messages } from './components/Messages';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';

interface UserData {
  fullName: string;
  email: string;
  accountType: 'professional' | 'producer';
  craft?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [signUpAccountType, setSignUpAccountType] = useState<'producer' | 'professional' | undefined>(undefined);

  const handleSignIn = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignUp = (newUserData: UserData) => {
    setIsAuthenticated(true);
    setUserData(newUserData);
    
    // Route to appropriate dashboard based on account type
    if (newUserData.accountType === 'producer') {
      setCurrentPage('explore'); // Producer dashboard is on the explore page
    } else {
      setCurrentPage('dashboard'); // Professional dashboard
    }
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setUserData(null);
    setCurrentPage('home');
  };

  const handleNavigateToSignUp = (accountType?: 'producer' | 'professional') => {
    setSignUpAccountType(accountType);
    setCurrentPage('signup');
  };

  const handleSwitchToSignIn = () => {
    setSignUpAccountType(undefined);
    setCurrentPage('signin');
  };

  const handleNavigateToExplore = () => {
    setCurrentPage('explore');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'signin':
        return (
          <SignIn 
            onSwitchToSignUp={() => handleNavigateToSignUp()}
            onSignIn={handleSignIn}
          />
        );
      case 'signup':
        return (
          <SignUp 
            onSwitchToSignIn={handleSwitchToSignIn}
            onSignUp={handleSignUp}
            initialAccountType={signUpAccountType}
          />
        );
      case 'home':
        return (
          <HomePage 
            onNavigateToSignUp={handleNavigateToSignUp}
            onNavigateToExplore={handleNavigateToExplore}
          />
        );
      case 'explore':
        return <ProducerDashboard userData={userData} />;
      case 'dashboard':
        return <ProfessionalDashboard userData={userData} />;
      case 'team':
        return <TeamWorkspace />;
      case 'messages':
        return <Messages userData={userData} />;
      case 'profile':
        return (
          <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl text-white mb-4">Profile Settings</h1>
              <p className="text-gray-400">Profile management functionality coming soon</p>
            </div>
          </div>
        );
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-black dark">
      {/* Only show navigation if not on auth pages */}
      {currentPage !== 'signin' && currentPage !== 'signup' && (
        <Navigation 
          currentPage={currentPage} 
          onPageChange={setCurrentPage}
          isAuthenticated={isAuthenticated}
          onSignOut={handleSignOut}
        />
      )}
      {renderPage()}
    </div>
  );
}