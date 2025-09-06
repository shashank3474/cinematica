import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Camera,
  Film,
  Mic,
  Palette,
  Music,
  Edit,
  Video,
  Users,
  Lightbulb,
  Megaphone,
  Scissors,
  Eye,
  Shirt,
  Briefcase,
  Clock,
  Target,
  Wrench,
  Zap,
  FileText,
  Star,
  Settings,
  Globe,
  Headphones,
  PenTool,
  Search
} from 'lucide-react';

interface HomePageProps {
  onNavigateToSignUp?: (accountType?: 'producer' | 'professional') => void;
  onNavigateToExplore?: () => void;
}

export function HomePage({ onNavigateToSignUp, onNavigateToExplore }: HomePageProps = {}) {
  const crafts = [
    { name: 'Director', icon: Megaphone, color: 'text-amber-500' },
    { name: 'Writer', icon: PenTool, color: 'text-blue-400' },
    { name: 'Cinematographer', icon: Camera, color: 'text-green-400' },
    { name: 'Editor', icon: Scissors, color: 'text-purple-400' },
    { name: 'Producer', icon: Briefcase, color: 'text-orange-400' },
    { name: 'Production Designer', icon: Palette, color: 'text-pink-400' },
    { name: 'Sound Designer', icon: Headphones, color: 'text-cyan-400' },
    { name: 'Composer', icon: Music, color: 'text-indigo-400' },
    { name: 'Costume Designer', icon: Shirt, color: 'text-red-400' },
    { name: 'Makeup Artist', icon: Palette, color: 'text-rose-400' },
    { name: 'Visual Effects', icon: Zap, color: 'text-yellow-400' },
    { name: 'Script Supervisor', icon: FileText, color: 'text-gray-400' },
    { name: 'Gaffer', icon: Lightbulb, color: 'text-amber-300' },
    { name: 'Location Manager', icon: Globe, color: 'text-teal-400' },
    { name: 'Assistant Director', icon: Users, color: 'text-lime-400' },
    { name: 'Boom Operator', icon: Mic, color: 'text-emerald-400' },
    { name: 'Camera Operator', icon: Video, color: 'text-blue-300' },
    { name: 'Focus Puller', icon: Eye, color: 'text-violet-400' },
    { name: 'Colorist', icon: Palette, color: 'text-fuchsia-400' },
    { name: 'Set Decorator', icon: Star, color: 'text-orange-300' },
    { name: 'Property Master', icon: Settings, color: 'text-gray-300' },
    { name: 'Key Grip', icon: Wrench, color: 'text-zinc-400' },
    { name: 'Best Boy', icon: Target, color: 'text-slate-400' },
    { name: 'Script Writer', icon: Edit, color: 'text-sky-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1639048654754-541474712b9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBmaWxtJTIwcHJvZHVjdGlvbiUyMGNyZXd8ZW58MXx8fHwxNzU3MDExOTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Film production crew"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl mb-6 text-white">
              Build Your Film Crew <br />
              <span className="text-amber-500">with Confidence</span>
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Connect with top-tier film professionals across all 24 crafts of cinematography. 
              From directors to gaffers, find the perfect team for your next project.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button 
                size="lg" 
                className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-4"
                onClick={() => onNavigateToSignUp?.('producer')}
              >
                <Briefcase className="mr-2 h-5 w-5" />
                Sign Up as Producer
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black px-8 py-4"
                onClick={() => onNavigateToSignUp?.('professional')}
              >
                <Users className="mr-2 h-5 w-5" />
                Sign Up as Professional
              </Button>
              <Button 
                size="lg" 
                variant="ghost" 
                className="text-white hover:text-amber-500 px-8 py-4"
                onClick={() => onNavigateToExplore?.()}
              >
                <Eye className="mr-2 h-5 w-5" />
                Explore as Guest
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Crafts Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-white mb-4">All 24 Film Crafts</h2>
            <p className="text-xl text-gray-400">
              Find skilled professionals in every aspect of film production
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {crafts.map((craft, index) => {
              const Icon = craft.icon;
              return (
                <Card key={index} className="bg-gray-900/50 border-gray-700 hover:border-amber-500/50 transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 text-center">
                    <Icon className={`h-8 w-8 mx-auto mb-3 ${craft.color} group-hover:scale-110 transition-transform`} />
                    <h3 className="text-sm text-white group-hover:text-amber-500 transition-colors">
                      {craft.name}
                    </h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl text-white mb-4">Smart Matching</h3>
              <p className="text-gray-400">
                Advanced filters help you find professionals by craft, location, experience, and ratings.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl text-white mb-4">Verified Portfolios</h3>
              <p className="text-gray-400">
                Secure, watermarked portfolios showcase real work with verified reviews from past projects.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl text-white mb-4">Project Management</h3>
              <p className="text-gray-400">
                Integrated workspace with chat, video calls, and timeline management for seamless collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}