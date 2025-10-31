
import { GoogleGenAI, Type, GenerateContentResponse, Chat } from "@google/genai";
// Fix: Import additional types to be used as explicit return types for generator functions.
import { UserDetails, ChatMessage, WorkoutPlan, MealPlanResponse, LongTermWorkoutPlan } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
let chat: Chat | null = null;

const workoutSchema = {
  type: Type.OBJECT,
  properties: {
    weeklyPlan: {
      type: Type.ARRAY,
      description: "A 7-day workout plan.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING, description: "e.g., Monday, Tuesday" },
          focus: { type: Type.STRING, description: "e.g., Upper Body, Legs, Cardio" },
          exercises: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sets: { type: Type.INTEGER },
                reps: { type: Type.STRING, description: "e.g., 8-12, or 30 seconds" },
                rest: { type: Type.STRING, description: "e.g., 60s, 90s" },
                description: { type: Type.STRING, description: "Brief form guide for the exercise." }
              },
              required: ["name", "sets", "reps", "rest", "description"]
            }
          }
        },
        required: ["day", "focus", "exercises"]
      }
    }
  },
  required: ["weeklyPlan"]
};

const longTermWorkoutPlanSchema = {
    type: Type.OBJECT,
    properties: {
        programName: { type: Type.STRING },
        programDescription: { type: Type.STRING },
        duration: { type: Type.STRING, description: "e.g., 12 Weeks" },
        weeklySchedules: {
            type: Type.ARRAY,
            description: "An array of 12 weekly workout schedules.",
            items: {
                type: Type.OBJECT,
                properties: {
                    week: { type: Type.INTEGER, description: "Week number from 1 to 12" },
                    focus: { type: Type.STRING, description: "The main focus for this week, e.g., Acclimation, Strength Building." },
                    dailyWorkouts: {
                        type: Type.ARRAY,
                        items: { '$ref': '#/properties/weeklyPlan/items' } // Reusing the daily workout schema
                    }
                },
                required: ["week", "focus", "dailyWorkouts"]
            }
        }
    },
    required: ["programName", "programDescription", "duration", "weeklySchedules"]
};


const mealPlanSchema = {
    type: Type.OBJECT,
    properties: {
        mealPlan: {
            type: Type.ARRAY,
            description: "A 7-day meal plan.",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.STRING },
                    meals: {
                        type: Type.OBJECT,
                        properties: {
                            breakfast: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    calories: { type: Type.INTEGER },
                                    macros: {
                                        type: Type.OBJECT,
                                        properties: {
                                            protein: { type: Type.STRING },
                                            carbs: { type: Type.STRING },
                                            fat: { type: Type.STRING }
                                        },
                                        required: ["protein", "carbs", "fat"]
                                    },
                                    recipe: { type: Type.STRING, description: "Simple recipe instructions."}
                                },
                                required: ["name", "calories", "macros", "recipe"]
                            },
                            lunch: { '$ref': '#/properties/mealPlan/items/properties/meals/properties/breakfast' },
                            dinner: { '$ref': '#/properties/mealPlan/items/properties/meals/properties/breakfast' },
                            snack: { '$ref': '#/properties/mealPlan/items/properties/meals/properties/breakfast' }
                        },
                        required: ["breakfast", "lunch", "dinner"]
                    },
                    totalCalories: { type: Type.INTEGER }
                },
                required: ["day", "meals", "totalCalories"]
            }
        },
        groceryList: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A comprehensive grocery list for the entire week's meal plan."
        }
    },
    required: ["mealPlan", "groceryList"]
};

// Fix: Add explicit return type to prevent `any` from `JSON.parse` causing downstream type errors.
export const generateWorkoutPlan = async (details: UserDetails): Promise<WorkoutPlan> => {
  const prompt = `
    Create a 7-day personalized workout plan for a user with the following details:
    - Age: ${details.age}
    - Weight: ${details.weight} kg
    - Height: ${details.height} cm
    - Goal: ${details.goal}
    - The plan should be balanced, including rest days.
    - Provide detailed exercise instructions.
  `;
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: workoutSchema,
    },
  });
  // Fix: Add explicit type assertion to prevent `any` from `JSON.parse` causing downstream type errors.
  return JSON.parse(response.text) as WorkoutPlan;
};

