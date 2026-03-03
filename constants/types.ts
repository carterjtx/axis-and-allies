/**
 * types.ts - TypeScript type definitions used across the entire app.
 *
 * Having a single source of truth for types makes it easy to keep every
 * screen and utility function in sync.  If you ever change how a Meal is
 * shaped, you only need to update it here.
 */

// The categories that meals can belong to
export type MealCategory =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Snacks'
  | 'High Protein'
  | 'Low Carb'
  | 'Vegetarian'
  | 'Quick Meals';

// The four meal slots shown per day on the calendar
export type MealSlot = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';

// A single ingredient entry within a meal
export interface Ingredient {
  name: string;
  quantity: string; // e.g. "200g", "1 cup", "2 tbsp"
}

// Full definition of a meal (both built-in and custom)
export interface Meal {
  id: string;
  name: string;
  categories: MealCategory[];
  calories: number;
  protein: number; // grams
  carbs: number;   // grams
  fat: number;     // grams
  ingredients: Ingredient[];
  prepTime: number; // minutes
  isCustom?: boolean; // true for user-created meals
}

// A day's worth of meals on the calendar (keyed by slot)
export interface DayPlan {
  [slot: string]: Meal | null;
}

// A full week of meals, keyed by date string "YYYY-MM-DD"
export interface WeekPlan {
  [dateKey: string]: DayPlan;
}

// User's nutrition goals and dietary preferences
export interface UserSettings {
  calorieTarget: number;
  proteinTarget: number; // grams
  carbTarget: number;    // grams
  fatTarget: number;     // grams
  dietaryPreferences: string[];
  remindersEnabled: boolean;
  reminderTime: string; // "HH:MM" format
}

// Grocery list item with checked state and store section
export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  section: string;
  checked: boolean;
}

// Favorite meal reference
export interface FavoriteMeal {
  mealId: string;
  addedAt: number; // timestamp
}
