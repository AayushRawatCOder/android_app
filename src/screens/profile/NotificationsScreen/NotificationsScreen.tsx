// src/screens/profile/NotificationsScreen/NotificationsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './NotificationsScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface Notification {
  id: number;
  type: 'offer' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  icon: string;
}

const NotificationsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('All');
  const tabs = ['All', 'Offers', 'Alert'];

  // Sample notification data
  const notifications: Notification[] = [
    {
      id: 1,
      type: 'offer',
      title: 'Deposit is Lightning Fast on SANA777!',
      message: '💎 No Waiting, No Delays, Just Play! 💎\n👑 Instant Credit to your Wallet\n👑 100% Safe & Secure Transactions\n👑 24x7 Deposit Support\n\nWhatsApp Support\n⚡ The faster you deposit, the faster you WIN. Don\'t miss today\'s hot games!\n👇 Tap Deposit NOW - It take',
      timestamp: '04/06/2025, 04:17:26 PM',
      icon: '💎'
    },
    {
      id: 2,
      type: 'offer',
      title: 'Congratulations',
      message: 'RCB RCB 🏏🎉',
      timestamp: '03/06/2025, 11:25:08 PM',
      icon: '🎉'
    },
    {
      id: 3,
      type: 'alert',
      title: 'તેજસ ડિપોઝિટ, વધારે જીત!',
      message: 'હવે બેઠેરાં રાખ તેજસ છે ડિપોઝિટ છે આનંદ તે રૂપિયા કમા કરો અને રમતો ને મોજ',
      timestamp: '16/05/2025, 07:54:42 AM',
      icon: '⚡'
    },
    {
      id: 4,
      type: 'alert',
      title: 'आपका डिपॉज़िट सफलतापूर्वक',
      message: 'नमस्कार मेरे ग्राहकों जान गान आओर कॉफी डिपॉजिट करा',
      timestamp: '15/05/2025, 09:30:15 AM',
      icon: '🎯'
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  // Filter notifications based on selected tab
  const filteredNotifications = notifications.filter(notification => {
    if (selectedTab === 'All') return true;
    if (selectedTab === 'Offers') return notification.type === 'offer';
    if (selectedTab === 'Alert') return notification.type === 'alert';
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>NOTIFICATIONS</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.activeTab]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredNotifications.map((notification) => (
          <View key={notification.id} style={styles.notificationCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.notificationIcon}>{notification.icon}</Text>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
            </View>
            <Text style={styles.notificationMessage}>{notification.message}</Text>
            <Text style={styles.timestamp}>{notification.timestamp}</Text>
          </View>
        ))}

        {filteredNotifications.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No notifications found</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;