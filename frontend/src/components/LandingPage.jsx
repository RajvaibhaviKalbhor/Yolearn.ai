import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Sparkles, Brain, Users, Zap, ArrowRight, Play, Star, MessageCircle } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [demoInput, setDemoInput] = useState('');
  const [demoOutput, setDemoOutput] = useState('');

  const handleDemoTry = () => {
    if (!demoInput.trim()) return;
    
    // Mock AI response
    const responses = {
      "photosynthesis": "🌱 Photosynthesis is like nature's solar panels! Plants capture sunlight and convert CO₂ + H₂O into glucose + oxygen. Think of it as: Sun Energy → Leaf Factory → Food + Fresh Air. The chlorophyll in leaves acts like tiny green machines working 24/7 to keep us alive! 🌿✨",
      "quadratic formula": "📐 The quadratic formula: x = (-b ± √(b²-4ac)) / 2a. Think of it as the 'magic key' that unlocks any ax² + bx + c = 0 equation! The ± means you get TWO solutions. Pro tip: The discriminant (b²-4ac) tells you if solutions are real or imaginary! 🔢✨",
      "world war 2": "🌍 WWII (1939-1945): The ultimate showdown between Axis (Germany, Japan, Italy) vs Allies (UK, USSR, USA, France). Key turning points: Pearl Harbor brought USA in, D-Day opened Western front, atomic bombs ended Pacific war. Result: ~70M casualties, birth of UN, start of Cold War era. 📚⚡"
    };
    
    const key = Object.keys(responses).find(k => demoInput.toLowerCase().includes(k));
    setDemoOutput(key ? responses[key] : `🤖 Hey! I'd love to explain "${demoInput}" in a fun, engaging way! Imagine if learning felt like discovering secrets with your smartest friend. That's what I do - I break down complex topics into bite-sized, memorable chunks that actually stick! ✨🧠`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            YoLearn.ai
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
          <a href="#companions" className="text-gray-600 hover:text-indigo-600 transition-colors">AI Tutors</a>
          <a href="#community" className="text-gray-600 hover:text-indigo-600 transition-colors">Community</a>
          <Button variant="outline" className="border-indigo-200 text-indigo-600 hover:bg-indigo-50">
            Sign In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <Badge className="mb-6 bg-indigo-100 text-indigo-700 border-indigo-200 px-4 py-2">
            <Sparkles className="h-4 w-4 mr-2" />
            Powered by GPT-4 & Advanced AI
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your AI Study{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Companion
            </span>
            <br />
            That Actually Gets You
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Meet your emotionally intelligent AI tutors who adapt to your vibe, make learning addictive, 
            and turn studying into your favorite social activity.
          </p>
          
          {/* Live Demo */}
          <Card className="max-w-2xl mx-auto p-6 mb-8 border-2 border-indigo-100 shadow-xl">
            <div className="flex items-center mb-4">
              <Play className="h-5 w-5 text-indigo-600 mr-2" />
              <span className="font-semibold text-gray-800">Try Yo AI Right Now</span>
            </div>
            <div className="flex space-x-3 mb-4">
              <input
                type="text"
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                placeholder="Ask about photosynthesis, quadratic formula, world war 2..."
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleDemoTry()}
              />
              <Button onClick={handleDemoTry} className="bg-indigo-600 hover:bg-indigo-700 px-6">
                <Zap className="h-4 w-4 mr-2" />
                Ask Yo
              </Button>
            </div>
            {demoOutput && (
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-100">
                <p className="text-gray-800 leading-relaxed">{demoOutput}</p>
              </div>
            )}
          </Card>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button 
              size="lg" 
              onClick={() => navigate('/onboarding')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Start Learning for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50 px-8 py-4 text-lg"
            >
              Watch Demo
              <Play className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { number: "50K+", label: "Active Learners", icon: Users },
            { number: "2M+", label: "Study Sessions", icon: Brain },
            { number: "95%", label: "Love Their AI Tutor", icon: Star },
            { number: "4.9★", label: "App Store Rating", icon: MessageCircle }
          ].map((stat, index) => (
            <Card key={index} className="p-6 text-center border-gray-100 hover:shadow-lg transition-shadow">
              <stat.icon className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Preview */}
      <section id="features" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Gen Z is Obsessed with YoLearn
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              It's not just another study app. It's your personal AI squad that makes learning feel like gaming.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "AI That Gets Your Vibe",
                description: "Choose from Chill Buddy, Quick Hack, or Deep Dive modes. Your AI tutor adapts to your energy and learning style.",
                icon: Brain,
                color: "from-blue-500 to-cyan-500"
              },
              {
                title: "Gamified Learning",
                description: "Streaks, XP, achievements, and leaderboards. Studying becomes as addictive as your favorite mobile game.",
                icon: Zap,
                color: "from-purple-500 to-pink-500"
              },
              {
                title: "Social Study Squads",
                description: "Learn with friends, share achievements, compete in challenges. Make studying a social superpower.",
                icon: Users,
                color: "from-green-500 to-emerald-500"
              }
            ].map((feature, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-shadow border-gray-100">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform How You Learn?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who've made learning their superpower with AI companions.
          </p>
          <Button 
            size="lg"
            onClick={() => navigate('/onboarding')}
            className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;