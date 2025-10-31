export interface UserDetails {
  name: string;
  age: number;
  weight: number; // Stored in kg
  height: number; // Stored in cm
  goalWeight: number; // Stored in kg
  units: 'metric' | 'imperial';
  goal: 'fat loss' | 'muscle gain' | 'endurance' | 'maintenance';
  diet: 'none' | 'vegan' | 'keto' | 'paleo' | 'vegetarian';
  allergies: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  description: string;
}

export interface DailyWorkout {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  weeklyPlan: DailyWorkout[];
}

export interface WeeklyWorkoutSchedule {
  week: number;
  focus: string;
  dailyWorkouts: DailyWorkout[];
}

export interface LongTermWorkoutPlan {
  programName: string;
  programDescription: string;
  duration: string;
  weeklySchedules: WeeklyWorkoutSchedule[];
}

export interface Meal {
  name: string;
  calories: number;
  macros: {
    protein: string;
    carbs: string;
    fat: string;
  };
  recipe: string;
}

export interface DailyMealPlan {
  day: string;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snack?: Meal;
  };
  totalCalories: number;
}

export interface MealPlanResponse {
  mealPlan: DailyMealPlan[];
  groceryList: string[];
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export enum Page {
  DASHBOARD = 'DASHBOARD',
  WORKOUT = 'WORKOUT',
  NUTRITION = 'NUTRITION',
  CHAT = 'CHAT',
}