import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  MessageCircle,
  Video,
  Phone,
  Send,
  Calendar,
  CheckCircle,
  Clock,
  Users,
  Camera,
  Mic,
  Edit,
  Palette,
  Upload,
  FileText,
  Star,
  MoreVertical
} from 'lucide-react';

export function TeamWorkspace() {
  const [newMessage, setNewMessage] = useState('');
  
  const projectInfo = {
    title: 'Midnight Dreams - Feature Film',
    status: 'In Production',
    progress: 65,
    startDate: 'March 15, 2025',
    endDate: 'June 30, 2025',
    budget: '$750,000'
  };

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Cinematographer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100',
      status: 'online',
      icon: Camera
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      role: 'Director',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      status: 'online',
      icon: Camera
    },
    {
      id: 3,
      name: 'Emma Thompson',
      role: 'Sound Designer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      status: 'away',
      icon: Mic
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      status: 'offline',
      icon: Edit
    },
    {
      id: 5,
      name: 'Isabella Garcia',
      role: 'Production Designer',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100',
      status: 'online',
      icon: Palette
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'Marcus Rodriguez',
      message: 'Great work on the lighting setup for Scene 15! The mood is perfect.',
      time: '2:30 PM',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
    },
    {
      id: 2,
      sender: 'Sarah Chen',
      message: 'Thanks! I think we can achieve an even more dramatic effect for the night scenes.',
      time: '2:35 PM',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100'
    },
    {
      id: 3,
      sender: 'Emma Thompson',
      message: 'I\'ve uploaded the ambient sound recordings from yesterday. Check the shared drive.',
      time: '3:15 PM',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    },
    {
      id: 4,
      sender: 'David Kim',
      message: 'Starting the rough cut for Act 1. Should have something to review by Friday.',
      time: '4:20 PM',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    }
  ];

  const tasks = [
    {
      id: 1,
      title: 'Complete Scene 12-15 Cinematography',
      assignee: 'Sarah Chen',
      dueDate: 'March 20',
      status: 'in-progress',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Record Additional Foley for Car Chase',
      assignee: 'Emma Thompson',
      dueDate: 'March 18',
      status: 'pending',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Rough Cut - Act 1',
      assignee: 'David Kim',
      dueDate: 'March 22',
      status: 'in-progress',
      priority: 'high'
    },
    {
      id: 4,
      title: 'Set Design Approval - Apartment Scene',
      assignee: 'Isabella Garcia',
      dueDate: 'March 17',
      status: 'completed',
      priority: 'medium'
    },
    {
      id: 5,
      title: 'Scout Location for Final Scene',
      assignee: 'Marcus Rodriguez',
      dueDate: 'March 19',
      status: 'pending',
      priority: 'low'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-amber-500';
      case 'pending': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-amber-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Handle message sending logic here
      setNewMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Project Header */}
        <Card className="bg-gray-900/70 border-gray-700 mb-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl text-white mb-2">{projectInfo.title}</h1>
                <div className="flex items-center space-x-4 text-gray-400">
                  <Badge className="bg-green-500/20 text-green-400">{projectInfo.status}</Badge>
                  <span>{projectInfo.startDate} - {projectInfo.endDate}</span>
                  <span>Budget: {projectInfo.budget}</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" className="border-amber-500 text-amber-500">
                  <Video className="h-4 w-4 mr-2" />
                  Start Meeting
                </Button>
                <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                  <Upload className="h-4 w-4 mr-2" />
                  Share Files
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Project Progress</span>
                <span className="text-amber-500">{projectInfo.progress}%</span>
              </div>
              <Progress value={projectInfo.progress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Team Members Sidebar */}
          <Card className="bg-gray-900/70 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Team Members
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {teamMembers.map((member) => {
                const Icon = member.icon;
                return (
                  <div key={member.id} className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-gray-900 ${
                        member.status === 'online' ? 'bg-green-500' :
                        member.status === 'away' ? 'bg-amber-500' : 'bg-gray-500'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{member.name}</p>
                      <div className="flex items-center space-x-1">
                        <Icon className="h-3 w-3 text-amber-500" />
                        <p className="text-xs text-gray-400 truncate">{member.role}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" className="p-1 h-6 w-6">
                        <MessageCircle className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1 h-6 w-6">
                        <Phone className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="chat" className="space-y-6">
              <TabsList className="bg-gray-900 border-gray-700">
                <TabsTrigger value="chat" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Team Chat
                </TabsTrigger>
                <TabsTrigger value="tasks" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Tasks
                </TabsTrigger>
                <TabsTrigger value="timeline" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
                  <Calendar className="h-4 w-4 mr-2" />
                  Timeline
                </TabsTrigger>
                <TabsTrigger value="files" className="data-[state=active]:bg-amber-500 data-[state=active]:text-black">
                  <FileText className="h-4 w-4 mr-2" />
                  Files
                </TabsTrigger>
              </TabsList>

              {/* Chat Tab */}
              <TabsContent value="chat">
                <Card className="bg-gray-900/70 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Team Chat</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {messages.map((message) => (
                        <div key={message.id} className="flex space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={message.avatar} alt={message.sender} />
                            <AvatarFallback>{message.sender.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm text-white">{message.sender}</span>
                              <span className="text-xs text-gray-400">{message.time}</span>
                            </div>
                            <p className="text-sm text-gray-300">{message.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="bg-gray-800 border-gray-600 text-white"
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      />
                      <Button onClick={sendMessage} className="bg-amber-500 hover:bg-amber-600 text-black">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Tasks Tab */}
              <TabsContent value="tasks">
                <Card className="bg-gray-900/70 border-gray-700">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-white">Project Tasks</CardTitle>
                    <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                      Add Task
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {tasks.map((task) => (
                        <div key={task.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className={`w-3 h-3 rounded-full ${getStatusColor(task.status)}`} />
                            <div>
                              <h4 className="text-white">{task.title}</h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-400">
                                <span>Assigned to: {task.assignee}</span>
                                <span>•</span>
                                <span>Due: {task.dueDate}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={`${getPriorityColor(task.priority)} bg-transparent border`}>
                              {task.priority}
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Timeline Tab */}
              <TabsContent value="timeline">
                <Card className="bg-gray-900/70 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Project Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="relative">
                        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-700"></div>
                        
                        {[
                          { date: 'March 15', title: 'Pre-production Phase', status: 'completed' },
                          { date: 'March 20', title: 'Principal Photography Begins', status: 'in-progress' },
                          { date: 'April 15', title: 'Halfway Point Review', status: 'upcoming' },
                          { date: 'May 30', title: 'Wrap Photography', status: 'upcoming' },
                          { date: 'June 30', title: 'Final Cut Delivery', status: 'upcoming' }
                        ].map((milestone, index) => (
                          <div key={index} className="relative flex items-center space-x-4">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                              milestone.status === 'completed' ? 'bg-green-500 border-green-500' :
                              milestone.status === 'in-progress' ? 'bg-amber-500 border-amber-500' :
                              'bg-gray-700 border-gray-600'
                            }`}>
                              {milestone.status === 'completed' && <CheckCircle className="h-4 w-4 text-white" />}
                              {milestone.status === 'in-progress' && <Clock className="h-4 w-4 text-white" />}
                            </div>
                            <div>
                              <h4 className="text-white">{milestone.title}</h4>
                              <p className="text-gray-400 text-sm">{milestone.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Files Tab */}
              <TabsContent value="files">
                <Card className="bg-gray-900/70 border-gray-700">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-white">Shared Files</CardTitle>
                    <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload File
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: 'Script_v3.pdf', size: '2.4 MB', uploaded: 'Sarah Chen', date: 'Mar 15' },
                        { name: 'Location_Photos.zip', size: '45.2 MB', uploaded: 'Marcus Rodriguez', date: 'Mar 16' },
                        { name: 'Storyboards_Act1.pdf', size: '8.7 MB', uploaded: 'Isabella Garcia', date: 'Mar 17' },
                        { name: 'Audio_References.wav', size: '120.5 MB', uploaded: 'Emma Thompson', date: 'Mar 18' }
                      ].map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-8 w-8 text-amber-500" />
                            <div>
                              <h4 className="text-white">{file.name}</h4>
                              <p className="text-gray-400 text-sm">
                                {file.size} • Uploaded by {file.uploaded} • {file.date}
                              </p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="border-gray-600 text-gray-300">
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}