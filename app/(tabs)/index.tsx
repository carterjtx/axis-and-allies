/**
 * app/(tabs)/index.tsx - Home screen: Weekly Meal Calendar (Feature 1).
 *
 * This is the first screen users see.  It shows:
 *   • A horizontal week strip at the top (swipable between weeks)
 *   • The selected day's full name and date
 *   • Four meal slot cards: Breakfast, Lunch, Dinner, Snacks
 *
 * Tapping an empty slot opens a simple modal to pick a meal (placeholder
 * for now – Feature 2 will add the full database).  Tapping a filled
 * slot lets the user remove it.
 *
 * The current week's selections persist in AsyncStorage.
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { Meal, MealSlot, DayPlan, WeekPlan } from '../../constants/types';
import { saveWeekPlan, loadWeekPlan } from '../../utils/storage';
import {
  getWeekStart,
  formatDateKey,
  getFullDayName,
  getMonthName,
  getDayNumber,
  shiftWeek,
} from '../../utils/dates';
import WeekStrip from '../../components/WeekStrip';
import MealSlotCard from '../../components/MealSlotCard';

// The four meal slots rendered in order
const MEAL_SLOTS: MealSlot[] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

// A small set of sample meals so the app is usable before Feature 2 is built.
// These will be replaced by the full database later.
const SAMPLE_MEALS: Meal[] = [
  {
    id: 'sample-1',
    name: 'Oatmeal with Berries',
    categories: ['Breakfast', 'Vegetarian'],
    calories: 320,
    protein: 10,
    carbs: 55,
    fat: 7,
    ingredients: [
      { name: 'Rolled oats', quantity: '1 cup' },
      { name: 'Mixed berries', quantity: '1/2 cup' },
      { name: 'Honey', quantity: '1 tbsp' },
    ],
    prepTime: 10,
  },
  {
    id: 'sample-2',
    name: 'Grilled Chicken Salad',
    categories: ['Lunch', 'High Protein'],
    calories: 420,
    protein: 38,
    carbs: 18,
    fat: 22,
    ingredients: [
      { name: 'Chicken breast', quantity: '150g' },
      { name: 'Mixed greens', quantity: '2 cups' },
      { name: 'Cherry tomatoes', quantity: '1/2 cup' },
      { name: 'Olive oil dressing', quantity: '2 tbsp' },
    ],
    prepTime: 20,
  },
  {
    id: 'sample-3',
    name: 'Salmon & Rice Bowl',
    categories: ['Dinner', 'High Protein'],
    calories: 550,
    protein: 35,
    carbs: 50,
    fat: 20,
    ingredients: [
      { name: 'Salmon fillet', quantity: '150g' },
      { name: 'Brown rice', quantity: '1 cup' },
      { name: 'Steamed broccoli', quantity: '1 cup' },
      { name: 'Soy sauce', quantity: '1 tbsp' },
    ],
    prepTime: 25,
  },
  {
    id: 'sample-4',
    name: 'Greek Yogurt & Nuts',
    categories: ['Snacks', 'Vegetarian'],
    calories: 200,
    protein: 15,
    carbs: 12,
    fat: 10,
    ingredients: [
      { name: 'Greek yogurt', quantity: '1 cup' },
      { name: 'Almonds', quantity: '1/4 cup' },
    ],
    prepTime: 2,
  },
  {
    id: 'sample-5',
    name: 'Avocado Toast',
    categories: ['Breakfast', 'Vegetarian', 'Quick Meals'],
    calories: 280,
    protein: 8,
    carbs: 30,
    fat: 16,
    ingredients: [
      { name: 'Whole wheat bread', quantity: '2 slices' },
      { name: 'Avocado', quantity: '1/2' },
      { name: 'Salt & pepper', quantity: 'to taste' },
    ],
    prepTime: 5,
  },
  {
    id: 'sample-6',
    name: 'Pasta Bolognese',
    categories: ['Dinner'],
    calories: 620,
    protein: 28,
    carbs: 72,
    fat: 22,
    ingredients: [
      { name: 'Spaghetti', quantity: '200g' },
      { name: 'Ground beef', quantity: '150g' },
      { name: 'Tomato sauce', quantity: '1/2 cup' },
      { name: 'Onion', quantity: '1/2' },
    ],
    prepTime: 30,
  },
];

export default function HomeScreen() {
  // ── State ──
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weekPlan, setWeekPlan] = useState<WeekPlan>({});
  const [loading, setLoading] = useState(true);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [pickerSlot, setPickerSlot] = useState<MealSlot>('Breakfast');

  // Derive the storage key for the current week
  const weekKey = formatDateKey(weekStart);
  const dayKey = formatDateKey(selectedDate);

  // ── Load week data from AsyncStorage whenever the week changes ──
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      const saved = await loadWeekPlan(weekKey);
      if (!cancelled) {
        setWeekPlan(saved ?? {});
        setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [weekKey]);

  // ── Persist whenever weekPlan changes (skip the initial empty load) ──
  useEffect(() => {
    if (!loading) {
      saveWeekPlan(weekKey, weekPlan);
    }
  }, [weekPlan, loading, weekKey]);

  // ── Handlers ──

  const handlePrevWeek = useCallback(() => {
    const prev = shiftWeek(weekStart, -1);
    setWeekStart(prev);
    setSelectedDate(prev); // jump to Monday of new week
  }, [weekStart]);

  const handleNextWeek = useCallback(() => {
    const next = shiftWeek(weekStart, 1);
    setWeekStart(next);
    setSelectedDate(next);
  }, [weekStart]);

  const handleSelectDate = useCallback((date: Date) => {
    setSelectedDate(date);
  }, []);

  // Open the simple meal picker for a given slot
  const openPicker = useCallback((slot: MealSlot) => {
    setPickerSlot(slot);
    setPickerVisible(true);
  }, []);

  // Assign a meal to the selected day + slot
  const assignMeal = useCallback(
    (meal: Meal) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setWeekPlan((prev) => ({
        ...prev,
        [dayKey]: {
          ...prev[dayKey],
          [pickerSlot]: meal,
        },
      }));
      setPickerVisible(false);
    },
    [dayKey, pickerSlot],
  );

  // Remove a meal from a slot (via long press)
  const removeMeal = useCallback(
    (slot: MealSlot) => {
      const dayPlan = weekPlan[dayKey];
      if (!dayPlan?.[slot]) return;

      Alert.alert(
        'Remove Meal',
        `Remove "${(dayPlan[slot] as Meal).name}" from ${slot}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: () => {
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Warning,
              );
              setWeekPlan((prev) => {
                const updated = { ...prev };
                if (updated[dayKey]) {
                  updated[dayKey] = { ...updated[dayKey], [slot]: null };
                }
                return updated;
              });
            },
          },
        ],
      );
    },
    [weekPlan, dayKey],
  );

  // ── Derived values ──

  const todayPlan: DayPlan = weekPlan[dayKey] ?? {};

  // Calculate total calories for the selected day
  const totalCalories = MEAL_SLOTS.reduce((sum, slot) => {
    const meal = todayPlan[slot] as Meal | null;
    return sum + (meal?.calories ?? 0);
  }, 0);

  // Count how many slots are filled
  const filledSlots = MEAL_SLOTS.filter(
    (slot) => todayPlan[slot] != null,
  ).length;

  // ── Render ──

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading your meal plan…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Week strip / date picker */}
      <WeekStrip
        weekStart={weekStart}
        selectedDate={selectedDate}
        onSelectDate={handleSelectDate}
        onPrevWeek={handlePrevWeek}
        onNextWeek={handleNextWeek}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Day header */}
        <View style={styles.dayHeader}>
          <Text style={styles.dayTitle}>
            {getFullDayName(selectedDate)},{' '}
            {getMonthName(selectedDate)} {getDayNumber(selectedDate)}
          </Text>
          {totalCalories > 0 && (
            <View style={styles.calorieBadge}>
              <Text style={styles.calorieText}>
                {totalCalories} cal total
              </Text>
            </View>
          )}
        </View>

        {/* Quick status line */}
        <Text style={styles.statusLine}>
          {filledSlots === 0
            ? 'No meals planned yet – tap a slot to get started!'
            : `${filledSlots} of 4 meals planned`}
        </Text>

        {/* Meal slot cards */}
        {MEAL_SLOTS.map((slot) => (
          <MealSlotCard
            key={slot}
            slot={slot}
            meal={todayPlan[slot] as Meal | null}
            onPress={() => {
              if (todayPlan[slot]) {
                // If a meal is already assigned, tapping opens picker to replace
                openPicker(slot);
              } else {
                openPicker(slot);
              }
            }}
            onLongPress={() => removeMeal(slot)}
          />
        ))}

        {/* Spacer for bottom tab bar */}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* ── Simple meal picker modal ── */}
      <Modal
        visible={pickerVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setPickerVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              Choose {pickerSlot}
            </Text>
            <TouchableOpacity
              onPress={() => setPickerVisible(false)}
              style={styles.modalClose}
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalList}>
            {SAMPLE_MEALS.map((meal) => (
              <TouchableOpacity
                key={meal.id}
                style={styles.modalMealCard}
                onPress={() => assignMeal(meal)}
                activeOpacity={0.7}
              >
                <View style={styles.modalMealInfo}>
                  <Text style={styles.modalMealName}>{meal.name}</Text>
                  <Text style={styles.modalMealMeta}>
                    {meal.calories} cal · {meal.prepTime} min
                  </Text>
                  <View style={styles.tagRow}>
                    {meal.categories.map((cat) => (
                      <View key={cat} style={styles.tag}>
                        <Text style={styles.tagText}>{cat}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <Text style={styles.modalAddIcon}>+</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

// ── Styles ──

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: Typography.body,
    color: Colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  // Day header
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  dayTitle: {
    fontSize: Typography.subtitle,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  calorieBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  calorieText: {
    fontSize: Typography.small,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  statusLine: {
    fontSize: Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  // Modal
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: Typography.title,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalClose: {
    padding: Spacing.sm,
  },
  modalCloseText: {
    fontSize: 20,
    color: Colors.textSecondary,
  },
  modalList: {
    padding: Spacing.md,
  },
  modalMealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modalMealInfo: {
    flex: 1,
  },
  modalMealName: {
    fontSize: Typography.body,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  modalMealMeta: {
    fontSize: Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  tag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  tagText: {
    fontSize: Typography.small,
    color: Colors.primaryDark,
    fontWeight: '500',
  },
  modalAddIcon: {
    fontSize: 24,
    color: Colors.primary,
    fontWeight: '300',
    marginLeft: Spacing.sm,
  },
});
