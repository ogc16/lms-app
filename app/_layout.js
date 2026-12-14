import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import ErrorBoundary from '../src/components/ErrorBoundary';
import { ProgressProvider } from '../src/context/ProgressContext';
import { ThemeProvider, useTheme } from '../src/context/ThemeContext';
import { CommunityProvider } from '../src/context/CommunityContext';

function RootNavigator() {
  const { theme } = useTheme();

  return (
    <>
      <StatusBar
        style={theme.statusBar === 'dark' ? 'dark' : 'light'}
        translucent={true}
        backgroundColor="transparent"
      />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.headerBg },
          headerTintColor: theme.headerText,
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ProgressProvider>
          <CommunityProvider>
            <RootNavigator />
          </CommunityProvider>
        </ProgressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
