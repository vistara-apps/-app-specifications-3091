import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VideoProduction from './components/VideoProduction';
import AccountManagement from './components/AccountManagement';
import Analytics from './components/Analytics';
import InfluencerOnboarding from './components/InfluencerOnboarding';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'video-production':
        return <VideoProduction />;
      case 'account-management':
        return <AccountManagement />;
      case 'analytics':
        return <Analytics />;
      case 'onboarding':
        return <InfluencerOnboarding />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      <div className="flex">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {renderActiveSection()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;