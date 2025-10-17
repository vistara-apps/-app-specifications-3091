import React, { useState } from 'react';
import { Plus, Settings, Eye, EyeOff, Trash2, Edit, Link, CheckCircle, AlertCircle } from 'lucide-react';

const AccountManagement = () => {
  const [accounts, setAccounts] = useState([
    {
      id: 1,
      platform: 'Instagram',
      username: '@maya_chen_style',
      influencer: 'Maya Chen',
      status: 'connected',
      followers: '125K',
      lastPost: '2 hours ago',
      engagement: '4.2%'
    },
    {
      id: 2,
      platform: 'TikTok',
      username: '@alex_tech_reviews',
      influencer: 'Alex Rivera',
      status: 'connected',
      followers: '89K',
      lastPost: '1 day ago',
      engagement: '6.1%'
    },
    {
      id: 3,
      platform: 'YouTube',
      username: 'SophieWilliamsFit',
      influencer: 'Sophie Williams',
      status: 'pending',
      followers: '234K',
      lastPost: '3 days ago',
      engagement: '3.8%'
    },
    {
      id: 4,
      platform: 'Instagram',
      username: '@marcus_lifestyle',
      influencer: 'Marcus Johnson',
      status: 'error',
      followers: '156K',
      lastPost: '5 days ago',
      engagement: '5.3%'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newAccount, setNewAccount] = useState({
    platform: '',
    username: '',
    password: '',
    influencer: ''
  });

  const platforms = ['Instagram', 'TikTok', 'YouTube', 'Twitter'];
  const influencers = ['Maya Chen', 'Alex Rivera', 'Sophie Williams', 'Marcus Johnson'];

  const handleAddAccount = () => {
    if (newAccount.platform && newAccount.username && newAccount.influencer) {
      const account = {
        id: Date.now(),
        ...newAccount,
        status: 'pending',
        followers: '0',
        lastPost: 'Never',
        engagement: '0%'
      };
      setAccounts(prev => [account, ...prev]);
      setNewAccount({ platform: '', username: '', password: '', influencer: '' });
      setShowAddModal(false);
    }
  };

  const handleDeleteAccount = (id) => {
    setAccounts(prev => prev.filter(account => account.id !== id));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'bg-green-500/20 text-green-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'error':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Account Management</h1>
          <p className="text-gray-400">Manage social media accounts for your synthetic influencers</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Account</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">{accounts.length}</p>
              <p className="text-sm text-gray-400">Total Accounts</p>
            </div>
            <Link className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">{accounts.filter(a => a.status === 'connected').length}</p>
              <p className="text-sm text-gray-400">Connected</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>
        
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">{accounts.filter(a => a.status === 'pending').length}</p>
              <p className="text-sm text-gray-400">Pending</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">{accounts.filter(a => a.status === 'error').length}</p>
              <p className="text-sm text-gray-400">Errors</p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="glass-effect rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">Connected Accounts</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Platform</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Username</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Influencer</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Status</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Followers</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Last Post</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {accounts.map((account) => (
                <tr key={account.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        account.platform === 'Instagram' ? 'bg-pink-500/20' :
                        account.platform === 'TikTok' ? 'bg-purple-500/20' :
                        account.platform === 'YouTube' ? 'bg-red-500/20' :
                        'bg-blue-500/20'
                      }`}>
                        <span className="text-white text-xs font-bold">
                          {account.platform.charAt(0)}
                        </span>
                      </div>
                      <span className="text-white font-medium">{account.platform}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-300">{account.username}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-300">{account.influencer}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(account.status)}
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(account.status)}`}>
                        {account.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-300">{account.followers}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-400 text-sm">{account.lastPost}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-700">
                        <Settings className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-700">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteAccount(account.id)}
                        className="p-2 text-red-400 hover:text-red-300 transition-colors rounded-lg hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Account Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-effect rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-white mb-6">Add New Account</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Platform</label>
                <select
                  value={newAccount.platform}
                  onChange={(e) => setNewAccount(prev => ({ ...prev, platform: e.target.value }))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select platform...</option>
                  {platforms.map((platform) => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
                <input
                  type="text"
                  value={newAccount.username}
                  onChange={(e) => setNewAccount(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="@username"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Linked Influencer</label>
                <select
                  value={newAccount.influencer}
                  onChange={(e) => setNewAccount(prev => ({ ...prev, influencer: e.target.value }))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select influencer...</option>
                  {influencers.map((influencer) => (
                    <option key={influencer} value={influencer}>{influencer}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAccount}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Add Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountManagement;