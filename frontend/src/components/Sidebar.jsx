import React from 'react';
import { Home, Plus, Clock, Settings } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'add-expense', label: 'Add Expense', icon: Plus },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="w-48 bg-[#2C4B5E] h-screen fixed left-0 top-0 flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="flex items-center justify-center h-24 border-b border-[#3d5c6f]">
        <div className="text-[#4ADE80] text-4xl font-bold">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path d="M20 15 L20 35 L25 35 L25 20 L30 15 Z" fill="#4ADE80"/>
            <path d="M30 20 L30 40 L35 40 L35 25 L40 20 Z" fill="#4ADE80" opacity="0.7"/>
          </svg>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 pt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full px-6 py-4 flex items-center gap-3 text-left transition-all duration-300 ${
                isActive
                  ? 'bg-[#3B82F6] text-white border-l-4 border-[#60A5FA]'
                  : 'text-gray-300 hover:bg-[#3d5c6f] hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
