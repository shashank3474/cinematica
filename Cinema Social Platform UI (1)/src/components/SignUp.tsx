import { useState } from 'react';
import { Film, Eye, EyeOff, Mail, Lock, User, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface UserData {
  fullName: string;
  email: string;
  accountType: 'professional' | 'producer';
  craft?: string;
}

interface SignUpProps {
  onSwitchToSignIn: () => void;
  onSignUp: (userData: UserData) => void;
  initialAccountType?: 'producer' | 'professional';
}

const cinemaCrafts = [
  'Director', 'Producer', 'Screenwriter', 'Cinematographer', 'Editor', 'Sound Designer',
  'Production Designer', 'Art Director', 'Costume Designer', 'Makeup Artist',
  'Visual Effects Supervisor', 'Music Composer', 'Casting Director', 'Script Supervisor',
  'Gaffer', 'Key Grip', 'Production Manager', 'Assistant Director', 'Boom Operator',
  'Colorist', 'Foley Artist', 'Stunt Coordinator', 'Location Manager', 'Continuity Supervisor'
];

export function SignUp({ onSwitchToSignIn, onSignUp, initialAccountType }: SignUpProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    craft: '',
    accountType: initialAccountType || 'professional'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.accountType === 'professional' && !formData.craft) {
      alert('Please select your primary cinema craft');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      const userData: UserData = {
        fullName: formData.fullName,
        email: formData.email,
        accountType: formData.accountType as 'professional' | 'producer',
        craft: formData.craft || undefined
      };
      
      onSignUp(userData);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Film className="h-10 w-10 text-amber-500" />
            <span className="text-2xl text-white">CineConnect</span>
          </div>
          <h1 className="text-3xl text-white mb-2">Join the Network</h1>
          <p className="text-gray-400">Connect with cinema professionals worldwide</p>
        </div>

        <Card className="bg-gray-900/80 border-amber-500/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center">Create Account</CardTitle>
            <CardDescription className="text-gray-400 text-center">
              Sign up to start collaborating with the cinema community
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {/* Account Type Selection */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleInputChange('accountType', 'professional')}
                  className={`p-3 rounded-lg border transition-all ${
                    formData.accountType === 'professional'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <User className="h-4 w-4 mx-auto mb-1" />
                  <span className="text-xs">Professional</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('accountType', 'producer')}
                  className={`p-3 rounded-lg border transition-all ${
                    formData.accountType === 'producer'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <Briefcase className="h-4 w-4 mx-auto mb-1" />
                  <span className="text-xs">Producer</span>
                </button>
              </div>

              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-white">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              {/* Cinema Craft (only for professionals) */}
              {formData.accountType === 'professional' && (
                <div className="space-y-2">
                  <Label className="text-white">Primary Cinema Craft</Label>
                  <Select onValueChange={(value) => handleInputChange('craft', value)}>
                    <SelectTrigger className="bg-gray-800/50 border-gray-700 text-white focus:border-amber-500">
                      <SelectValue placeholder="Select your primary craft" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      {cinemaCrafts.map((craft) => (
                        <SelectItem key={craft} value={craft} className="text-white hover:bg-gray-700">
                          {craft}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-500"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="pl-10 pr-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-amber-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-500"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <div className="text-xs text-gray-400">
                By creating an account, you agree to our{' '}
                <span className="text-amber-500 hover:text-amber-400 cursor-pointer">Terms of Service</span>
                {' '}and{' '}
                <span className="text-amber-500 hover:text-amber-400 cursor-pointer">Privacy Policy</span>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
              <Button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black transition-colors"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  'Create Account'
                )}
              </Button>

              <div className="text-center">
                <span className="text-gray-400">Already have an account? </span>
                <button
                  type="button"
                  onClick={onSwitchToSignIn}
                  className="text-amber-500 hover:text-amber-400 transition-colors"
                >
                  Sign In
                </button>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}