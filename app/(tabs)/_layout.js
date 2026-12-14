import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';

function TabIcon({ label, focused, colors }) {
  const icons = { Home: 'home', Progress: 'bar-chart-2', Profile: 'user' };
  return (
    <View style={styles.tabIconContainer}>
      <Feather
        name={icons[label]}
        size={22}
        color={focused ? colors.primary : colors.inactive}
        style={[styles.tabIcon, focused && { opacity: 1 }]}
      />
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
    opacity: 0.6,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: '600',
  },
});
