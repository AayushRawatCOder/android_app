// src/navigation/MainTabNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Import your existing tab screens
import HomeScreen from '../screens/home/HomeScreen';
// import HistoryScreen from '../screens/history/HistoryScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import HelpSupportScreen from '../screens/support/HelpSupportScreen';

// Import the new AppHeader
import AppHeader from '../components/common/AppHeader';
import BidHistoryScreen from '../screens/mybids/BidHistoryScreen';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  // Wrapper component for screens with header
  const ScreenWithHeader = ({ children, showMenuButton = false }: any) => {
    const navigation = useNavigation();

    return (
      <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
        <AppHeader
          balance={1500} // Example balance - you can make this dynamic
          navigation={navigation}
          showMenuButton={showMenuButton}
        />
        <View style={{ flex: 1 }}>{children}</View>
      </View>
    );
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarActiveTintColor: '#E91E63',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen
        name="My Bids"
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, color: focused ? '#E91E63' : '#999' }}>
              📋
            </Text>
          ),
        }}
      >
        {({ navigation, route }) => (
          <ScreenWithHeader>
            <BidHistoryScreen navigation={navigation} route={route} />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      {/* <Tab.Screen
        name="Passbook"
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, color: focused ? '#E91E63' : '#999' }}>
              📖
            </Text>
          ),
        }}
      >
        {() => (
          <ScreenWithHeader>
            <WalletScreen />
          </ScreenWithHeader>
        )}
      </Tab.Screen> */}
      <Tab.Screen
        name="Passbook"
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, color: focused ? '#E91E63' : '#999' }}>
              📖
            </Text>
          ),
        }}
      >
        {props => (
          <ScreenWithHeader>
            <WalletScreen {...props} />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: focused ? '#E91E63' : '#999',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: -10, // Lift the home button slightly
              }}
            >
              <Text style={{ fontSize: 24, color: '#FFFFFF' }}>🏠</Text>
            </View>
          ),
        }}
      >
        {() => (
          <ScreenWithHeader showMenuButton={true}>
            <HomeScreen />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Funds"
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, color: focused ? '#E91E63' : '#999' }}>
              💰
            </Text>
          ),
        }}
      >
        {() => (
          <ScreenWithHeader>
            <WalletScreen />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Support"
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, color: focused ? '#E91E63' : '#999' }}>
              🎧
            </Text>
          ),
        }}
      >
        {() => (
          <ScreenWithHeader>
            <HelpSupportScreen />
          </ScreenWithHeader>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
