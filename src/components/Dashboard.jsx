import React from 'react';
import { Users, Video, TrendingUp, DollarSign, Play, Eye, Heart, Share2 } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Active Influencers', value: '24', icon: Users, change: '+3 this month', color: 'blue' },
    { label: 'Videos Generated', value: '28,800', icon: Video, change: '+1,200 this week', color: 'green' },
    { label: 'Total Engagement', value: '2.4M', icon: TrendingUp, change: '+15.3% vs last month', color: 'purple' },
    { label: 'Monthly Revenue', value: '$2,376', icon: DollarSign, change: '+$297 this month', color: 'orange' },
  ];

  const recentInfluencers = [
    { id: 1, name: 'Maya Chen', platform: 'Instagram', followers: '125K', engagement: '4.2%', status: 'active' },
    { id: 2, name: 'Alex Rivera', platform: 'TikTok', followers: '89K', engagement: '6.1%', status: 'active' },
    { id: 3, name: 'Sophie Williams', platform: 'YouTube', followers: '234K', engagement: '3.8%', status: 'generating' },
    { id: 4, name: 'Marcus Johnson', platform: 'Instagram', followers: '156K', engagement: '5.3%', status: 'active' },
  ];

  const recentVideos = [
    { id: 1, title: 'Summer Fashion Trends 2024', influencer: 'Maya Chen', views: '45.2K', likes: '3.1K', shares: '892' },
    { id: 2, title: 'Tech Review: Latest Smartphone', influencer: 'Alex Rivera', views: '28.7K', likes: '2.3K', shares: '567' },
    { id: 3, title: 'Fitness Motivation Monday', influencer: 'Sophie Williams', views: '67.3K', likes: '4.8K', shares: '1.2K' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Monitor your synthetic influencer network performance</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Generate Content</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glass-effect rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-500/20`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-400 mb-2">{stat.label}</p>
                <p className="text-xs text-green-400">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Influencers */}
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Active Influencers</h2>
            <button className="text-blue-400 hover:text-blue-300 text-sm">View All</button>
          </div>
          <div className="space-y-4">
            {recentInfluencers.map((influencer) => (
              <div key={influencer.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{influencer.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{influencer.name}</p>
                    <p className="text-gray-400 text-sm">{influencer.platform} • {influencer.followers} followers</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{influencer.engagement}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                    influencer.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {influencer.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Videos */}
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Videos</h2>
            <button className="text-blue-400 hover:text-blue-300 text-sm">View All</button>
          </div>
          <div className="space-y-4">
            {recentVideos.map((video) => (
              <div key={video.id} className="p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors">
                <h3 className="text-white font-medium mb-2">{video.title}</h3>
                <p className="text-gray-400 text-sm mb-3">by {video.influencer}</p>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{video.views}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{video.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Share2 className="w-4 h-4" />
                      <span>{video.shares}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;