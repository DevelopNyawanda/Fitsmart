
import React, { useState } from 'react';
import { UserDetails, WorkoutPlan as WorkoutPlanType, DailyWorkout, LongTermWorkoutPlan } from '../types';
import { generateWorkoutPlan, generateLongTermWorkoutProgram } from '../services/geminiService';
import { IconDumbbell, IconCalendar } from './IconComponents';

const ProgramCard: React.FC<{ title: string; description: string; onGenerate: () => void; loading: boolean }> = ({ title, description, onGenerate, loading }) => (
  <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col text-center items-center">
    <IconCalendar className="w-12 h-12 text-emerald-400 mb-4" />
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400 text-sm mb-4 flex-grow">{description}</p>
    <button
      onClick={onGenerate}
      disabled={loading}
      className="w-full bg-emerald-700/70 text-white font-bold py-2 px-4 rounded-lg hover:bg-emerald-600/70 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
    >
      {loading ? 'Generating...' : 'Generate Program'}
    </button>
  </div>
);

const WorkoutPlan: React.FC<{ userDetails: UserDetails }> = ({ userDetails }) => {
  const [plan, setPlan] = useState<WorkoutPlanType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [longTermPlan, setLongTermPlan] = useState<LongTermWorkoutPlan | null>(null);
  const [longTermLoading, setLongTermLoading] = useState<string | null>(null);
  const [longTermError, setLongTermError] = useState<string | null>(null);
  const [activeWeek, setActiveWeek] = useState<number | null>(null);

  const handleGeneratePlan = async () => {
    setLoading(true);
    setError(null);
    setPlan(null);
    setLongTermPlan(null); // Clear long term plan
    try {
      const generatedPlan = await generateWorkoutPlan(userDetails);
      setPlan(generatedPlan);
    } catch (err) {
      setError('Failed to generate workout plan. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateLongTermPlan = async (programType: string) => {
    setLongTermLoading(programType);
    setLongTermError(null);
    setLongTermPlan(null);
    setPlan(null); // Clear weekly plan
    try {
      const generatedPlan = await generateLongTermWorkoutProgram(userDetails, programType);
      setLongTermPlan(generatedPlan);
      setActiveWeek(1);
    } catch (err) {
      setLongTermError(`Failed to generate ${programType} program. Please try again.`);
      console.error(err);
    } finally {
      setLongTermLoading(null);
    }
  };

  const toggleWeek = (weekNumber: number) => {
    setActiveWeek(activeWeek === weekNumber ? null : weekNumber);
  };

  return (
    <div className="space-y-8">
      <div>
          <h1 className="text-4xl font-bold">AI Fitness Coach</h1>
          <p className="text-lg text-gray-300">Your personalized workout regimen generator.</p>
      </div>
      
      {/* --- WEEKLY PLAN --- */}
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-4">
        <h2 className="text-2xl font-bold">Generate a Quick Weekly Plan</h2>
        <p className="text-gray-400">Instantly create a fresh, one-week workout schedule based on your current goals.</p>
        <button
          onClick={handleGeneratePlan}
          disabled={loading}
          className="bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-500 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? 'Generating...' : 'Generate 1-Week Plan'}
        </button>
      </div>

      {/* --- 3-MONTH PROGRAMS --- */}
      <div className="space-y-6">
        <div className="text-center">
            <h2 className="text-3xl font-bold">3-Month Transformation Programs</h2>
            <p className="text-md text-gray-400">Commit to a goal with a structured, 12-week plan featuring progressive overload.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProgramCard 
                title="3-Month Fat Shredder"
                description="A 12-week high-intensity program focused on maximizing calorie burn and fat loss."
                loading={longTermLoading === 'fat loss'}
                onGenerate={() => handleGenerateLongTermPlan('fat loss')}
            />
            <ProgramCard 
                title="3-Month Muscle Builder"
                description="A 12-week progressive overload program designed to build muscle mass and strength."
                loading={longTermLoading === 'muscle gain'}
                onGenerate={() => handleGenerateLongTermPlan('muscle gain')}
            />
            <ProgramCard 
                title="3-Month Endurance Challenge"
                description="A 12-week program structured to significantly boost your cardiovascular and muscular endurance."
                loading={longTermLoading === 'endurance'}
                onGenerate={() => handleGenerateLongTermPlan('endurance')}
            />
            <ProgramCard
                title="3-Month HIIT Ignition"
                description="A 12-week high-intensity interval training program for maximum fat burning and cardiovascular fitness."
                loading={longTermLoading === 'hiit'}
                onGenerate={() => handleGenerateLongTermPlan('hiit')}
            />
            <ProgramCard
                title="3-Month Pilates Flow"
                description="A 12-week program to build core strength, improve flexibility, and enhance body awareness through Pilates."
                loading={longTermLoading === 'pilates'}
                onGenerate={() => handleGenerateLongTermPlan('pilates')}
            />
            <ProgramCard
                title="3-Month Yoga Journey"
                description="A 12-week journey to increase flexibility, reduce stress, and build functional strength with various yoga styles."
                loading={longTermLoading === 'yoga'}
                onGenerate={() => handleGenerateLongTermPlan('yoga')}
            />
            <ProgramCard
                title="3-Month Runner's Peak"
                description="A 12-week program for runners of all levels to improve speed, endurance, and prevent injuries."
                loading={longTermLoading === 'runner'}
                onGenerate={() => handleGenerateLongTermPlan('runner')}
            />
        </div>
        {longTermError && <p className="text-red-400 text-center">{longTermError}</p>}
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 h-64"></div>
            ))}
        </div>
      )}
      {error && <p className="text-red-400 text-center">{error}</p>}
      
      {!plan && !loading && !longTermPlan && !longTermLoading && (
        <div className="text-center py-20 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
          <IconDumbbell className="mx-auto text-gray-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-300">Ready to train?</h3>
          <p className="text-gray-400">Generate a quick weekly plan or a full 3-month program.</p>
        </div>
      )}

      {plan && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {plan.weeklyPlan.map((day: DailyWorkout, index: number) => (
            <div key={index} className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col">
              <h3 className="text-2xl font-bold text-emerald-400">{day.day}</h3>
              <p className="text-md text-gray-300 mb-4">{day.focus}</p>
              <div className="space-y-3 overflow-y-auto pr-2 flex-grow">
                {day.exercises.map((ex, exIndex) => (
                  <div key={exIndex} className="bg-black/20 p-3 rounded-lg">
                    <p className="font-semibold text-white">{ex.name}</p>
                    <p className="text-sm text-gray-400">{ex.sets} sets x {ex.reps} reps, {ex.rest} rest</p>
                    <p className="text-xs text-gray-500 mt-1">{ex.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {longTermPlan && (
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <h2 className="text-3xl font-bold text-center mb-2">{longTermPlan.programName}</h2>
            <p className="text-center text-gray-300 mb-6">{longTermPlan.programDescription}</p>
            <div className="space-y-2">
                {longTermPlan.weeklySchedules.map((week) => (
                    <div key={week.week} className="bg-black/20 rounded-lg border border-white/10 overflow-hidden">
                        <button onClick={() => toggleWeek(week.week)} className="w-full text-left p-4 flex justify-between items-center hover:bg-black/30 transition-colors">
                            <span className="font-bold text-lg text-emerald-400">Week {week.week}: <span className="text-white font-medium">{week.focus}</span></span>
                            <span className={`transform transition-transform duration-300 ${activeWeek === week.week ? 'rotate-180' : ''}`}>▼</span>
                        </button>
                        {activeWeek === week.week && (
                            <div className="p-4 border-t border-white/10">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {week.dailyWorkouts.map((day, index) => (
                                    <div key={index} className="bg-black/30 p-4 rounded-lg">
                                        <h4 className="text-xl font-bold text-emerald-500">{day.day}</h4>
                                        <p className="text-sm text-gray-400 mb-3">{day.focus}</p>
                                        <div className="space-y-2">
                                            {day.exercises.map((ex, exIndex) => (
                                                <div key={exIndex} className="bg-gray-800/50 p-2 rounded-md text-xs">
                                                    <p className="font-semibold text-white">{ex.name}</p>
                                                    <p className="text-gray-400">{ex.sets}x{ex.reps}, {ex.rest} rest</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlan;
