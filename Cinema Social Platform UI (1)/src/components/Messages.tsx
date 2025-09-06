import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Search,
  Plus,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreHorizontal,
  Users,
  Film,
  Clock,
  Check,
  CheckCheck,
  Smile
} from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'file' | 'project';
  isRead: boolean;
  fileUrl?: string;
  fileName?: string;
}

interface Conversation {
  id: string;
  name: string;
  isGroup: boolean;
  participants: {
    id: string;
    name: string;
    craft?: string;
    avatar?: string;
    isOnline: boolean;
  }[];
  lastMessage?: Message;
  unreadCount: number;
  projectName?: string;
}

interface MessagesProps {
  userData?: {
    fullName: string;
    email: string;
    accountType: 'professional' | 'producer';
    craft?: string;
  } | null;
}

export function Messages({ userData }: MessagesProps) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showNewChat, setShowNewChat] = useState(false);

  // Mock data for conversations
  const [conversations] = useState<Conversation[]>([
    {
      id: '1',
      name: 'Sarah Chen',
      isGroup: false,
      participants: [
        { id: '1', name: 'Sarah Chen', craft: 'Cinematographer', isOnline: true, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b67d86b?w=150' }
      ],
      lastMessage: {
        id: '1',
        senderId: '1',
        senderName: 'Sarah Chen',
        content: 'The lighting setup looks perfect for the night scenes. When do you want to start shooting?',
        timestamp: new Date(Date.now() - 300000),
        type: 'text',
        isRead: false
      },
      unreadCount: 2
    },
    {
      id: '2',
      name: 'Indie Film Project Team',
      isGroup: true,
      participants: [
        { id: '2', name: 'Marcus Rodriguez', craft: 'Director', isOnline: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
        { id: '3', name: 'Emma Thompson', craft: 'Sound Designer', isOnline: false },
        { id: '4', name: 'James Park', craft: 'Editor', isOnline: true }
      ],
      lastMessage: {
        id: '2',
        senderId: '2',
        senderName: 'Marcus Rodriguez',
        content: 'Updated the shooting schedule. Please review by tomorrow.',
        timestamp: new Date(Date.now() - 3600000),
        type: 'file',
        isRead: true,
        fileName: 'shooting_schedule_v2.pdf'
      },
      unreadCount: 0,
      projectName: 'Indie Film Project'
    },
    {
      id: '3',
      name: 'Alex Kim',
      isGroup: false,
      participants: [
        { id: '5', name: 'Alex Kim', craft: 'Producer', isOnline: false, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }
      ],
      lastMessage: {
        id: '3',
        senderId: '5',
        senderName: 'Alex Kim',
        content: 'Great portfolio! I have a documentary project that might interest you.',
        timestamp: new Date(Date.now() - 86400000),
        type: 'text',
        isRead: true
      },
      unreadCount: 0
    }
  ]);

  // Mock messages for selected conversation
  const [messages] = useState<{ [key: string]: Message[] }>({
    '1': [
      {
        id: '1',
        senderId: '1',
        senderName: 'Sarah Chen',
        content: 'Hi! I reviewed your project requirements and I think my cinematography style would be a great fit.',
        timestamp: new Date(Date.now() - 7200000),
        type: 'text',
        isRead: true
      },
      {
        id: '2',
        senderId: 'current',
        senderName: userData?.fullName || 'You',
        content: 'That sounds excellent! I loved your work on the urban thriller. Can we discuss the lighting approach for our night scenes?',
        timestamp: new Date(Date.now() - 3600000),
        type: 'text',
        isRead: true
      },
      {
        id: '3',
        senderId: '1',
        senderName: 'Sarah Chen',
        content: 'The lighting setup looks perfect for the night scenes. When do you want to start shooting?',
        timestamp: new Date(Date.now() - 300000),
        type: 'text',
        isRead: false
      }
    ],
    '2': [
      {
        id: '1',
        senderId: '2',
        senderName: 'Marcus Rodriguez',
        content: 'Welcome to the team everyone! Excited to work on this project together.',
        timestamp: new Date(Date.now() - 86400000),
        type: 'text',
        isRead: true
      },
      {
        id: '2',
        senderId: '2',
        senderName: 'Marcus Rodriguez',
        content: 'Updated the shooting schedule. Please review by tomorrow.',
        timestamp: new Date(Date.now() - 3600000),
        type: 'file',
        isRead: true,
        fileName: 'shooting_schedule_v2.pdf'
      }
    ]
  });

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const selectedConv = conversations.find(c => c.id === selectedConversation);
  const currentMessages = selectedConversation ? messages[selectedConversation] || [] : [];

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      // In a real app, this would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex h-[80vh] bg-gray-900/50 rounded-xl overflow-hidden">
          
          {/* Conversations Sidebar */}
          <div className="w-1/3 border-r border-gray-700 flex flex-col">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl text-white">Messages</h1>
                <Dialog open={showNewChat} onOpenChange={setShowNewChat}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-black">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-900 border-gray-700">
                    <DialogHeader>
                      <DialogTitle className="text-white">Start New Conversation</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="Search professionals or producers..."
                        className="bg-gray-800 border-gray-600 text-white"
                      />
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {/* Mock contact list */}
                        {[
                          { name: 'David Chen', craft: 'Director', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
                          { name: 'Lisa Wang', craft: 'Sound Designer' },
                          { name: 'Mike Johnson', craft: 'Editor' }
                        ].map((contact, index) => (
                          <div key={index} className="flex items-center p-3 rounded-lg bg-gray-800 hover:bg-gray-700 cursor-pointer">
                            <Avatar className="h-10 w-10 mr-3">
                              <AvatarImage src={contact.avatar} />
                              <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-white text-sm">{contact.name}</p>
                              <p className="text-gray-400 text-xs">{contact.craft}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-600 text-white"
                />
              </div>
            </div>
            
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-2">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={`p-4 rounded-lg cursor-pointer transition-colors ${
                      selectedConversation === conversation.id
                        ? 'bg-amber-500/10 border border-amber-500/20'
                        : 'bg-gray-800/50 hover:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        {conversation.isGroup ? (
                          <div className="h-12 w-12 bg-amber-500/20 rounded-full flex items-center justify-center mr-3">
                            <Users className="h-6 w-6 text-amber-500" />
                          </div>
                        ) : (
                          <div className="relative mr-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={conversation.participants[0]?.avatar} />
                              <AvatarFallback>
                                {conversation.participants[0]?.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            {conversation.participants[0]?.isOnline && (
                              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 border-2 border-gray-900 rounded-full" />
                            )}
                          </div>
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center">
                            <h3 className="text-white text-sm truncate mr-2">
                              {conversation.name}
                            </h3>
                            {conversation.projectName && (
                              <Badge variant="outline" className="text-xs text-amber-500 border-amber-500/50">
                                <Film className="h-3 w-3 mr-1" />
                                {conversation.projectName}
                              </Badge>
                            )}
                          </div>
                          {!conversation.isGroup && conversation.participants[0]?.craft && (
                            <p className="text-xs text-gray-400">{conversation.participants[0].craft}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end">
                        {conversation.lastMessage && (
                          <span className="text-xs text-gray-400 mb-1">
                            {formatTime(conversation.lastMessage.timestamp)}
                          </span>
                        )}
                        {conversation.unreadCount > 0 && (
                          <Badge className="bg-amber-500 text-black text-xs">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    {conversation.lastMessage && (
                      <p className="text-sm text-gray-300 truncate">
                        {conversation.lastMessage.type === 'file' ? (
                          <span className="flex items-center">
                            <Paperclip className="h-3 w-3 mr-1" />
                            {conversation.lastMessage.fileName}
                          </span>
                        ) : (
                          conversation.lastMessage.content
                        )}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          
          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConv ? (
              <>
                {/* Chat Header */}
                <div className="p-6 border-b border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {selectedConv.isGroup ? (
                        <div className="h-12 w-12 bg-amber-500/20 rounded-full flex items-center justify-center mr-4">
                          <Users className="h-6 w-6 text-amber-500" />
                        </div>
                      ) : (
                        <div className="relative mr-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={selectedConv.participants[0]?.avatar} />
                            <AvatarFallback>
                              {selectedConv.participants[0]?.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          {selectedConv.participants[0]?.isOnline && (
                            <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 border-2 border-gray-900 rounded-full" />
                          )}
                        </div>
                      )}
                      
                      <div>
                        <h2 className="text-xl text-white">{selectedConv.name}</h2>
                        <p className="text-sm text-gray-400">
                          {selectedConv.isGroup 
                            ? `${selectedConv.participants.length} members`
                            : selectedConv.participants[0]?.isOnline ? 'Online' : 'Offline'
                          }
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Messages */}
                <ScrollArea className="flex-1 p-6">
                  <div className="space-y-4">
                    {currentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.senderId === 'current' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.senderId === 'current'
                            ? 'bg-amber-500 text-black'
                            : 'bg-gray-700 text-white'
                        }`}>
                          {message.type === 'file' ? (
                            <div className="flex items-center">
                              <Paperclip className="h-4 w-4 mr-2" />
                              <span className="text-sm">{message.fileName}</span>
                            </div>
                          ) : (
                            <p className="text-sm">{message.content}</p>
                          )}
                          
                          <div className="flex items-center justify-between mt-1">
                            <span className={`text-xs ${
                              message.senderId === 'current' ? 'text-black/70' : 'text-gray-400'
                            }`}>
                              {formatTime(message.timestamp)}
                            </span>
                            {message.senderId === 'current' && (
                              <div className="ml-2">
                                {message.isRead ? (
                                  <CheckCheck className="h-3 w-3 text-black/70" />
                                ) : (
                                  <Check className="h-3 w-3 text-black/70" />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                
                {/* Message Input */}
                <div className="p-6 border-t border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 relative">
                      <Textarea
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        className="bg-gray-800 border-gray-600 text-white resize-none min-h-[44px] max-h-32"
                      />
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Smile className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-amber-500 hover:bg-amber-600 text-black"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              /* No conversation selected */
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-20 w-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Film className="h-10 w-10 text-gray-400" />
                  </div>
                  <h3 className="text-xl text-white mb-2">Select a conversation</h3>
                  <p className="text-gray-400 mb-6">
                    Choose from your existing conversations or start a new one with film professionals.
                  </p>
                  <Button 
                    onClick={() => setShowNewChat(true)}
                    className="bg-amber-500 hover:bg-amber-600 text-black"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Start New Chat
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}