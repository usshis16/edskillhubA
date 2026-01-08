
import React from 'react';
import { AppScreen } from '../types';

interface SidebarProps {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentScreen, setScreen, isCollapsed, onToggle }) => {
  const navItems = [
    { id: AppScreen.HOME, label: 'Home', icon: 'home' },
    { id: AppScreen.HISTORY, label: 'History', icon: 'history' },
    { id: AppScreen.SETTINGS, label: 'Settings', icon: 'settings' },
    { id: AppScreen.HELP, label: 'Help', icon: 'help_outline' },
  ];

  return (
    <aside 
      className={`bg-white dark:bg-[#1e1f20] flex-shrink-0 border-r border-gray-100 dark:border-gray-800 flex flex-col transition-all duration-300 ease-in-out z-20 relative overflow-hidden ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Header with Logo & Collapse Toggle */}
      <div className={`h-20 flex items-center transition-all duration-300 ${isCollapsed ? 'justify-center px-0' : 'px-6 justify-between'}`}>
        <div 
          className="flex items-center gap-2 cursor-pointer group shrink-0" 
          onClick={() => setScreen(AppScreen.HOME)}
        >
          <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#F97316"/>
              <path d="M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="#F97316"/>
            </svg>
          </div>
          {!isCollapsed && (
            <span className="font-bold text-xl text-[#1f1f1f] dark:text-white tracking-tight whitespace-nowrap">
              EdSkill Hub
            </span>
          )}
        </div>

        {!isCollapsed && (
          <button 
            onClick={onToggle}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <span className="material-icons-outlined text-lg">notes</span>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className={`flex-1 py-4 space-y-1 transition-all duration-300 ${isCollapsed ? 'px-2' : 'px-3'}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setScreen(item.id)}
            className={`flex items-center w-full transition-all duration-200 group relative ${
              isCollapsed ? 'justify-center p-3 rounded-xl' : 'px-4 py-3 rounded-xl'
            } ${
              currentScreen === item.id 
                ? 'bg-[#1a73e8] text-white' 
                : 'text-[#444746] dark:text-[#c4c7c5] hover:bg-gray-100 dark:hover:bg-white/5'
            }`}
          >
            <span className={`material-icons text-[22px] shrink-0 ${
              isCollapsed ? '' : 'mr-4'
            }`}>
              {item.icon}
            </span>
            {!isCollapsed && (
              <span className="text-[15px] font-medium whitespace-nowrap">
                {item.label}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className={`mt-auto border-t border-gray-100 dark:border-gray-800 transition-all duration-300 ${isCollapsed ? 'p-3' : 'p-4'}`}>
        <button className={`flex items-center w-full text-left rounded-xl transition-all duration-300 hover:bg-gray-50 dark:hover:bg-white/5 ${isCollapsed ? 'justify-center p-1' : 'p-2'}`}>
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            JD
          </div>
          {!isCollapsed && (
            <div className="ml-3 overflow-hidden">
              <p className="text-[14px] font-bold text-[#1f1f1f] dark:text-white truncate">John Doe</p>
              <p className="text-[10px] font-bold text-[#1a73e8] uppercase tracking-wider">● PRO PLAN</p>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
