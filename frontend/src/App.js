import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'add-expense':
        return (
          <div className="min-h-screen bg-gradient-to-br from-[#334B5D] to-[#2C4B5E] p-8 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-12 shadow-2xl max-w-md w-full">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Add New Expense</h2>
              <p className="text-gray-600">This feature is coming soon...</p>
            </div>
          </div>
        );
      case 'history':
        return (
          <div className="min-h-screen bg-gradient-to-br from-[#334B5D] to-[#2C4B5E] p-8 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-12 shadow-2xl max-w-md w-full">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Expense History</h2>
              <p className="text-gray-600">This feature is coming soon...</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen bg-gradient-to-br from-[#334B5D] to-[#2C4B5E] p-8 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-12 shadow-2xl max-w-md w-full">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Settings</h2>
              <p className="text-gray-600">This feature is coming soon...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="ml-48 flex-1">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
