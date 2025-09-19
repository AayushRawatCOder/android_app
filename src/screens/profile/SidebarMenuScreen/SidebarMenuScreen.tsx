// src/screens/profile/SidebarMenuScreen/SidebarMenuScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { styles } from './SidebarMenuScreen.styles';
import { NavigationProps } from '../../../types';

interface SidebarMenuScreenProps extends NavigationProps {
  visible: boolean;
  onClose: () => void;
}

const SidebarMenuScreen: React.FC<SidebarMenuScreenProps> = ({
  navigation,
  visible,
  onClose
}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const userData = {
    name: '@Karan',
    phone: '+91 9876543210',
    balance: 100
  };

  const menuItems = [
    {
      id: 'setReminder',
      title: 'Set Reminder',
      icon: '⏰',
      onPress: () => handleMenuPress('SetReminder')
    },
    {
      id: 'howToPlay',
      title: 'How to play',
      icon: '❓',
      onPress: () => handleMenuPress('HowToPlay')
    },
    {
      id: 'charts',
      title: 'Charts',
      icon: '📊',
      onPress: () => handleMenuPress('Charts')
    },
    {
      id: 'gameRate',
      title: 'Game Rate',
      icon: '💰',
      onPress: () => handleMenuPress('GameRate')
    },
    {
      id: 'feedback',
      title: 'Feedback',
      icon: '👍',
      onPress: () => handleMenuPress('Feedback')
    },
    {
      id: 'changeMPIN',
      title: 'Change MPIN',
      icon: '🔐',
      onPress: () => handleMenuPress('ChangeMPIN')
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: '🌐',
      onPress: () => handleMenuPress('Languages')
    },
    {
      id: 'offers',
      title: 'Offers',
      icon: '🎁',
      onPress: () => handleMenuPress('Offers')
    },
    {
      id: 'terms',
      title: 'Terms & Conditions',
      icon: '📄',
      onPress: () => handleMenuPress('TermsConditions')
    },
    {
      id: 'about',
      title: 'About',
      icon: '👥',
      onPress: () => handleMenuPress('About')
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: '⚙️',
      onPress: () => handleMenuPress('Settings')
    },
    {
      id: 'shareApp',
      title: 'Share Application',
      icon: '📱',
      onPress: () => handleMenuPress('ShareApp')
    },
    {
      id: 'logout',
      title: 'Log Out',
      icon: '🚪',
      onPress: () => handleLogout()
    },
  ];

  const handleMenuPress = (screenName: string) => {
    onClose();
    navigation.navigate(screenName);
  };

  const handleLogout = () => {
    onClose();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Landing' }],
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <View style={styles.userSection}>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{userData.name}</Text>
                <Text style={styles.userPhone}>{userData.phone}</Text>
              </View>
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.balanceSection}>
              <Text style={styles.balanceLabel}>₹. {userData.balance}</Text>
              <TouchableOpacity style={styles.notificationIcon}>
                <Text style={styles.notificationBell}>🔔</Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView style={styles.menuContent} showsVerticalScrollIndicator={false}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.onPress}
              >
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuText}>{item.title}</Text>
              </TouchableOpacity>
            ))}

            <View style={styles.darkModeSection}>
              <Text style={styles.menuIcon}>🌙</Text>
              <Text style={styles.menuText}>Dark mode</Text>
              <TouchableOpacity
                style={[styles.toggle, isDarkMode && styles.toggleActive]}
                onPress={toggleDarkMode}
              >
                <View style={[styles.toggleThumb, isDarkMode && styles.toggleThumbActive]} />
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

export default SidebarMenuScreen;