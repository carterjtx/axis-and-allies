/**
 * storage.ts - Wrapper around AsyncStorage for all data persistence.
 *
 * Every key the app uses is defined here so we have a single place to
 * look up what data is stored and under which key.  The helper functions
 * handle JSON serialization/deserialization so the rest of the codebase
 * just works with plain objects.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  WeekPlan,
  Meal,
  UserSettings,
  GroceryItem,
  FavoriteMeal,
} from '../constants/types';

// ──────────────────────────────────────────────
// Storage key constants – all keys live here
// ──────────────────────────────────────────────
export const STORAGE_KEYS = {
  WEEK_PLAN: (weekStart: string) => `@mealplanner/week_${weekStart}`,
  CUSTOM_MEALS: '@mealplanner/custom_meals',
  USER_SETTINGS: '@mealplanner/user_settings',
  GROCERY_LIST: '@mealplanner/grocery_list',
  FAVORITES: '@mealplanner/favorites',
  RECENT_MEALS: '@mealplanner/recent_meals',
};

// ──────────────────────────────────────────────
// Generic helpers
// ──────────────────────────────────────────────

/** Save any JSON-serializable value under a key. */
export async function saveData<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving data for key ${key}:`, error);
  }
}

/** Load and parse a JSON value. Returns null if the key doesn't exist. */
export async function loadData<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch (error) {
    console.error(`Error loading data for key ${key}:`, error);
    return null;
  }
}

/** Remove a single key from storage. */
export async function removeData(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing data for key ${key}:`, error);
  }
}

// ──────────────────────────────────────────────
// Week plan helpers
// ──────────────────────────────────────────────

/** Save a full week's meal plan, keyed by the Monday date string. */
export async function saveWeekPlan(
  weekStart: string,
  plan: WeekPlan,
): Promise<void> {
  await saveData(STORAGE_KEYS.WEEK_PLAN(weekStart), plan);
}

/** Load a full week's meal plan. */
export async function loadWeekPlan(
  weekStart: string,
): Promise<WeekPlan | null> {
  return loadData<WeekPlan>(STORAGE_KEYS.WEEK_PLAN(weekStart));
}

// ──────────────────────────────────────────────
// Custom meals helpers
// ──────────────────────────────────────────────

export async function saveCustomMeals(meals: Meal[]): Promise<void> {
  await saveData(STORAGE_KEYS.CUSTOM_MEALS, meals);
}

export async function loadCustomMeals(): Promise<Meal[]> {
  return (await loadData<Meal[]>(STORAGE_KEYS.CUSTOM_MEALS)) ?? [];
}

// ──────────────────────────────────────────────
// Settings helpers
// ──────────────────────────────────────────────

export const DEFAULT_SETTINGS: UserSettings = {
  calorieTarget: 2000,
  proteinTarget: 150,
  carbTarget: 200,
  fatTarget: 67,
  dietaryPreferences: [],
  remindersEnabled: false,
  reminderTime: '08:00',
};

export async function saveSettings(settings: UserSettings): Promise<void> {
  await saveData(STORAGE_KEYS.USER_SETTINGS, settings);
}

export async function loadSettings(): Promise<UserSettings> {
  return (
    (await loadData<UserSettings>(STORAGE_KEYS.USER_SETTINGS)) ??
    DEFAULT_SETTINGS
  );
}

// ──────────────────────────────────────────────
// Grocery list helpers
// ──────────────────────────────────────────────

export async function saveGroceryList(items: GroceryItem[]): Promise<void> {
  await saveData(STORAGE_KEYS.GROCERY_LIST, items);
}

export async function loadGroceryList(): Promise<GroceryItem[]> {
  return (await loadData<GroceryItem[]>(STORAGE_KEYS.GROCERY_LIST)) ?? [];
}

// ──────────────────────────────────────────────
// Favorites helpers
// ──────────────────────────────────────────────

export async function saveFavorites(favs: FavoriteMeal[]): Promise<void> {
  await saveData(STORAGE_KEYS.FAVORITES, favs);
}

export async function loadFavorites(): Promise<FavoriteMeal[]> {
  return (await loadData<FavoriteMeal[]>(STORAGE_KEYS.FAVORITES)) ?? [];
}

// ──────────────────────────────────────────────
// Recent meals helpers
// ──────────────────────────────────────────────

export async function saveRecentMeals(mealIds: string[]): Promise<void> {
  await saveData(STORAGE_KEYS.RECENT_MEALS, mealIds);
}

export async function loadRecentMeals(): Promise<string[]> {
  return (await loadData<string[]>(STORAGE_KEYS.RECENT_MEALS)) ?? [];
}
