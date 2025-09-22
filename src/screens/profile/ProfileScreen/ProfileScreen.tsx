import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { styles } from './ProfileScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const ProfileScreen: React.FC<NavigationProps> = ({ navigation }) => {
  
  const userData = {
    name: 'John Doe',
    phone: '+91 9876543210',
    email: 'john.doe@email.com',
    balance: 1250.5,
    joinDate: 'March 2024',
  };

  const menuItems = [
    {
      id: 1,
      title: 'About Screen',
      icon: '👤',
      action: () => navigation.navigate('AboutScreen'),
    },
    {
      id: 2,
      title: 'Enhanced Offers',
      icon: '🎁',
      action: () => navigation.navigate('EnhancedOffersScreen'),
    },
    {
      id: 3,
      title: 'Feedback',
      icon: '💬',
      action: () => navigation.navigate('FeedbackScreen'),
    },
    {
      id: 4,
      title: 'Game Rate',
      icon: '🎯',
      action: () => navigation.navigate('GameRateScreen'),
    },
    {
      id: 5,
      title: 'How to Play', // Added How to Play menu item
      icon: '❓',
      action: () => navigation.navigate('HowToPlay'),
    },
    {
      id: 6,
      title: 'Notifications',
      icon: '🔔',
      action: () => navigation.navigate('NotificationsScreen'),
    },
    {
      id: 7,
      title: 'Offers',
      icon: '🏷️',
      action: () => navigation.navigate('OffersScreen'),
    },
    {
      id: 8,
      title: 'Refer & Earn',
      icon: '👥',
      action: () => navigation.navigate('ReferEarnScreen'),
    },
    {
      id: 9,
      title: 'Set Reminder',
      icon: '⏰',
      action: () => navigation.navigate('SetReminderScreen'),
    },
    {
      id: 10,
      title: 'Settings',
      icon: '⚙️',
      action: () => navigation.navigate('SettingsScreen'),
    },
    {
      id: 11,
      title: 'Sidebar Menu',
      icon: '☰',
      action: () => navigation.navigate('SidebarMenuScreen'),
    },
    {
      id: 12,
      title: 'Terms & Conditions',
      icon: '📄',
      action: () => navigation.navigate('TermsConditionsScreen'),
    },
    {
      id: 13,
      title: 'VIP Rewards',
      icon: '👑',
      action: () => navigation.navigate('VIPRewardsScreen'),
    },
    {
      id: 14,
      title: 'Charts',
      icon: '📊',
      action: () => navigation.navigate('ChartsScreen'),
    },
  ];

  const quickActions = [
    {
      title: 'Add Funds',
      action: () => navigation.navigate('AddFunds'),
      color: '#4CAF50',
    },
    {
      title: 'Withdraw',
      action: () => navigation.navigate('Withdraw'),
      color: '#FF9800',
    },
    {
      title: 'History',
      action: () => navigation.navigate('DepositHistory'),
      color: '#2196F3',
    },
  ];

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () =>
          navigation.reset({
            index: 0,
            routes: [{ name: 'Landing' }],
          }),
      },
    ]);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage}>
              <Text style={styles.profileImageText}>
                {getInitials(userData.name)}
              </Text>
            </View>
            <TouchableOpacity style={styles.editImageButton}>
              <Text style={styles.editImageText}>✏️</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>{userData.name}</Text>
          <Text style={styles.profilePhone}>{userData.phone}</Text>
          <Text style={styles.profileEmail}>{userData.email}</Text>
          <Text style={styles.joinDate}>Member since {userData.joinDate}</Text>

          <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Wallet Balance</Text>
            <Text style={styles.balanceAmount}>
              ₹ {userData.balance.toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsRow}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.quickActionButton,
                  { borderColor: action.color },
                ]}
                onPress={action.action}
              >
                <Text style={[styles.quickActionText, { color: action.color }]}>
                  {action.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Profile Features</Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.lastMenuItem,
              ]}
              onPress={item.action}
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

        <View style={styles.logoutContainer}>
          <Button
            title="LOGOUT"
            onPress={handleLogout}
            variant="outline"
            size="medium"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
