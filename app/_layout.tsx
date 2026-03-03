/**
 * app/_layout.tsx - Root layout for the entire app.
 *
 * Expo Router uses a file-based routing system.  This root layout wraps
 * every screen and is the perfect place to set a global background color
 * and configure the status bar.
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <>
      {/* Light status bar text looks best on our green-tinted backgrounds */}
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false, // We'll use custom headers inside tabs
          contentStyle: { backgroundColor: Colors.background },
        }}
      />
    </>
  );
}
