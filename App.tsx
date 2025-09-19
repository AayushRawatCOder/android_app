// App.tsx - Updated with all new auth screens
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Auth Screens - Updated with all new screens
import LandingScreen from './src/screens/auth/LandingScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import SignupScreen from './src/screens/auth/SignupScreen';
import OTPScreen from './src/screens/auth/OTPScreen';
import PersonalDetailsScreen from './src/screens/auth/PersonalDetailsScreen';
import SetMPINScreen from './src/screens/auth/SetMPINScreen';
import LoginWithMPINScreen from './src/screens/auth/LoginWithMPINScreen';
import ChangeMPINScreen from './src/screens/auth/ChangeMPINScreen';
import SuccessScreen from './src/screens/auth/SuccessScreen';

// Main Tab Navigator
import MainTabNavigator from './src/navigation/MainTabNavigator';

// Modal/Stack Screens
import AddFundsScreen from './src/screens/wallet/AddFundsScreen';
import WithdrawScreen from './src/screens/wallet/WithdrawScreen';
import GameDetailsScreen from './src/screens/games/GameDetailsScreen';
import SettingsScreen from './src/screens/profile/SettingsScreen';

const Stack = createStackNavigator();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Landing"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#FFFFFF' }
        }}
      >
        {/* Authentication Flow - Complete Sequence */}
        <Stack.Screen name="Landing" component={LandingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignupScreen} />
        <Stack.Screen name="OTP" component={OTPScreen} />
        <Stack.Screen name="PersonalDetails" component={PersonalDetailsScreen} />
        <Stack.Screen name="SetMPIN" component={SetMPINScreen} />
        <Stack.Screen name="LoginWithMPIN" component={LoginWithMPINScreen} />
        <Stack.Screen name="ChangeMPIN" component={ChangeMPINScreen} />
        <Stack.Screen
          name="Success"
          component={SuccessScreen}
          options={{ gestureEnabled: false }}
        />

        {/* Main App with Bottom Tabs */}
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />

        {/* Modal/Stack Screens (accessible from any tab) */}
        <Stack.Screen
          name="AddFunds"
          component={AddFundsScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen
          name="Withdraw"
          component={WithdrawScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="GameDetails" component={GameDetailsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;