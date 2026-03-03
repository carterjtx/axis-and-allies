/**
 * MealSlotCard.tsx - A single meal slot card on the daily calendar view.
 *
 * When the slot is empty it shows a "+" icon and "Add Meal" text.
 * When a meal is assigned it shows the meal name and calorie count.
 * Tapping the card invokes onPress so the parent can open a meal picker.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import { Meal, MealSlot } from '../constants/types';

// Map each slot to a subtle accent color for visual differentiation
const SLOT_COLORS: Record<MealSlot, string> = {
  Breakfast: '#FFF3E0', // warm orange tint
  Lunch: '#E8F5E9',     // green tint
  Dinner: '#E3F2FD',    // blue tint
  Snacks: '#FFF8E1',    // yellow tint
};

const SLOT_ICONS: Record<MealSlot, string> = {
  Breakfast: '🌅',
  Lunch: '☀️',
  Dinner: '🌙',
  Snacks: '🍎',
};

interface MealSlotCardProps {
  slot: MealSlot;
  meal: Meal | null;
  onPress: () => void;
  onLongPress?: () => void;
}

export default function MealSlotCard({
  slot,
  meal,
  onPress,
  onLongPress,
}: MealSlotCardProps) {
  const handlePress = () => {
    // Give light haptic feedback when the user taps a slot
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      style={[styles.card, { backgroundColor: SLOT_COLORS[slot] }]}
    >
      {/* Slot header */}
      <View style={styles.header}>
        <Text style={styles.icon}>{SLOT_ICONS[slot]}</Text>
        <Text style={styles.slotName}>{slot}</Text>
      </View>

      {meal ? (
        // Filled state – show meal info
        <View style={styles.filledContent}>
          <Text style={styles.mealName} numberOfLines={1}>
            {meal.name}
          </Text>
          <Text style={styles.calories}>{meal.calories} cal</Text>
        </View>
      ) : (
        // Empty state – show add prompt
        <View style={styles.emptyContent}>
          <Text style={styles.plusIcon}>+</Text>
          <Text style={styles.addText}>Add Meal</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 80,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  icon: {
    fontSize: 16,
    marginRight: Spacing.xs,
  },
  slotName: {
    fontSize: Typography.caption,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Filled state
  filledContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealName: {
    fontSize: Typography.body,
    fontWeight: '600',
    color: Colors.textPrimary,
    flex: 1,
    marginRight: Spacing.sm,
  },
  calories: {
    fontSize: Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  // Empty state
  emptyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusIcon: {
    fontSize: 20,
    color: Colors.textLight,
    marginRight: Spacing.xs,
    fontWeight: '300',
  },
  addText: {
    fontSize: Typography.caption,
    color: Colors.textLight,
    fontWeight: '500',
  },
});
