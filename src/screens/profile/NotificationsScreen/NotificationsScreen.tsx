// src/screens/profile/NotificationsScreen/NotificationsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { styles } from './NotificationsScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../components/common/Button';

const NotificationsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('Offers');

  const tabs = ['All', 'Offers', 'Alert'];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleViewOffers = () => {
    navigation.navigate('Offers');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>NOTIFICATIONS</Text>
        </TouchableOpacity>
      </View>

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

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.notificationCard}>
          <View style={styles.notificationHeader}>
            <Text style={styles.notificationIcon}>🎁</Text>
            <Text style={styles.notificationTitle}>Invite Friends & Win Big!</Text>
            <Text style={styles.notificationIcon}>🎁</Text>
          </View>

          <Text style={styles.notificationSubtitle}>
            💎 Share your referral code and earn rewards for every friend who joins & deposit 💎
          </Text>

          <Text style={styles.howItWorksTitle}>How it Works</Text>

          <View style={styles.stepsList}>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Share Your Code</Text>
                <Text style={styles.stepDescription}>Send your referral code to friends</Text>
              </View>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Friend Joins</Text>
                <Text style={styles.stepDescription}>They sign up using your code</Text>
              </View>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Earn Rewards</Text>
                <Text style={styles.stepDescription}>Get ₹100 when they make first deposit</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionButton}>
            <Button
              title="View Offers"
              onPress={handleViewOffers}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;