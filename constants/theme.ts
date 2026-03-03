/**
 * theme.ts - Shared theme constants for the entire app.
 *
 * This file defines the calming color palette (soft greens, whites, grays),
 * typography sizes, spacing values, and border radius values so that every
 * screen in the app looks consistent without duplicating magic numbers.
 */

export const Colors = {
  // Primary palette – soft greens
  primary: '#5CA87C',        // Main green used for buttons and highlights
  primaryLight: '#A8D5BA',   // Lighter green for backgrounds and progress bars
  primaryDark: '#3D7A57',    // Darker green for pressed states

  // Neutral palette
  background: '#F5F9F5',     // Very light greenish-white page background
  card: '#FFFFFF',           // White card surfaces
  border: '#E0E8E0',        // Soft green-gray border
  divider: '#EAEAEA',       // Light gray divider lines

  // Text
  textPrimary: '#2D3A2D',   // Near-black green-tinted text
  textSecondary: '#6B7C6B', // Muted text for labels
  textLight: '#9BA89B',     // Placeholder and hint text

  // Status colors (used by the nutrition progress indicators)
  success: '#5CA87C',       // Green – on target
  warning: '#E8B84B',       // Yellow/amber – slightly off
  danger: '#D96B6B',        // Red – significantly off

  // Misc
  white: '#FFFFFF',
  black: '#1A1A1A',
  overlay: 'rgba(0,0,0,0.4)',
};

export const Typography = {
  title: 24,
  subtitle: 18,
  body: 16,
  caption: 14,
  small: 12,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 6,
  md: 12,
  lg: 20,
  full: 999, // pill-shaped
};
