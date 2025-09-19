// src/navigation/MainTabNavigator.tsx - Fixed icon selection and colors
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import { styles } from './MainTabNavigator.styles';

// Import screens
import HomeScreen from '../screens/home/HomeScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import GamesScreen from '../screens/games/GamesScreen';
import HistoryScreen from '../screens/history/HistoryScreen';
import WalletScreen from '../screens/wallet/WalletScreen';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#E91E63',
        tabBarInactiveTintColor: '#666666',
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarShowLabel: true,
        tabBarIcon: ({ focused, color, size }) => {
          let iconComponent;

          switch (route.name) {
            case 'MyBids':
              iconComponent = (
                <View style={styles.iconContainer}>
                  <Text style={[styles.iconText, { color: focused ? '#E91E63' : '#666666' }]}>
                    🏆
                  </Text>
                </View>
              );
              break;
            case 'Passbook':
              iconComponent = (
                <View style={styles.iconContainer}>
                  <Text style={[styles.iconText, { color: focused ? '#E91E63' : '#666666' }]}>
                    📖
                  </Text>
                </View>
              );
              break;
            case 'Home':
              // Home icon is special - circular background
              iconComponent = (
                <View style={styles.homeIconContainer}>
                  <Text style={styles.homeIconText}>🏠</Text>
                </View>
              );
              break;
            case 'Funds':
              iconComponent = (
                <View style={styles.iconContainer}>
                  <Text style={[styles.iconText, { color: focused ? '#E91E63' : '#666666' }]}>
                    💰
                  </Text>
                </View>
              );
              break;
            case 'Support':
              iconComponent = (
                <View style={styles.iconContainer}>
                  <Text style={[styles.iconText, { color: focused ? '#E91E63' : '#666666' }]}>
                    💬
                  </Text>
                </View>
              );
              break;
            default:
              iconComponent = (
                <View style={styles.iconContainer}>
                  <Text style={[styles.iconText, { color: focused ? '#E91E63' : '#666666' }]}>
                    ⚫
                  </Text>
                </View>
              );
          }

          return iconComponent;
        },
      })}
    >
      <Tab.Screen
        name="MyBids"
        component={HistoryScreen}
        options={{
          tabBarLabel: 'My Bids',
        }}
      />
      <Tab.Screen
        name="Passbook"
        component={WalletScreen}
        options={{
          tabBarLabel: 'Passbook',
        }}
      />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: '',
        }}
      />
      <Tab.Screen
        name="Funds"
        component={WalletScreen}
        options={{
          tabBarLabel: 'Funds',
        }}
      />
      <Tab.Screen
        name="Support"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Support',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;