/**
 * WeekStrip.tsx - Horizontal week selector at the top of the calendar.
 *
 * Shows 7 day "pills" for Mon–Sun.  The currently selected day is
 * highlighted in the primary green.  Left/right arrow buttons let the
 * user jump to the previous or next week.  The week range label
 * (e.g. "Mar 3 – 9, 2025") is shown above the day pills.
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import {
  getWeekDays,
  getShortDayName,
  getDayNumber,
  formatWeekRange,
  isSameDay,
} from '../utils/dates';

interface WeekStripProps {
  weekStart: Date;              // The Monday of the displayed week
  selectedDate: Date;           // Currently selected day
  onSelectDate: (d: Date) => void;
  onPrevWeek: () => void;
  onNextWeek: () => void;
}

export default function WeekStrip({
  weekStart,
  selectedDate,
  onSelectDate,
  onPrevWeek,
  onNextWeek,
}: WeekStripProps) {
  const days = getWeekDays(weekStart);
  const today = new Date();

  return (
    <View style={styles.container}>
      {/* Week navigation header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onPrevWeek} style={styles.arrow}>
          <Text style={styles.arrowText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.weekLabel}>{formatWeekRange(weekStart)}</Text>
        <TouchableOpacity onPress={onNextWeek} style={styles.arrow}>
          <Text style={styles.arrowText}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Day pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.daysRow}
      >
        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const isToday = isSameDay(day, today);

          return (
            <TouchableOpacity
              key={day.toISOString()}
              onPress={() => onSelectDate(day)}
              style={[
                styles.dayPill,
                isSelected && styles.dayPillSelected,
                isToday && !isSelected && styles.dayPillToday,
              ]}
            >
              <Text
                style={[
                  styles.dayName,
                  isSelected && styles.dayTextSelected,
                ]}
              >
                {getShortDayName(day)}
              </Text>
              <Text
                style={[
                  styles.dayNumber,
                  isSelected && styles.dayTextSelected,
                ]}
              >
                {getDayNumber(day)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  arrow: {
    padding: Spacing.sm,
  },
  arrowText: {
    fontSize: 28,
    color: Colors.primary,
    fontWeight: '600',
  },
  weekLabel: {
    fontSize: Typography.subtitle,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.sm,
    gap: Spacing.xs,
  },
  dayPill: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 46,
    height: 60,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
  },
  dayPillSelected: {
    backgroundColor: Colors.primary,
  },
  dayPillToday: {
    borderWidth: 2,
    borderColor: Colors.primaryLight,
  },
  dayName: {
    fontSize: Typography.small,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: 2,
  },
  dayNumber: {
    fontSize: Typography.body,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  dayTextSelected: {
    color: Colors.white,
  },
});
