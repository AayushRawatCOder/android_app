import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
  Image,
} from 'react-native';
import {styles} from './SidebarMenuScreen.styles'
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';
import alarmClockIcon from '../../../assets/icons/fi-rr-alarm-clock.png';
import giftIcon from '../../../assets/icons/fi-rr-gift.png';
import interrogationIcon from '../../../assets/icons/fi-rr-interrogation.png';
import chartIcon from '../../../assets/icons/fi-rr-chart-histogram.png';
import unlockIcon from '../../../assets/icons/fi-rr-unlock.png';
import groupIcon from '../../../assets/icons/Group 10.png';
import logoutIcon from '../../../assets/icons/logout.png';
import settingsIcon from '../../../assets/icons/setting-2.png';
import shareIcon from '../../../assets/icons/share-all-outline.png';
import taskIcon from '../../../assets/icons/task-square.png';
import translateIcon from '../../../assets/icons/translate.png';
import likeIcon from '../../../assets/icons/Like.png';
import PersonIcon from '../../../assets/icons/people.png';
import MobileIcon from '../../../assets/icons/mobile.png';

interface SidebarMenuScreenProps extends NavigationProps {
  onClose?: () => void;
}

const SidebarMenuScreen: React.FC<SidebarMenuScreenProps> = ({
  navigation,
  onClose,
}) => {
  const userData = {
    name: '@Karan',
    phone: '+91 9876543210',
  };

  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleMenuPress = (screenName: string, title: string) => {
    if (onClose) onClose();
    if (screenName === 'Logout') {
      handleLogout();
    }else if(screenName && screenName !== 'Logout'){
         navigation.navigate(screenName)
    }
     else {
      Alert.alert('Coming Soon', `${title} feature will be available soon!`);
    }
  };

  const handleBack = () => {
    if (onClose) onClose();
    else navigation.goBack();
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
            if (onClose) onClose();
            navigation.reset({ index: 0, routes: [{ name: 'Landing' }] });
          },
        },
      ]
    );
  };

  const getInitials = (name: string) => name.slice(1, 2).toUpperCase();

  const menuItems = [
    { id: 1, title: 'Set Reminder', icon: alarmClockIcon, screen: 'SetReminderScreen' },
    { id: 2, title: 'How to play', icon: interrogationIcon, screen: 'HowToPlayScreen' },
    { id: 3, title: 'Charts', icon: chartIcon, screen: 'ChartsScreen' },
    { id: 4, title: 'Game Rate', icon: groupIcon, screen: 'GameRateScreen' },
    { id: 5, title: 'Feedback', icon: likeIcon, screen: 'FeedbackScreen' },
    { id: 6, title: 'Change MPIN', icon: unlockIcon, screen: 'ChangeMPIN' },
    { id: 7, title: 'Languages', icon: translateIcon, screen: 'LanguageScreen' },
    { id: 8, title: 'Offers', icon: giftIcon, screen: 'OffersScreen' },
    { id: 9, title: 'Terms & Conditions', icon: taskIcon, screen: 'TermsConditionsScreen' },
    { id: 10, title: 'About', icon: PersonIcon, screen: 'About' },
    // { id: 11, title: 'Settings', icon: settingsIcon, screen: 'SettingsScreen' },
    { id: 11, title: 'Settings', icon: settingsIcon, screen: 'NewSettingScreen' },
    { id: 12, title: 'Share Application', icon: shareIcon, screen: 'ReferEarnScreen' },
    { id: 13, title: 'Log Out', icon: logoutIcon, screen: 'Logout' },
    { id: 14, title: 'DigitOneDashboard', icon: settingsIcon, screen: 'DigitOneDashboard' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <View style={styles.profileImage}>
            <Text style={styles.profileImageText}>{getInitials(userData.name)}</Text>
          </View>
        </View>
        <View style={styles.headerTitle}>
          <Text style={styles.profileName}>{userData.name}</Text>
          <Text style={styles.profilePhone}>{userData.phone}</Text>
        </View>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>×</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuItem, index === menuItems.length - 1 && styles.lastMenuItem]}
              onPress={() => handleMenuPress(item.screen, item.title)}
            >
              <View style={styles.menuItemLeft}>
                <Image
                  source={item.icon}
                  style={styles.menuIcon}
                />
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.toggleContainer}>
           <Image
                  source={MobileIcon}
                  style={styles.menuIcon}
                />
          <Text style={styles.menuText}>Dark mode</Text>
          <Switch
            onValueChange={setIsDarkMode}
            value={isDarkMode}
            trackColor={{ false: '#D1D5DB', true: '#D70F2F' }}
            thumbColor={isDarkMode ? '#FFFFFF' : '#F4F4F5'}
            style={styles.toggleSwitch}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SidebarMenuScreen;