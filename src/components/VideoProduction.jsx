import React, { useState } from 'react';
import { Play, Upload, Settings, Download, Sparkles, Clock, CheckCircle } from 'lucide-react';

const VideoProduction = () => {
  const [selectedInfluencer, setSelectedInfluencer] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [script, setScript] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideos, setGeneratedVideos] = useState([]);

  const influencers = [
    { id: 'maya', name: 'Maya Chen', platform: 'Instagram' },
    { id: 'alex', name: 'Alex Rivera', platform: 'TikTok' },
    { id: 'sophie', name: 'Sophie Williams', platform: 'YouTube' },
    { id: 'marcus', name: 'Marcus Johnson', platform: 'Instagram' },
  ];

  const templates = [
    { id: 'fashion', name: 'Fashion Showcase', duration: '60s', description: 'Perfect for clothing and accessory reviews' },
    { id: 'tech', name: 'Tech Review', duration: '90s', description: 'Ideal for gadget demonstrations' },
    { id: 'fitness', name: 'Fitness Routine', duration: '45s', description: 'Great for workout content' },
    { id: 'lifestyle', name: 'Lifestyle Vlog', duration: '120s', description: 'General lifestyle content' },
  ];

  const handleGenerate = async () => {
    if (!selectedInfluencer || !selectedTemplate) return;
    
    setIsGenerating(true);
    
    // Simulate video generation
    setTimeout(() => {
      const newVideo = {
        id: Date.now(),
        title: `${templates.find(t => t.id === selectedTemplate)?.name} - ${new Date().toLocaleDateString()}`,
        influencer: influencers.find(i => i.id === selectedInfluencer)?.name,
        template: selectedTemplate,
        status: 'completed',
        createdAt: new Date().toISOString(),
        duration: templates.find(t => t.id === selectedTemplate)?.duration,
      };
      
      setGeneratedVideos(prev => [newVideo, ...prev]);
      setIsGenerating(false);
      setScript('');
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Video Production</h1>
        <p className="text-gray-400">Create high-quality videos with AI-powered automation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Production Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-effect rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-blue-400" />
              Generate New Video
            </h2>
            
            <div className="space-y-6">
              {/* Influencer Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Select Influencer
                </label>
                <select
                  value={selectedInfluencer}
                  onChange={(e) => setSelectedInfluencer(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose an influencer...</option>
                  {influencers.map((influencer) => (
                    <option key={influencer.id} value={influencer.id}>
                      {influencer.name} ({influencer.platform})
                    </option>
                  ))}
                </select>
              </div>

              {/* Template Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Video Template
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedTemplate === template.id
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-white">{template.name}</h3>
                        <span className="text-xs text-gray-400 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {template.duration}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">{template.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Script Input */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Custom Script (Optional)
                </label>
                <textarea
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  placeholder="Enter custom script or leave blank for AI-generated content..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32 resize-none"
                />
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!selectedInfluencer || !selectedTemplate || isGenerating}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Generating Video...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Generate Video</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Recent Videos */}
        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Recent Videos</h2>
          
          {generatedVideos.length === 0 ? (
            <div className="text-center py-8">
              <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">No videos generated yet</p>
              <p className="text-sm text-gray-500 mt-2">Create your first video using the form</p>
            </div>
          ) : (
            <div className="space-y-4">
              {generatedVideos.map((video) => (
                <div key={video.id} className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-white text-sm">{video.title}</h3>
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 ml-2" />
                  </div>
                  <p className="text-xs text-gray-400 mb-2">by {video.influencer}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(video.createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-white transition-colors">
                        <Settings className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-white transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoProduction;