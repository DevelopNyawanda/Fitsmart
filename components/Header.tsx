
import React from 'react';
import { Page } from '../types';
import { IconDashboard, IconWorkout, IconNutrition, IconChat } from './IconComponents';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col sm:flex-row items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
      isActive ? 'bg-emerald-500 text-white' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
    }`}
  >
    {icon}
    <span className="text-xs sm:text-sm font-medium">{label}</span>
  </button>
);

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/30 backdrop-blur-lg z-50 border-b border-white/10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <svg width="32" height="32" viewBox="0 0 24 24" className="text-emerald-400" fill="currentColor">
             <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.59V15H9v-2.5h2V10c0-1.65 1.35-3 3-3h2.5v2.5H14c-.28 0-.5.22-.5.5v2h2.5l-.5 2.5H14v2.59c-1.33.48-2.37 1.52-2.82 2.82H11z"/>
           </svg>
           <h1 className="text-xl font-bold text-white tracking-wider">FitSmart</h1>
        </div>
        <nav className="flex items-center space-x-2 sm:space-x-4">
          <NavItem
            label="Dashboard"
            icon={<IconDashboard />}
            isActive={currentPage === Page.DASHBOARD}
            onClick={() => setCurrentPage(Page.DASHBOARD)}
          />
          <NavItem
            label="Workout"
            icon={<IconWorkout />}
            isActive={currentPage === Page.WORKOUT}
            onClick={() => setCurrentPage(Page.WORKOUT)}
          />
          <NavItem
            label="Nutrition"
            icon={<IconNutrition />}
            isActive={currentPage === Page.NUTRITION}
            onClick={() => setCurrentPage(Page.NUTRITION)}
          />
          <NavItem
            label="Chat"
            icon={<IconChat />}
            isActive={currentPage === Page.CHAT}
            onClick={() => setCurrentPage(Page.CHAT)}
          />
        </nav>
      </div>
    </header>
  );
};

export default Header;
