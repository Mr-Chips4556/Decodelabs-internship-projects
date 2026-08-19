import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { COLORS } from './src/constants/colors';
import TasksScreen from './src/screens/TasksScreen';
import AddTaskScreen from './src/screens/AddTaskScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import TabIcon from './src/components/TabIcon';

const Tab = createBottomTabNavigator();

// ─── Main Tab Navigator ───────────────────────────────────────
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: COLORS.teal,
      tabBarInactiveTintColor: COLORS.tabInactive,
      tabBarLabelStyle: styles.tabLabel,
    }}
  >
    <Tab.Screen
      name="Tasks"
      component={TasksScreen}
      options={{
        tabBarIcon: ({ color, focused }) => (
          <TabIcon name="tasks" color={color} focused={focused} />
        ),
      }}
    />
    <Tab.Screen
      name="Add"
      component={AddTaskScreen}
      options={{
        tabBarIcon: ({ color, focused }) => (
          <TabIcon name="add" color={color} focused={focused} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarIcon: ({ color, focused }) => (
          <TabIcon name="profile" color={color} focused={focused} />
        ),
      }}
    />
  </Tab.Navigator>
);

// ─── Root App ────────────────────────────────────────────────
export default function App() {
  const [ready, setReady] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('user_name').then(name => {
      setOnboarded(!!name);
      setReady(true);
    });
  }, []);

  // Blank dark splash while checking storage
  if (!ready) {
    return <View style={styles.splash} />;
  }

  if (!onboarded) {
    return (
      <SafeAreaProvider>
        <OnboardingScreen onComplete={() => setOnboarded(true)} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  tabBar: {
    backgroundColor: COLORS.tabBg,
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    height: 68,
    paddingBottom: 10,
    paddingTop: 6,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});
