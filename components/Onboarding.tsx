import React, { useState } from 'react';
import { UserDetails } from '../types';

interface OnboardingProps {
  onComplete: (details: UserDetails) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<UserDetails>({
    name: '',
    age: 25,
    weight: 70,
    height: 175,
    goalWeight: 65,
    units: 'metric',
    goal: 'fat loss',
    diet: 'none',
    allergies: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Handle numeric inputs, but keep them as strings for the form
    setDetails({ ...details, [name]: value });
  };

  const handleUnitChange = (units: 'metric' | 'imperial') => {
    setDetails({ ...details, units });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = () => {
    if (!details.name) return;

    let finalDetails: UserDetails = { 
        ...details,
        age: parseInt(String(details.age)) || 0,
        weight: parseFloat(String(details.weight)) || 0,
        height: parseFloat(String(details.height)) || 0,
        goalWeight: parseFloat(String(details.goalWeight)) || 0,
    };
    
    if (details.units === 'imperial') {
        finalDetails = {
            ...finalDetails,
            weight: finalDetails.weight / 2.20462, // lbs to kg
            height: finalDetails.height * 2.54,    // in to cm
            goalWeight: finalDetails.goalWeight / 2.20462, // lbs to kg
        };
    }

    onComplete(finalDetails);
  };
  
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-emerald-400">Welcome to FitSmart</h2>
              <p className="text-gray-300 mb-6">Let's get to know you to create your personalized plan.</p>
              <label className="block mb-4">
                <span className="text-gray-400">What's your name?</span>
                <input type="text" name="name" value={details.name} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50" />
              </label>
            </div>
        );
      case 2:
        return (
            <div>
              <h2 className="text-3xl font-bold mb-6">Your Stats</h2>
              <div className="mb-6">
                <span className="text-gray-400 block mb-2">Units System</span>
                <div className="flex rounded-lg border border-gray-600 overflow-hidden">
                    <button onClick={() => handleUnitChange('metric')} className={`w-1/2 py-2 text-sm font-medium transition-colors ${details.units === 'metric' ? 'bg-emerald-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}>Metric (kg, cm)</button>
                    <button onClick={() => handleUnitChange('imperial')} className={`w-1/2 py-2 text-sm font-medium transition-colors ${details.units === 'imperial' ? 'bg-emerald-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}>Imperial (lbs, in)</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="block">
                      <span className="text-gray-400">Age</span>
                      <input type="number" name="age" value={details.age} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50" />
                  </label>
                  <label className="block">
                      <span className="text-gray-400">Current Weight ({details.units === 'metric' ? 'kg' : 'lbs'})</span>
                      <input type="number" name="weight" value={details.weight} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50" />
                  </label>
                  <label className="block">
                      <span className="text-gray-400">Height ({details.units === 'metric' ? 'cm' : 'in'})</span>
                      <input type="number" name="height" value={details.height} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50" />
                  </label>
              </div>
            </div>
        );
      case 3:
        return (
            <div>
                <h2 className="text-3xl font-bold mb-6">Your Goals</h2>
                <div className="space-y-4">
                    <label className="block">
                        <span className="text-gray-400">Primary Goal</span>
                        <select name="goal" value={details.goal} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50">
                        <option value="fat loss">Fat Loss</option>
                        <option value="muscle gain">Muscle Gain</option>
                        <option value="endurance">Endurance</option>
                        <option value="maintenance">Maintenance</option>
                        </select>
                    </label>
                    <label className="block">
                        <span className="text-gray-400">Goal Weight ({details.units === 'metric' ? 'kg' : 'lbs'})</span>
                        <input type="number" name="goalWeight" value={details.goalWeight} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50" />
                    </label>
                    <label className="block">
                        <span className="text-gray-400">Dietary Preference</span>
                        <select name="diet" value={details.diet} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50">
                        <option value="none">None</option>
                        <option value="vegan">Vegan</option>
                        <option value="keto">Keto</option>
                        <option value="paleo">Paleo</option>
                        <option value="vegetarian">Vegetarian</option>
                        </select>
                    </label>
                    <label className="block">
                        <span className="text-gray-400">Allergies (comma-separated)</span>
                        <input type="text" name="allergies" value={details.allergies} onChange={handleChange} placeholder="e.g., peanuts, shellfish" className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50" />
                    </label>
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl w-full p-8 bg-black/50 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl">
        <div className="mb-6">
            {renderStep()}
        </div>
        <div className="flex justify-between items-center">
          {step > 1 && <button onClick={prevStep} className="px-6 py-2 bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">Back</button>}
          {step < 3 && <button onClick={nextStep} disabled={step === 1 && !details.name} className="px-6 py-2 bg-emerald-600 rounded-lg hover:bg-emerald-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors ml-auto">Next</button>}
          {step === 3 && <button onClick={handleSubmit} className="px-6 py-2 bg-emerald-600 rounded-lg hover:bg-emerald-500 transition-colors ml-auto">Finish</button>}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;