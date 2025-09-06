import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Upload,
  Plus,
  X,
  Star,
  Shield,
  Camera,
  Film,
  Eye,
  Edit,
  Save,
  MapPin,
  Briefcase,
  Award,
  Calendar,
  DollarSign,
  Play,
  Image
} from 'lucide-react';

interface UserData {
  fullName: string;
  email: string;
  accountType: 'professional' | 'producer';
  craft?: string;
}

interface ProfessionalDashboardProps {
  userData?: UserData | null;
}

export function ProfessionalDashboard({ userData }: ProfessionalDashboardProps) {
  const [profileCompletion, setProfileCompletion] = useState(
    userData ? 25 : 75 // New users start at 25%, existing users at 75%
  );
  const [selectedCraft, setSelectedCraft] = useState(userData?.craft || 'Cinematographer');
  const [skills, setSkills] = useState(['RED Camera', 'Steadicam', 'Lighting Design']);
  const [newSkill, setNewSkill] = useState('');

  const profileData = {
    name: userData?.fullName || 'Professional Name',
    craft: userData?.craft || 'Cinema Professional',
    location: 'Your Location',
    experience: 'Set your experience',
    hourlyRate: '$0',
    bio: userData ? 
      `Welcome ${userData.fullName}! Complete your profile to start connecting with producers and showcase your ${userData.craft} skills.` :
      'Complete your professional profile to attract producers and showcase your expertise.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=150',
    rating: 0,
    reviews: 0,
    projects: 0
  };

  const portfolioItems = [
    {
      id: 1,
      title: 'Indie Drama Feature',
      type: 'video',
      thumbnail: 'https://images.unsplash.com/photo-1645048983158-f6b79264fcf2?w=300',
      description: 'Cinematography for award-winning independent drama',
      protected: true
    },
    {
      id: 2,
      title: 'Commercial Campaign',
      type: 'video',
      thumbnail: 'https://images.unsplash.com/photo-1616180157032-34439d25f427?w=300',
      description: 'Visual storytelling for luxury brand campaign',
      protected: true
    },
    {
      id: 3,
      title: 'Behind the Scenes',
      type: 'image',
      thumbnail: 'https://images.unsplash.com/photo-1639048654754-541474712b9a?w=300',
      description: 'Set photography from recent production',
      protected: false
    }
  ];

  const crafts = [
    'Director', 'Cinematographer', 'Editor', 'Sound Designer', 'Production Designer',
    'Composer', 'Writer', 'Producer', 'Gaffer', 'Camera Operator'
  ];

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          {userData && (
            <div className="mb-4">
              <p className="text-amber-500">Welcome, {userData.fullName}!</p>
              <p className="text-gray-400 text-sm">Set up your {userData.craft} profile to get discovered by producers</p>
            </div>
          )}
          <h1 className="text-3xl text-white mb-2">Professional Dashboard</h1>
          <p className="text-gray-400">Manage your profile and showcase your work</p>
        </div>

        {/* Profile Completion */}
        <Card className="bg-gray-900/70 border-gray-700 mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white">Profile Completion</h3>
              <span className="text-amber-500">{profileCompletion}%</span>
            </div>
            <Progress value={profileCompletion} className="mb-2" />
            <p className="text-gray-400 text-sm">
              Complete your profile to increase visibility and attract more producers
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-gray-900 border-gray-700">
            <TabsTrigger value="profile" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
              Profile Setup
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
              Project Applications
            </TabsTrigger>
          </TabsList>

          {/* Profile Setup Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Preview */}
              <Card className="bg-gray-900/70 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Profile Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Avatar className="h-24 w-24 mx-auto mb-4">
                      <AvatarImage src={profileData.avatar} alt={profileData.name} />
                      <AvatarFallback>{profileData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-white">{profileData.name}</h3>
                    <p className="text-amber-500 text-sm">{profileData.craft}</p>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-gray-400">
                      <MapPin className="h-4 w-4 mr-2" />
                      {profileData.location}
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Briefcase className="h-4 w-4 mr-2" />
                      {profileData.experience} experience
                    </div>
                    <div className="flex items-center text-gray-400">
                      <DollarSign className="h-4 w-4 mr-2" />
                      {profileData.hourlyRate}/hour
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                    <div className="text-center">
                      <div className="text-amber-500">{profileData.rating}</div>
                      <div className="text-xs text-gray-400">Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white">{profileData.reviews}</div>
                      <div className="text-xs text-gray-400">Reviews</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white">{profileData.projects}</div>
                      <div className="text-xs text-gray-400">Projects</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Profile Form */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="bg-gray-900/70 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-300 text-sm mb-2 block">Full Name</label>
                        <Input 
                          defaultValue={profileData.name}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                      <div>
                        <label className="text-gray-300 text-sm mb-2 block">Craft</label>
                        <Select value={selectedCraft} onValueChange={setSelectedCraft}>
                          <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {crafts.map(craft => (
                              <SelectItem key={craft} value={craft}>{craft}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-gray-300 text-sm mb-2 block">Location</label>
                        <Input 
                          defaultValue={profileData.location}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                      <div>
                        <label className="text-gray-300 text-sm mb-2 block">Hourly Rate</label>
                        <Input 
                          defaultValue={profileData.hourlyRate}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-gray-300 text-sm mb-2 block">Bio</label>
                      <Textarea
                        defaultValue={profileData.bio}
                        rows={4}
                        className="bg-gray-800 border-gray-600 text-white"
                        placeholder="Tell producers about your experience and expertise..."
                      />
                    </div>

                    <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/70 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Skills & Expertise</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="bg-amber-500/20 text-amber-500 border-amber-500">
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-2 text-amber-500 hover:text-amber-400"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Input
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add a skill..."
                        className="bg-gray-800 border-gray-600 text-white"
                        onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                      />
                      <Button onClick={addSkill} variant="outline" className="border-amber-500 text-amber-500">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl text-white">Portfolio</h2>
                <p className="text-gray-400">Showcase your best work with secure, watermarked content</p>
              </div>
              <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                <Upload className="h-4 w-4 mr-2" />
                Upload Work
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioItems.map((item) => (
                <Card key={item.id} className="bg-gray-900/70 border-gray-700">
                  <CardContent className="p-0">
                    <div className="relative group">
                      <ImageWithFallback
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      {item.protected && (
                        <div className="absolute top-2 right-2">
                          <Shield className="h-5 w-5 text-amber-500" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg flex items-center justify-center">
                        {item.type === 'video' ? (
                          <Play className="h-8 w-8 text-white" />
                        ) : (
                          <Image className="h-8 w-8 text-white" />
                        )}
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {item.protected && (
                            <Badge variant="secondary" className="bg-amber-500/20 text-amber-500 text-xs">
                              <Shield className="h-3 w-3 mr-1" />
                              Protected
                            </Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Upload Card */}
              <Card className="bg-gray-900/70 border-gray-700 border-dashed">
                <CardContent className="p-8 text-center">
                  <Upload className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-white mb-2">Add New Work</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Upload videos, images, or documents to showcase your skills
                  </p>
                  <Button variant="outline" className="border-amber-500 text-amber-500">
                    Choose Files
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Project Applications Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div>
              <h2 className="text-2xl text-white mb-2">Available Projects</h2>
              <p className="text-gray-400">Browse and apply for projects that match your skills</p>
            </div>

            <div className="space-y-4">
              {[1, 2, 3].map((project) => (
                <Card key={project} className="bg-gray-900/70 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-white">Independent Feature Film</h3>
                        <p className="text-gray-400">Looking for an experienced cinematographer for a drama feature filming in Los Angeles</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            Los Angeles, CA
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            Mar 2025
                          </span>
                          <span className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            $150-200/day
                          </span>
                        </div>
                      </div>
                      <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}