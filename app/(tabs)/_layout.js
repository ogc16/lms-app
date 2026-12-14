import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';

function TabIcon({ label, focused, colors }) {
  const icons = { Home: '🏠', Progress: '📊', Profile: '👤' };
  return (
    <View style={styles.tabIconContainer}>
      <Text style={[styles.tabIcon, focused && { opacity: 1 }]}>{icons[label]}</Text>
      <Text style={[styles.tabLabel, { color: focused ? colors.primary : colors.inactive }]}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  const { theme } = useTheme();
  const colors = {
    primary: '#4A90D9',
    inactive: theme.textSecondary,
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          height: 65,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon label="Home" focused={focused} colors={colors} />,
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ focused }) => <TabIcon label="Progress" focused={focused} colors={colors} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon label="Profile" focused={focused} colors={colors} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.6,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: '600',
  },
});
