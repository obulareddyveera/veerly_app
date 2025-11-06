import React from 'react';
import { enableScreens } from 'react-native-screens';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './AppNavigator';

// Enable native screen optimizations
enableScreens();

export default function AppLoader() {
  return (
    // 👇 GestureHandlerRootView is required for proper RNGH initialization
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
