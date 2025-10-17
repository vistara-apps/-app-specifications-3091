import React, { useState } from 'react';
import { User, Camera, Settings, CheckCircle, ArrowRight, Upload, Sparkles } from 'lucide-react';

const InfluencerOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [influencerData, setInfluencerData] = useState({
    name: '',
    bio: '',
    niche: '',
    personality: '',
    profilePicture: null,
    platforms: [],
    contentStyle: ''
  });

  const steps = [
    { id: 1, title: 'Basic Information', icon: User },
    { id: 2, title: 'Profile Setup', icon: Camera },
    { id: 3, title: 'Platform Selection', icon: Settings },
    { id: 4, title: 'Content Preferences', icon: Sparkles },
  ];

  const niches = [
    'Fashion & Style',
    'Technology',
    'Fitness & Health',
    'Lifestyle',
    'Beauty & Cosmetics',
    'Gaming',
    'Food & Cooking',
    'Travel',
    'Business & Finance',
    'Education'
  ];

  const personalities = [
    'Friendly & Approachable',
    'Professional & Expert',
    'Fun & Energetic',
    'Calm & Minimalist',
    'Bold & Confident',
    'Quirky & Creative'
  ];

  const platforms = [
    { name: 'Instagram', description: 'Photo and video sharing' },
    { name: 'TikTok', description: 'Short-form video content' },
    { name: 'YouTube', description: 'Long-form video content' },
    { name: 'Twitter', description: 'Microblogging and updates' }
  ];

  const contentStyles = [
    'Educational & Informative',
    'Entertainment & Fun',
    'Inspirational & Motivational',
    'Behind-the-scenes',
    'Product Reviews',
    'Tutorials & How-to'
  ];

  const handleInputChange = (field, value) => {
    setInfluencerData(prev => ({ ...prev, [field]: value }));
  };

  const handlePlatformToggle = (platform) => {
    setInfluencerData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Handle influencer creation
    console.log('Creating influencer:', influencerData);
    // Reset form or redirect
    setCurrentStep(1);
    setInfluencerData({
      name: '',
      bio: '',
      niche: '',
      personality: '',
      profilePicture: null,
      platforms: [],
      contentStyle: ''
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Influencer Name
              </label>
              <input
                type="text"
                value={influencerData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter influencer name..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Bio
              </label>
              <textarea
                value={influencerData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder="Write a compelling bio..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32 resize-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Niche
              </label>
              <select
                value={influencerData.niche}
                onChange={(e) => handleInputChange('niche', e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a niche...</option>
                {niches.map((niche) => (
                  <option key={niche} value={niche}>{niche}</option>
                ))}
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Profile Picture
              </label>
              <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-gray-600 transition-colors">
                <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 mb-2">Upload profile picture</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                  Choose File
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Personality Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {personalities.map((personality) => (
                  <div
                    key={personality}
                    onClick={() => handleInputChange('personality', personality)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      influencerData.personality === personality
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800/70'
                    }`}
                  >
                    <p className="text-white font-medium">{personality}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-4">
                Select Platforms
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {platforms.map((platform) => (
                  <div
                    key={platform.name}
                    onClick={() => handlePlatformToggle(platform.name)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      influencerData.platforms.includes(platform.name)
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-white">{platform.name}</h3>
                      {influencerData.platforms.includes(platform.name) && (
                        <CheckCircle className="w-5 h-5 text-blue-400" />
                      )}
                    </div>
                    <p className="text-sm text-gray-400">{platform.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-blue-400 text-sm">
                💡 <strong>Tip:</strong> Starting with 1-2 platforms allows for better focus and higher quality content production.
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Primary Content Style
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {contentStyles.map((style) => (
                  <div
                    key={style}
                    onClick={() => handleInputChange('contentStyle', style)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      influencerData.contentStyle === style
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800/70'
                    }`}
                  >
                    <p className="text-white font-medium">{style}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-800/50 rounded-lg p-6">
              <h3 className="text-white font-medium mb-4">Review Your Influencer</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Name:</span>
                  <span className="text-white">{influencerData.name || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Niche:</span>
                  <span className="text-white">{influencerData.niche || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Personality:</span>
                  <span className="text-white">{influencerData.personality || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Platforms:</span>
                  <span className="text-white">{influencerData.platforms.join(', ') || 'None selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Content Style:</span>
                  <span className="text-white">{influencerData.contentStyle || 'Not set'}</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Add New Influencer</h1>
        <p className="text-gray-400">Create and customize a new synthetic influencer for your network</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Steps Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-effect rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Setup Steps</h2>
            <div className="space-y-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      currentStep === step.id
                        ? 'bg-blue-500/20 text-blue-400'
                        : currentStep > step.id
                        ? 'bg-green-500/20 text-green-400'
                        : 'text-gray-400'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      currentStep === step.id
                        ? 'bg-blue-500/20'
                        : currentStep > step.id
                        ? 'bg-green-500/20'
                        : 'bg-gray-800'
                    }`}>
                      {currentStep > step.id ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <span className="font-medium">{step.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="glass-effect rounded-xl p-6">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-2">
                Step {currentStep}: {steps.find(s => s.id === currentStep)?.title}
              </h2>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {renderStepContent()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                Previous
              </button>
              
              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Create Influencer</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerOnboarding;