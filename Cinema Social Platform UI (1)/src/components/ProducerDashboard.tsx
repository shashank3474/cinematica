import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Search,
  MapPin,
  Star,
  Plus,
  Filter,
  Camera,
  Film,
  Mic,
  Edit,
  Palette,
  Music,
  Eye,
  Play
} from 'lucide-react';

interface UserData {
  fullName: string;
  email: string;
  accountType: 'professional' | 'producer';
  craft?: string;
}

interface ProducerDashboardProps {
  userData?: UserData | null;
}

export function ProducerDashboard({ userData }: ProducerDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCraft, setSelectedCraft] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const professionals = [
    {
      id: 1,
      name: 'Sarah Chen',
      craft: 'Cinematographer',
      location: 'Los Angeles, CA',
      rating: 4.9,
      reviews: 47,
      experience: '8 years',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100',
      portfolio: [
        'https://images.unsplash.com/photo-1645048983158-f6b79264fcf2?w=300',
        'https://images.unsplash.com/photo-1616180157032-34439d25f427?w=300'
      ],
      skills: ['RED Camera', 'Steadicam', 'Lighting Design'],
      hourlyRate: '$150/hr',
      icon: Camera
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      craft: 'Director',
      location: 'New York, NY',
      rating: 4.8,
      reviews: 32,
      experience: '12 years',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      portfolio: [
        'https://images.unsplash.com/photo-1639048654754-541474712b9a?w=300',
        'https://images.unsplash.com/photo-1616180157032-34439d25f427?w=300'
      ],
      skills: ['Drama', 'Action', 'Commercial'],
      hourlyRate: '$200/hr',
      icon: Film
    },
    {
      id: 3,
      name: 'Emma Thompson',
      craft: 'Sound Designer',
      location: 'London, UK',
      rating: 4.9,
      reviews: 28,
      experience: '6 years',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      portfolio: [
        'https://images.unsplash.com/photo-1616180157032-34439d25f427?w=300'
      ],
      skills: ['Pro Tools', 'Field Recording', 'Foley'],
      hourlyRate: '$120/hr',
      icon: Mic
    },
    {
      id: 4,
      name: 'David Kim',
      craft: 'Editor',
      location: 'Vancouver, BC',
      rating: 4.7,
      reviews: 55,
      experience: '10 years',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      portfolio: [
        'https://images.unsplash.com/photo-1645048983158-f6b79264fcf2?w=300',
        'https://images.unsplash.com/photo-1639048654754-541474712b9a?w=300'
      ],
      skills: ['Avid', 'Premiere Pro', 'DaVinci Resolve'],
      hourlyRate: '$100/hr',
      icon: Edit
    },
    {
      id: 5,
      name: 'Isabella Garcia',
      craft: 'Production Designer',
      location: 'Mexico City, MX',
      rating: 4.8,
      reviews: 23,
      experience: '7 years',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100',
      portfolio: [
        'https://images.unsplash.com/photo-1616180157032-34439d25f427?w=300'
      ],
      skills: ['Set Design', 'Art Direction', 'Concept Art'],
      hourlyRate: '$130/hr',
      icon: Palette
    },
    {
      id: 6,
      name: 'James Williams',
      craft: 'Composer',
      location: 'Nashville, TN',
      rating: 4.9,
      reviews: 41,
      experience: '9 years',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      portfolio: [
        'https://images.unsplash.com/photo-1639048654754-541474712b9a?w=300'
      ],
      skills: ['Orchestral', 'Electronic', 'Ambient'],
      hourlyRate: '$180/hr',
      icon: Music
    }
  ];

  const crafts = [
    'All Crafts',
    'Director',
    'Cinematographer', 
    'Editor',
    'Sound Designer',
    'Production Designer',
    'Composer',
    'Writer',
    'Producer'
  ];

  const locations = [
    'All Locations',
    'Los Angeles, CA',
    'New York, NY',
    'London, UK',
    'Vancouver, BC',
    'Mexico City, MX',
    'Nashville, TN'
  ];

  const filteredProfessionals = professionals.filter(professional => {
    const matchesSearch = professional.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         professional.craft.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCraft = !selectedCraft || selectedCraft === 'All Crafts' || professional.craft === selectedCraft;
    const matchesLocation = !selectedLocation || selectedLocation === 'All Locations' || professional.location === selectedLocation;
    
    return matchesSearch && matchesCraft && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          {userData && (
            <div className="mb-4">
              <p className="text-amber-500">Welcome back, {userData.fullName}!</p>
            </div>
          )}
          <h1 className="text-3xl text-white mb-2">Find Your Perfect Crew</h1>
          <p className="text-gray-400">Discover and hire top film professionals for your next project</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name or craft..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-600 text-white"
                />
              </div>
            </div>
            
            <Select value={selectedCraft} onValueChange={setSelectedCraft}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue placeholder="Select Craft" />
              </SelectTrigger>
              <SelectContent>
                {crafts.map(craft => (
                  <SelectItem key={craft} value={craft}>{craft}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue placeholder="Select Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing {filteredProfessionals.length} professional{filteredProfessionals.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Professional Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProfessionals.map((professional) => {
            const Icon = professional.icon;
            return (
              <Card key={professional.id} className="bg-gray-900/70 border-gray-700 hover:border-amber-500/50 transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={professional.avatar} alt={professional.name} />
                        <AvatarFallback>{professional.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-white">{professional.name}</h3>
                        <div className="flex items-center space-x-2">
                          <Icon className="h-4 w-4 text-amber-500" />
                          <span className="text-amber-500 text-sm">{professional.craft}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-amber-500 hover:bg-amber-600 text-black"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add to Team
                    </Button>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {/* Location and Rating */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-400">
                        <MapPin className="h-4 w-4 mr-1" />
                        {professional.location}
                      </div>
                      <div className="flex items-center text-amber-500">
                        <Star className="h-4 w-4 mr-1 fill-current" />
                        {professional.rating} ({professional.reviews})
                      </div>
                    </div>

                    {/* Portfolio Preview */}
                    <div className="space-y-2">
                      <h4 className="text-sm text-gray-300">Portfolio</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {professional.portfolio.slice(0, 2).map((image, index) => (
                          <div key={index} className="relative group cursor-pointer">
                            <ImageWithFallback
                              src={image}
                              alt={`${professional.name} portfolio ${index + 1}`}
                              className="w-full h-20 object-cover rounded"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                              <Play className="h-5 w-5 text-white" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="space-y-2">
                      <h4 className="text-sm text-gray-300">Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {professional.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Experience and Rate */}
                    <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-700">
                      <span className="text-gray-400">{professional.experience} experience</span>
                      <span className="text-amber-500">{professional.hourlyRate}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1 border-gray-600 text-gray-300 hover:text-white">
                        <Eye className="h-4 w-4 mr-1" />
                        View Profile
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black">
                        Contact
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredProfessionals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No professionals found matching your criteria.</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}