import React, { useState } from 'react';
import { Home } from './pages/Home';
import { History } from './pages/History';
import { HomeIcon, HistoryIcon } from 'lucide-react';
export function App() {
  const [activeTab, setActiveTab] = useState('home');
  return <div className="flex flex-col w-full min-h-screen bg-gray-50">
      <main className="flex-1 w-full max-w-md mx-auto p-4">
        {activeTab === 'home' ? <Home /> : <History />}
      </main>
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full">
        <div className="max-w-md mx-auto px-4">
          <div className="flex justify-around">
            <button className={`flex flex-col items-center py-3 px-6 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-500'}`} onClick={() => setActiveTab('home')}>
              <HomeIcon size={24} />
              <span className="text-sm mt-1">Home</span>
            </button>
            <button className={`flex flex-col items-center py-3 px-6 ${activeTab === 'history' ? 'text-blue-600' : 'text-gray-500'}`} onClick={() => setActiveTab('history')}>
              <HistoryIcon size={24} />
              <span className="text-sm mt-1">History</span>
            </button>
          </div>
        </div>
      </nav>
    </div>;
}