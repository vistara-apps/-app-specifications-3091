import React, { useState } from 'react';
import { TrendingUp, Users, Eye, Heart, Share2, Calendar, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const engagementData = [
    { date: 'Mon', views: 12000, likes: 850, shares: 120 },
    { date: 'Tue', views: 15000, likes: 920, shares: 150 },
    { date: 'Wed', views: 18000, likes: 1200, shares: 180 },
    { date: 'Thu', views: 14000, likes: 980, shares: 140 },
    { date: 'Fri', views: 22000, likes: 1500, shares: 220 },
    { date: 'Sat', views: 28000, likes: 1800, shares: 280 },
    { date: 'Sun', views: 24000, likes: 1600, shares: 240 },
  ];

  const influencerPerformance = [
    { name: 'Maya Chen', engagement: 4.2, followers: 125000, growth: 15.3 },
    { name: 'Alex Rivera', engagement: 6.1, followers: 89000, growth: 22.1 },
    { name: 'Sophie Williams', engagement: 3.8, followers: 234000, growth: 8.7 },
    { name: 'Marcus Johnson', engagement: 5.3, followers: 156000, growth: 18.9 },
  ];

  const platformData = [
    { name: 'Instagram', value: 45, color: '#E1306C' },
    { name: 'TikTok', value: 30, color: '#FF0050' },
    { name: 'YouTube', value: 20, color: '#FF0000' },
    { name: 'Twitter', value: 5, color: '#1DA1F2' },
  ];

  const contentTypeData = [
    { type: 'Fashion', videos: 45, avgViews: 18500 },
    { type: 'Tech', videos: 32, avgViews: 22000 },
    { type: 'Fitness', videos: 28, avgViews: 15800 },
    { type: 'Lifestyle', videos: 38, avgViews: 19200 },
  ];

  const metrics = [
    { label: 'Total Views', value: '2.4M', change: '+15.3%', icon: Eye, color: 'blue' },
    { label: 'Total Likes', value: '185K', change: '+12.7%', icon: Heart, color: 'red' },
    { label: 'Total Shares', value: '28.5K', change: '+18.9%', icon: Share2, color: 'green' },
    { label: 'Avg Engagement', value: '4.8%', change: '+2.1%', icon: TrendingUp, color: 'purple' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-gray-400">Track performance and optimize your synthetic influencer network</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="glass-effect rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${metric.color}-500/20`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-400`} />
                </div>
                <span className="text-green-400 text-sm font-medium">{metric.change}</span>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{metric.value}</p>
                <p className="text-sm text-gray-400">{metric.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Engagement Trends */}
        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Engagement Trends</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="views" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="likes" stroke="#EF4444" strokeWidth={2} />
                <Line type="monotone" dataKey="shares" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Platform Distribution</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {platformData.map((platform, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: platform.color }}
                ></div>
                <span className="text-sm text-gray-300">{platform.name}: {platform.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Types */}
        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Content Type Performance</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contentTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="type" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="avgViews" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Influencer Performance */}
        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Influencer Performance</h2>
          <div className="space-y-4">
            {influencerPerformance.map((influencer, index) => (
              <div key={index} className="p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-white">{influencer.name}</h3>
                  <span className="text-green-400 text-sm">+{influencer.growth}%</span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Engagement</p>
                    <p className="text-white font-medium">{influencer.engagement}%</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Followers</p>
                    <p className="text-white font-medium">{(influencer.followers / 1000).toFixed(0)}K</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Growth</p>
                    <p className="text-white font-medium">+{influencer.growth}%</p>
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

export default Analytics;