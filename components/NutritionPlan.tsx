
import React, { useState, useRef } from 'react';
// Fix: Import the `Meal` type to be used for explicit type annotation.
import { UserDetails, MealPlanResponse, Meal } from '../types';
import { generateMealPlan } from '../services/geminiService';
import { IconNutrition, IconCamera } from './IconComponents';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};

const NutritionPlan: React.FC<{ userDetails: UserDetails }> = ({ userDetails }) => {
  const [plan, setPlan] = useState<MealPlanResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [manualIngredients, setManualIngredients] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleGeneratePlan = async () => {
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      let imagePayload;
      if (imageFile) {
        const base64Data = await fileToBase64(imageFile);
        imagePayload = {
          inlineData: {
            data: base64Data,
            mimeType: imageFile.type,
          },
        };
      }
      const generatedPlan = await generateMealPlan(userDetails, imagePayload, manualIngredients);
      setPlan(generatedPlan);
    } catch (err) {
      setError('Failed to generate meal plan. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">AI Nutrition Planner</h1>
          <p className="text-lg text-gray-300">Intelligent meal planning tailored to you.</p>
        </div>
        <button
          onClick={handleGeneratePlan}
          disabled={loading}
          className="bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-500 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? 'Generating...' : 'Generate New Meal Plan'}
        </button>
      </div>
      
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
        <h3 className="text-xl font-semibold mb-3">Use What You Have</h3>
        <p className="text-sm text-gray-400 mb-4">Get meal suggestions based on what's already in your kitchen. Upload a photo or list your ingredients.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
                <label className="block mb-2 text-gray-300 font-medium">Fridge Scan (Optional)</label>
                <div className="flex items-center gap-4">
                    <input type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} className="hidden" />
                    <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 bg-gray-700/50 hover:bg-gray-600/50 px-4 py-2 rounded-lg transition-colors">
                        <IconCamera />
                        <span>Upload Photo</span>
                    </button>
                    {imagePreview && <img src={imagePreview} alt="Fridge preview" className="w-20 h-20 object-cover rounded-lg" />}
                </div>
            </div>
             <div>
                <label htmlFor="manualIngredients" className="block mb-2 text-gray-300 font-medium">Or, List Your Ingredients (Optional)</label>
                <input
                    id="manualIngredients"
                    type="text"
                    value={manualIngredients}
                    onChange={(e) => setManualIngredients(e.target.value)}
                    placeholder="e.g., chicken breast, broccoli, rice"
                    className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-3 focus:border-emerald-500 focus:ring focus:ring-emerald-500 focus:ring-opacity-50"
                />
            </div>
        </div>
      </div>

      {loading && <div className="text-center p-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto"></div></div>}
      {error && <p className="text-red-400 text-center">{error}</p>}

      {!plan && !loading && (
        <div className="text-center py-20 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
          <IconNutrition className="mx-auto text-gray-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-300">Ready for delicious meals?</h3>
          <p className="text-gray-400">Click "Generate New Meal Plan" to see your weekly menu.</p>
        </div>
      )}
      
      {plan && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {plan.mealPlan.map((day, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <h3 className="text-xl font-bold text-emerald-400 mb-2">{day.day} - {day.totalCalories} kcal</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  {/* Fix: Add explicit type annotation to fix type inference issue where `meal` was `unknown`. */}
                  {Object.entries(day.meals).map(([mealType, meal]: [string, Meal | undefined]) => meal && (
                    <div key={mealType} className="bg-black/20 p-3 rounded-lg">
                      <p className="font-semibold capitalize">{mealType}</p>
                      <p className="text-gray-300">{meal.name}</p>
                      <p className="text-xs text-gray-500">P:{meal.macros.protein} C:{meal.macros.carbs} F:{meal.macros.fat}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold mb-4">Grocery List</h3>
            <ul className="space-y-2 list-disc list-inside text-gray-300">
              {plan.groceryList.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default NutritionPlan;
