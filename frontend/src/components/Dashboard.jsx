import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Sparkles, Bell, Settings, Trophy, Flame, Zap, Users, 
  BookOpen, Target, TrendingUp, Share2, Play, Star,
  MessageCircle, Calendar, Clock, Award
} from 'lucide-react';
import { mockCompanions, mockUserData, mockTools, mockStudySquads } from '../data/mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(mockUserData);
  const [selectedCompanion, setSelectedCompanion] = useState(mockCompanions[0]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const storedUser = localStorage.getItem('yolearn_user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.companion) {
        setSelectedCompanion(user.companion);
      }
    }
  }, []);

  const CompanionCard = ({ companion, isActive = false }) => (
    <Card 
      className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
        isActive ? 'border-2 border-indigo-500 bg-indigo-50' : 'border-gray-200'
      }`}
      onClick={() => setSelectedCompanion(companion)}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-12 h-12 bg-gradient-to-r ${companion.color} rounded-xl flex items-center justify-center text-xl`}>
          {companion.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{companion.name}</h3>
          <p className="text-sm text-gray-600 truncate">{companion.type}</p>
        </div>
        <Badge variant="secondary" className="text-xs">
          Lv.{companion.level}
        </Badge>
      </div>
    </Card>
  );

  const ToolCard = ({ tool }) => (
    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer group">
      <div className={`${tool.color} p-3 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
        <div className="text-2xl">{tool.icon}</div>
      </div>
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900">{tool.name}</h3>
        {tool.trending && (
          <Badge className="bg-orange-100 text-orange-600 text-xs">
            <TrendingUp className="h-3 w-3 mr-1" />
            Hot
          </Badge>
        )}
      </div>
      <p className="text-sm text-gray-600 mb-4">{tool.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{tool.uses} uses this week</span>
        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
          <Play className="h-3 w-3 mr-2" />
          Use
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, {userData.name}!</h1>
                <p className="text-sm text-gray-600">Ready to level up your learning? 🚀</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-3 py-2">
                <Flame className="h-4 w-4 mr-2" />
                {userData.streak} Day Streak
              </Badge>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview" className="flex items-center">
              <Target className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="companions" className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              AI Tutors
            </TabsTrigger>
            <TabsTrigger value="tools" className="flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              Tools
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center">
              <MessageCircle className="h-4 w-4 mr-2" />
              Social
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600">Level</p>
                    <p className="text-3xl font-bold text-blue-900">{userData.level}</p>
                  </div>
                  <Trophy className="h-8 w-8 text-blue-600" />
                </div>
              </Card>
              
              <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600">Total XP</p>
                    <p className="text-3xl font-bold text-green-900">{userData.xp.toLocaleString()}</p>
                  </div>
                  <Star className="h-8 w-8 text-green-600" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">Streak</p>
                    <p className="text-3xl font-bold text-orange-900">{userData.streak} days</p>
                  </div>
                  <Flame className="h-8 w-8 text-orange-600" />
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-600">Points</p>
                    <p className="text-3xl font-bold text-purple-900">{userData.totalPoints.toLocaleString()}</p>
                  </div>
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
              </Card>
            </div>

            {/* Active Companion */}
            <Card className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
                <div className={`w-24 h-24 bg-gradient-to-r ${selectedCompanion.color} rounded-2xl flex items-center justify-center text-4xl`}>
                  {selectedCompanion.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedCompanion.name}</h2>
                    <Badge className="bg-indigo-100 text-indigo-700">
                      Level {selectedCompanion.level}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-4">{selectedCompanion.description}</p>
                  <div className="flex items-center space-x-4">
                    <Button className="bg-indigo-600 hover:bg-indigo-700">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat with {selectedCompanion.name}
                    </Button>
                    <Button variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Customize
                    </Button>
                  </div>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200">
                  <p className="text-sm text-indigo-700 mb-2">Today's Mission</p>
                  <p className="font-medium text-indigo-900">Complete 3 study sessions</p>
                  <Progress value={66} className="mt-2" />
                  <p className="text-xs text-indigo-600 mt-1">2/3 completed</p>
                </div>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {userData.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'completed' ? 'bg-green-100' :
                      activity.type === 'achievement' ? 'bg-yellow-100' :
                      activity.type === 'social' ? 'bg-blue-100' : 'bg-orange-100'
                    }`}>
                      {activity.type === 'completed' && <BookOpen className="h-5 w-5 text-green-600" />}
                      {activity.type === 'achievement' && <Award className="h-5 w-5 text-yellow-600" />}
                      {activity.type === 'social' && <Share2 className="h-5 w-5 text-blue-600" />}
                      {activity.type === 'streak' && <Flame className="h-5 w-5 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {activity.subject || activity.title || activity.action || `${activity.count} day streak!`}
                      </p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      +{activity.xp} XP
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="companions">
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your AI Learning Squad</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Each companion has unique personalities and specialties. Switch between them based on your mood and learning needs.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockCompanions.map((companion) => (
                  <Card key={companion.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="text-center">
                      <div className={`w-20 h-20 bg-gradient-to-r ${companion.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4`}>
                        {companion.avatar}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{companion.name}</h3>
                      <p className="text-indigo-600 font-medium mb-3">{companion.type}</p>
                      <p className="text-gray-600 text-sm mb-4">{companion.description}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="secondary">Level {companion.level}</Badge>
                        <Badge className={`${companion.mood === 'focused' ? 'bg-blue-100 text-blue-700' : 
                          companion.mood === 'creative' ? 'bg-pink-100 text-pink-700' :
                          companion.mood === 'analytical' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>
                          {companion.mood}
                        </Badge>
                      </div>

                      <Button 
                        className={`w-full ${selectedCompanion.id === companion.id ? 
                          'bg-indigo-600 hover:bg-indigo-700' : 
                          'bg-gray-600 hover:bg-gray-700'
                        }`}
                        onClick={() => setSelectedCompanion(companion)}
                      >
                        {selectedCompanion.id === companion.id ? 'Active Companion' : 'Select Companion'}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tools">
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered Learning Tools</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Transform any topic into engaging content. From flashcards to memes, make learning stick with AI.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="social">
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Study Squads & Social Learning</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Learn together, compete with friends, and share your achievements. Make studying a social superpower.
                </p>
              </div>

              {/* Study Squads */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Your Study Squads</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {mockStudySquads.map((squad) => (
                    <Card key={squad.id} className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-xl">
                          {squad.avatar}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{squad.name}</h4>
                          <p className="text-sm text-gray-600">{squad.members.length} members</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Studying: {squad.subject}</p>
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Progress</span>
                          <span className="text-sm text-gray-600">{squad.progress}%</span>
                        </div>
                        <Progress value={squad.progress} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          Next: {squad.nextChallenge}
                        </Badge>
                        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                          Join Session
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Your Achievements</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {userData.badges.map((badge, index) => (
                    <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow">
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <h4 className="font-semibold text-gray-900 text-sm">{badge.name}</h4>
                      <Badge variant="secondary" className="mt-2 text-xs">
                        {badge.count}x
                      </Badge>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;