export const generateLongTermWorkoutProgram = async (details: UserDetails, programType: string): Promise<LongTermWorkoutPlan> => {
    const prompt = `
    Create a comprehensive 12-week (3-month) personalized workout program for a user with the following details:
    - Age: ${details.age}
    - Weight: ${details.weight} kg
    - Height: ${details.height} cm
    - Primary Goal for this program: ${programType}

    The program MUST be structured into 12 distinct weeks.
    It MUST incorporate the principle of progressive overload, gradually increasing difficulty, volume, or intensity over the 12 weeks.
    For each week, provide a specific focus (e.g., "Week 1: Foundation & Acclimation", "Week 5: Hypertrophy Focus", "Week 9: Peak Strength").
    Each week should contain a schedule of daily workouts, including rest days.
    For each exercise, provide a brief description of the form.
    The program name should reflect the goal, e.g., "12-Week Muscle Hypertrophy Program".
  `;
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: longTermWorkoutPlanSchema,
    },
  });
  return JSON.parse(response.text) as LongTermWorkoutPlan;
}

// Fix: Add explicit return type to solve the type inference issue in `NutritionPlan.tsx`.
export const generateMealPlan = async (details: UserDetails, image?: { inlineData: { data: string; mimeType: string; } }, ingredients?: string): Promise<MealPlanResponse> => {
  const basePrompt = `
    Create a 7-day personalized meal plan and a corresponding grocery list for a user with the following details:
    - Age: ${details.age}
    - Weight: ${details.weight} kg
    - Height: ${details.height} cm
    - Goal: ${details.goal}
    - Dietary Preference: ${details.diet}
    - Allergies: ${details.allergies || 'none'}
    - The plan should be balanced and delicious.
    - Provide simple recipes for each meal.
    `;
    
    let ingredientsPrompt = '';
    if (image && ingredients) {
        ingredientsPrompt = `The user has provided a photo of their fridge/pantry and also listed the following ingredients they have: "${ingredients}". Prioritize using these items when creating the plan.`;
    } else if (image) {
        ingredientsPrompt = `The user has provided an image of their fridge/pantry. Prioritize using these ingredients when creating the plan. The image contains various food items.`;
    } else if (ingredients) {
        ingredientsPrompt = `The user has listed the following ingredients they have on hand: "${ingredients}". Prioritize using these ingredients when creating the plan.`;
    }

    const fullPrompt = `${basePrompt}\n${ingredientsPrompt}`;
    
    const contents = image ? { parts: [ { text: fullPrompt }, image ] } : fullPrompt;
    const model = image ? 'gemini-2.5-flash-image' : 'gemini-2.5-flash';

    const response: GenerateContentResponse = await ai.models.generateContent({
        model,
        contents,
        config: {
            responseMimeType: "application/json",
            responseSchema: mealPlanSchema,
        },
    });

    // Fix: Add explicit type assertion to solve the type inference issue in `NutritionPlan.tsx`.
    return JSON.parse(response.text) as MealPlanResponse;
};

export const getAiChatResponse = async (history: ChatMessage[], newMessage: string) => {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "You are FitSmart, a motivating and knowledgeable AI fitness and nutrition coach. Your personality is a mix of encouraging coach, expert nutritionist, and supportive cheerleader. Keep responses concise, positive, and actionable. Use emojis to add personality.",
            },
        });
    }

    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
};

export const getMotivationalSummary = async (data: string) => {
    const prompt = `Based on this user data (${data}), generate a short, powerful, and motivational summary of their progress. For example: "You’ve improved endurance +12% this month!"`;
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
}