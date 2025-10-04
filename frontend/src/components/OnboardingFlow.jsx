import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ArrowRight, ArrowLeft, Sparkles, Target, Users, Zap } from 'lucide-react';
import { mockCompanions } from '../data/mockData';

const OnboardingFlow = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedCompanion, setSelectedCompanion] = useState(null);
  const [userName, setUserName] = useState('');

  const steps = [
    { title: "What's your name?", subtitle: "Let's make this personal" },
    { title: "What's your goal?", subtitle: "Choose your learning adventure" },
    { title: "Pick your AI companion", subtitle: "Meet your new study buddy" },
    { title: "Let's get started!", subtitle: "Your learning journey begins now" }
  ];

  const goals = [
    { id: 'academic', title: 'Ace My Exams', description: 'Get better grades and understand concepts deeply', icon: Target, color: 'from-blue-500 to-indigo-500' },
    { id: 'skills', title: 'Learn New Skills', description: 'Master coding, design, languages, and more', icon: Zap, color: 'from-purple-500 to-pink-500' },
    { id: 'social', title: 'Study with Friends', description: 'Make learning a fun social activity', icon: Users, color: 'from-green-500 to-emerald-500' },
    { id: 'creative', title: 'Boost Creativity', description: 'Explore arts, writing, and creative projects', icon: Sparkles, color: 'from-orange-500 to-red-500' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      localStorage.setItem('yolearn_onboarded', 'true');
      localStorage.setItem('yolearn_user', JSON.stringify({
        name: userName,
        goal: selectedGoal,
        companion: selectedCompanion
      }));
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/');
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return userName.trim().length > 0;
      case 1: return selectedGoal !== '';
      case 2: return selectedCompanion !== null;
      case 3: return true;
      default: return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div className="max-w-md mx-auto">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-6 py-4 text-xl text-center border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                autoFocus
              />
            </div>
            {userName && (
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-xl border border-indigo-100">
                <p className="text-indigo-700">Hey {userName}! Ready to make learning your superpower? 🚀</p>
              </div>
            )}
          </div>
        );

      case 1:
        return (
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {goals.map((goal) => (
              <Card 
                key={goal.id}
                className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
                  selectedGoal === goal.id 
                    ? 'border-2 border-indigo-500 bg-indigo-50' 
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${goal.color} rounded-xl flex items-center justify-center mb-4`}>
                  <goal.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{goal.title}</h3>
                <p className="text-gray-600 text-sm">{goal.description}</p>
                {selectedGoal === goal.id && (
                  <Badge className="mt-3 bg-indigo-600 text-white">
                    Selected ✓
                  </Badge>
                )}
              </Card>
            ))}
          </div>
        );

      case 2:
        return (
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {mockCompanions.map((companion) => (
              <Card 
                key={companion.id}
                className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
                  selectedCompanion?.id === companion.id
                    ? 'border-2 border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
                onClick={() => setSelectedCompanion(companion)}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${companion.color} rounded-2xl flex items-center justify-center text-2xl mr-4`}>
                    {companion.avatar}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{companion.name}</h3>
                    <p className="text-indigo-600 font-medium">{companion.type}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-3">{companion.description}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    Level {companion.level}
                  </Badge>
                  {selectedCompanion?.id === companion.id && (
                    <Badge className="bg-indigo-600 text-white text-xs">
                      My Companion ✓
                    </Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        );

      case 3:
        return (
          <div className="text-center space-y-8 max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-2xl border border-indigo-100">
              <div className="flex items-center justify-center mb-4">
                <div className={`w-20 h-20 bg-gradient-to-r ${selectedCompanion?.color} rounded-2xl flex items-center justify-center text-3xl`}>
                  {selectedCompanion?.avatar}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome, {userName}! 🎉
              </h3>
              <p className="text-gray-700 mb-4">
                You've chosen <span className="font-semibold text-indigo-600">{selectedCompanion?.name}</span> as your AI companion.
                Time to start your learning adventure!
              </p>
              <div className="bg-white p-4 rounded-xl border border-indigo-200">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">First Mission:</span> Get your first 100 XP by completing a quick learning session!
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            YoLearn.ai
          </span>
        </div>
        <Badge variant="secondary" className="px-3 py-1">
          Step {currentStep + 1} of {steps.length}
        </Badge>
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-8">
        <Progress value={(currentStep + 1) / steps.length * 100} className="h-2" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {steps[currentStep].title}
            </h1>
            <p className="text-xl text-gray-600">
              {steps[currentStep].subtitle}
            </p>
          </div>

          {renderStep()}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center p-6 bg-white border-t border-gray-100">
        <Button 
          variant="outline" 
          onClick={handleBack}
          className="border-gray-300 text-gray-600 hover:bg-gray-50"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        
        <Button 
          onClick={handleNext}
          disabled={!canProceed()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6"
        >
          {currentStep === steps.length - 1 ? 'Launch Dashboard' : 'Continue'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default OnboardingFlow;