// src/screens/profile/SidebarMenuScreen/SidebarMenuScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './SidebarMenuScreen.styles';
import { NavigationProps } from '../../../types';

interface SidebarMenuScreenProps extends NavigationProps {
  onClose?: () => void; // Made optional
}

const SidebarMenuScreen: React.FC<SidebarMenuScreenProps> = ({
  navigation,
  onClose
}) => {
  const userData = {
    name: 'John Doe',
    phone: '+91 9876543210',
    balance: 1250.50,
  };

  const handleMenuPress = (screenName: string, title: string) => {
    // Close sidebar first if onClose function is provided
    if (onClose) {
      onClose();
    }

    // Then navigate to the screen
    if (screenName === 'Logout') {
      handleLogout();
    } else if (screenName === 'HowToPlay') {
      // Navigate to a how to play screen or show alert
      // Alert.alert('How To Play', 'How to play feature coming soon!');
      navigation.navigate('HowToPlay');
    } else if (screenName === 'SetReminder') {
      navigation.navigate('SetReminderScreen');
    } else if (screenName === 'GameRate') {
      navigation.navigate('GameRateScreen');
    } else if (screenName === 'Settings') {
      navigation.navigate('SettingsScreen');
    } else if (screenName === 'About') {
      navigation.navigate('AboutScreen');
    } else if (screenName === 'TermsConditions') {
      navigation.navigate('TermsConditionsScreen');
    } else if (screenName === 'ReferEarn') {
      navigation.navigate('ReferEarnScreen');
    } else if (screenName === 'Feedback') {
      navigation.navigate('FeedbackScreen');
    } else if (screenName === 'Notifications') {
      navigation.navigate('NotificationsScreen');
    } else if (screenName === 'VIPRewards') {
      navigation.navigate('VIPRewardsScreen');
    } else if (screenName === 'Offers') {
      navigation.navigate('OffersScreen');
    } else {
      // Fallback for screens that might not exist yet
      Alert.alert('Coming Soon', `${title} feature will be available soon!`);
    }
  };

  const handleBack = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            if (onClose) {
              onClose();
            }
            navigation.reset({
              index: 0,
              routes: [{ name: 'Landing' }],
            });
          }
        }
      ]
    );
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const menuItems = [
    { id: 1, title: 'How To Play', icon: '🎯', screen: 'HowToPlay' },
    { id: 2, title: 'Set Reminder', icon: '⏰', screen: 'SetReminder' },
    { id: 3, title: 'Game Rate', icon: '📊', screen: 'GameRate' },
    { id: 4, title: 'Settings', icon: '⚙️', screen: 'Settings' },
    { id: 5, title: 'About', icon: '👤', screen: 'About' },
    { id: 6, title: 'Terms & Conditions', icon: '📄', screen: 'TermsConditions' },
    { id: 7, title: 'Refer & Earn', icon: '👥', screen: 'ReferEarn' },
    { id: 8, title: 'Feedback', icon: '💬', screen: 'Feedback' },
    { id: 9, title: 'Notifications', icon: '🔔', screen: 'Notifications' },
    { id: 10, title: 'VIP Rewards', icon: '👑', screen: 'VIPRewards' },
    { id: 11, title: 'Offers', icon: '🎁', screen: 'Offers' },
    { id: 12, title: 'Logout', icon: '🚪', screen: 'Logout' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Menu</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage}>
              <Text style={styles.profileImageText}>
                {getInitials(userData.name)}
              </Text>
            </View>
          </View>

          <Text style={styles.profileName}>{userData.name}</Text>
          <Text style={styles.profilePhone}>{userData.phone}</Text>

          <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Wallet Balance</Text>
            <Text style={styles.balanceAmount}>₹ {userData.balance.toFixed(2)}</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.lastMenuItem,
              ]}
              onPress={() => handleMenuPress(item.screen, item.title)}
            >
              <View style={styles.menuItemLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>SANA777 v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SidebarMenuScreen;