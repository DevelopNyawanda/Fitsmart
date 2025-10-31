
import React, { useState, useMemo } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import WorkoutPlan from './components/WorkoutPlan';
import NutritionPlan from './components/NutritionPlan';
import AiChat from './components/AiChat';
import Header from './components/Header';
import { UserDetails } from './types';
import { Page } from './types';

const App: React.FC = () => {
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);

  const handleOnboardingComplete = (details: UserDetails) => {
    setUserDetails(details);
  };
  
  const backgroundClass = useMemo(() => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return 'bg-gradient-to-br from-gray-900 via-black to-emerald-950';
      case Page.WORKOUT:
        return 'bg-gradient-to-br from-gray-900 via-black to-slate-900';
      case Page.NUTRITION:
        return 'bg-gradient-to-br from-gray-900 via-black to-green-950';
      case Page.CHAT:
        return 'bg-gradient-to-br from-gray-900 via-black to-zinc-900';
      default:
        return 'bg-black';
    }
  }, [currentPage]);


  const renderPage = () => {
    if (!userDetails) {
      return <Onboarding onComplete={handleOnboardingComplete} />;
    }

    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard userDetails={userDetails} />;
      case Page.WORKOUT:
        return <WorkoutPlan userDetails={userDetails} />;
      case Page.NUTRITION:
        return <NutritionPlan userDetails={userDetails} />;
      case Page.CHAT:
        return <AiChat />;
      default:
        return <Dashboard userDetails={userDetails} />;
    }
  };

  return (
    <div className={`min-h-screen text-white ${backgroundClass} transition-all duration-500`}>
      <div className="min-h-screen bg-black/30 backdrop-blur-sm">
        {userDetails && <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />}
        <main className="container mx-auto px-4 py-8 pt-24">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
