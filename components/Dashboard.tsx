import React, { useState, useEffect } from 'react';
import { UserDetails } from '../types';
import ProgressChart from './ProgressChart';
import { IconFlame, IconDumbbell, IconBed, IconWater, IconPlus, IconReset } from './IconComponents';
import { getMotivationalSummary } from '../services/geminiService';

interface DashboardProps {
  userDetails: UserDetails;
}

const MetricCard: React.FC<{ icon: React.ReactNode; label: string; value: string; color: string }> = ({ icon, label, value, color }) => (
  <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center shadow-lg">
    <div className={`mb-3 text-${color}-400`}>{icon}</div>
    <p className="text-3xl font-bold">{value}</p>
    <p className="text-sm text-gray-400">{label}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ userDetails }) => {
  const [motivation, setMotivation] = useState('');
  const [loading, setLoading] = useState(true);
  const [waterIntake, setWaterIntake] = useState(0);
  
  const mockData = {
    calories: '1,850',
    workout: '45 min',
    sleep: '7.5 hr',
  };

  // Mock progress data (always in metric: kg)
  const chartData = [
    { name: 'Week 1', weight: 80 },
    { name: 'Week 4', weight: 78 },
    { name: 'Week 6', weight: 77 },
  ];
  const startWeight = chartData[0].weight;
  const currentWeight = chartData[chartData.length - 1].weight;
  const { goalWeight, units } = userDetails;

  const isImperial = units === 'imperial';
  const unitLabel = isImperial ? 'lbs' : 'kg';
  const conversionFactor = 2.20462;

  const displayCurrentWeight = isImperial ? (currentWeight * conversionFactor).toFixed(1) : currentWeight.toFixed(1);
  const displayGoalWeight = isImperial ? (goalWeight * conversionFactor).toFixed(1) : goalWeight.toFixed(1);

  let progressPercent = 0;
  if (goalWeight < startWeight) { // Weight loss goal
    const totalToLose = startWeight - goalWeight;
    const lostSoFar = startWeight - currentWeight;
    if (totalToLose > 0) {
      progressPercent = Math.min(100, Math.max(0, (lostSoFar / totalToLose) * 100));
    }
  } else if (goalWeight > startWeight) { // Weight gain goal
    const totalToGain = goalWeight - startWeight;
    const gainedSoFar = currentWeight - startWeight;
    if (totalToGain > 0) {
      progressPercent = Math.min(100, Math.max(0, (gainedSoFar / totalToGain) * 100));
    }
  }

  const diff = currentWeight - goalWeight;
  let remainingText;

  if (Math.abs(diff) < 0.1) {
      remainingText = `Congratulations, you've reached your goal!`;
  } else {
    const isLossGoal = goalWeight < startWeight;
    const displayDiff = isImperial ? (Math.abs(diff) * conversionFactor).toFixed(1) : Math.abs(diff).toFixed(1);
    
    if (isLossGoal) {
      if (diff > 0) {
          remainingText = `You have ${displayDiff}${unitLabel} to go!`;
      } else {
          remainingText = `You're ${displayDiff}${unitLabel} past your goal!`;
      }
    } else { // Gain goal
        if (diff < 0) {
            remainingText = `You have ${displayDiff}${unitLabel} to go!`;
        } else {
            remainingText = `You're ${displayDiff}${unitLabel} past your goal!`;
        }
    }
  }
  
  useEffect(() => {
    const fetchMotivation = async () => {
      try {
        setLoading(true);
        // Always provide metric data to the AI for consistency
        const progressString = `The user's start weight was ${startWeight}kg, their current weight is ${currentWeight}kg, and their goal weight is ${goalWeight}kg.`;
        const summary = await getMotivationalSummary(progressString);
        setMotivation(summary);
      } catch (error) {
        console.error('Error fetching motivational summary:', error);
        setMotivation("Keep pushing, you're doing great!");
      } finally {
        setLoading(false);
      }
    };
    fetchMotivation();
  }, [startWeight, currentWeight, goalWeight]);

  // Water tracker logic
  const dailyWaterGoal = isImperial ? 64 : 2000; // 64 fl oz or 2000 ml
  const waterUnit = isImperial ? 'fl oz' : 'ml';
  const smallGlass = isImperial ? 8 : 250;
  const largeGlass = isImperial ? 16 : 500;

  const handleAddWater = (amount: number) => {
    setWaterIntake(prev => prev + amount);
  };

  const handleResetWater = () => {
    setWaterIntake(0);
  };
  
  const waterProgress = Math.min(100, (waterIntake / dailyWaterGoal) * 100);

  const getWaterMotivation = (progress: number): string => {
    if (progress >= 100) return "Goal Achieved! Amazing job hydrating!";
    if (progress >= 75) return "You're almost there! Keep it up.";
    if (progress >= 50) return "Halfway to your goal! Great progress.";
    if (progress > 0) return "Every sip counts. Let's keep going!";
    return "Time to start hydrating for the day!";
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (waterProgress / 100) * circumference;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Hello, {userDetails.name}</h1>
        <p className="text-lg text-gray-300">Here's your smart dashboard for today.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <MetricCard icon={<IconFlame />} label="Calories Burned" value={mockData.calories} color="emerald" />
        <MetricCard icon={<IconDumbbell />} label="Workout Time" value={mockData.workout} color="emerald" />
        
        {/* Water Tracker Card */}
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-between text-center shadow-lg col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 self-start mb-2">
            <IconWater className="w-6 h-6 text-emerald-400" />
            <h3 className="font-bold text-lg">Water Intake</h3>
          </div>
          <div className="relative inline-flex items-center justify-center">
            <svg className="w-32 h-32 transform -rotate-90">
                <circle className="text-gray-700/50" strokeWidth="8" stroke="currentColor" fill="transparent" r={radius} cx="64" cy="64" />
                <circle
                    className="text-emerald-400"
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="64"
                    cy="64"
                    style={{ transition: 'stroke-dashoffset 0.35s' }}
                />
            </svg>
            <span className="absolute text-2xl font-bold">{`${Math.round(waterProgress)}%`}</span>
          </div>
          <p className="text-lg font-semibold mt-2">{waterIntake.toLocaleString()} / {dailyWaterGoal.toLocaleString()} {waterUnit}</p>
          <p className="text-xs text-gray-400 h-8 mt-1">{getWaterMotivation(waterProgress)}</p>
          <div className="flex items-center gap-2 mt-3">
            <button onClick={() => handleAddWater(smallGlass)} className="bg-gray-700/50 hover:bg-gray-600/50 p-2 rounded-full transition-colors"><IconPlus className="w-5 h-5" /></button>
            <button onClick={() => handleAddWater(largeGlass)} className="bg-gray-700/50 hover:bg-gray-600/50 p-3 rounded-full transition-colors"><IconPlus className="w-6 h-6" /></button>
            <button onClick={handleResetWater} className="bg-gray-700/50 hover:bg-gray-600/50 p-2 rounded-full transition-colors"><IconReset className="w-5 h-5" /></button>
          </div>
        </div>

        <MetricCard icon={<IconBed />} label="Sleep" value={mockData.sleep} color="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Progress Analytics</h2>
          <ProgressChart userDetails={userDetails} />
        </div>
        <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-emerald-600 to-green-800 p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg">
                <h2 className="text-2xl font-bold mb-3">AI Insight</h2>
                {loading ? (
                    <div className="animate-pulse h-12 w-3/4 bg-white/30 rounded-md"></div>
                ) : (
                    <p className="text-lg">"{motivation}"</p>
                )}
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg">
                <h2 className="text-2xl font-bold mb-4">Weight Goal Progress</h2>
                <div className="space-y-3">
                    <div className="relative pt-1">
                        <div className="overflow-hidden h-2.5 text-xs flex rounded-full bg-gray-700">
                            <div style={{ width: `${progressPercent}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500 transition-all duration-500"></div>
                        </div>
                    </div>
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                        <span>Current: {displayCurrentWeight}{unitLabel}</span>
                        <span>Goal: {displayGoalWeight}{unitLabel}</span>
                    </div>
                    <p className="text-center text-lg mt-2 text-emerald-300 font-semibold">
                        {remainingText}
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;