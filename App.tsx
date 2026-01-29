
import React, { useState } from 'react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import QuoteIdentifier from './components/QuoteIdentifier';
import Library from './components/Library';
import ImageSection from './components/ImageSection';
import Sidebar from './components/Sidebar';
import ChatSection from './components/ChatSection';
import VideoSection from './components/VideoSection';
import LiveSection from './components/LiveSection';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.AGORA);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.AGORA:
        return <Dashboard onNavigate={setActiveTab} />;
      case AppTab.IDENTIFIER:
        return <QuoteIdentifier />;
      case AppTab.LIBRARY:
        return <Library />;
      case AppTab.STUDIO:
        return <ImageSection />;
      case AppTab.CHAT:
        return <ChatSection />;
      case AppTab.VIDEO:
        return <VideoSection />;
      case AppTab.LIVE:
        return <LiveSection />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0a0c] text-zinc-200 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 relative overflow-y-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto px-6 py-10 md:px-12">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
