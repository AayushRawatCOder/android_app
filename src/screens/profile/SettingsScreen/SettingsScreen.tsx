// src/screens/profile/SettingsScreen/SettingsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { styles } from './SettingsScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProps } from '../../../types';

const SettingsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [dailyLimitEnabled, setDailyLimitEnabled] = useState(false);
  const [weeklyLimitEnabled, setWeeklyLimitEnabled] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const handleSpendingLimits = () => {
    Alert.alert(
      'Spending Limits',
      'Set daily, weekly, or monthly spending limits to help control your gaming expenses.',
      [
        { text: 'Set Daily Limit', onPress: () => setDailyLimitEnabled(!dailyLimitEnabled) },
        { text: 'Set Weekly Limit', onPress: () => setWeeklyLimitEnabled(!weeklyLimitEnabled) },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleSelfExclusion = () => {
    Alert.alert(
      'Self-Exclusion',
      'Temporarily or permanently exclude yourself from gaming activities.',
      [
        { text: 'Temporary (24 hours)', style: 'destructive' },
        { text: 'Temporary (7 days)', style: 'destructive' },
        { text: 'Permanent', style: 'destructive' },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleDataExport = () => {
    Alert.alert('Data Export', 'Your gaming and transaction data will be prepared for download.');
  };

  const settingSections = [
    {
      title: 'Notifications',
      items: [
        {
          title: 'Push Notifications',
          subtitle: 'Game updates and results',
          type: 'switch',
          value: pushNotifications,
          onToggle: setPushNotifications,
        },
        {
          title: 'Email Notifications',
          subtitle: 'Account and promotional emails',
          type: 'switch',
          value: emailNotifications,
          onToggle: setEmailNotifications,
        },
      ]
    },
    {
      title: 'Responsible Gaming',
      items: [
        {
          title: 'Spending Limits',
          subtitle: 'Set daily, weekly, or monthly limits',
          type: 'action',
          onPress: handleSpendingLimits,
        },
        {
          title: 'Daily Limit Active',
          subtitle: dailyLimitEnabled ? 'Daily limit: ₹1,000' : 'No daily limit set',
          type: 'switch',
          value: dailyLimitEnabled,
          onToggle: setDailyLimitEnabled,
        },
        {
          title: 'Weekly Limit Active',
          subtitle: weeklyLimitEnabled ? 'Weekly limit: ₹5,000' : 'No weekly limit set',
          type: 'switch',
          value: weeklyLimitEnabled,
          onToggle: setWeeklyLimitEnabled,
        },
        {
          title: 'Self-Exclusion',
          subtitle: 'Exclude yourself from gaming',
          type: 'action',
          onPress: handleSelfExclusion,
          destructive: true,
        },
        {
          title: 'Gaming Addiction Help',
          subtitle: 'Get help and support resources',
          type: 'action',
          onPress: () => Alert.alert('Help Resources', 'National Gambling Helpline: 1800-XXX-XXXX\nOnline Support: www.gamblingaddiction.org'),
        },
      ]
    },
    {
      title: 'Security',
      items: [
        {
          title: 'Biometric Login',
          subtitle: 'Use fingerprint or face ID',
          type: 'switch',
          value: biometricEnabled,
          onToggle: setBiometricEnabled,
        },
        {
          title: 'Change Password',
          subtitle: 'Update your account password',
          type: 'action',
          onPress: () => Alert.alert('Change Password', 'Password change feature coming soon'),
        },
        {
          title: 'Two-Factor Authentication',
          subtitle: 'Add extra security to your account',
          type: 'action',
          onPress: () => Alert.alert('2FA', 'Two-factor authentication setup coming soon'),
        },
      ]
    },
    {
      title: 'Privacy & Data',
      items: [
        {
          title: 'Export My Data',
          subtitle: 'Download your account data',
          type: 'action',
          onPress: handleDataExport,
        },
        {
          title: 'Delete Account',
          subtitle: 'Permanently delete your account',
          type: 'action',
          destructive: true,
          onPress: () => Alert.alert(
            'Delete Account',
            'This action cannot be undone. All your data will be permanently deleted.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive' }
            ]
          ),
        },
      ]
    }
  ];

  const renderSettingItem = (item: any, index: number, isLast: boolean) => {
    return (
      <TouchableOpacity
        key={index}
        style={[styles.settingItem, isLast && styles.lastSettingItem]}
        onPress={item.onPress}
        disabled={item.type === 'switch'}
      >
        <View style={styles.settingItemContent}>
          <View style={styles.settingTextContainer}>
            <Text style={[
              styles.settingTitle,
              item.destructive && styles.destructiveText
            ]}>
              {item.title}
            </Text>
            <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
          </View>

          {item.type === 'switch' ? (
            <Switch
              value={item.value}
              onValueChange={item.onToggle}
              trackColor={{ false: '#767577', true: '#E91E63' }}
              thumbColor={item.value ? '#fff' : '#f4f3f4'}
            />
          ) : (
            <Text style={styles.settingArrow}>›</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
          <Text style={styles.backButtonText}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {settingSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.settingSection}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIndex) =>
                renderSettingItem(item, itemIndex, itemIndex === section.items.length - 1)
              )}
            </View>
          </View>
        ))}

        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>SANA777 v1.0.0</Text>
          <Text style={styles.lastUpdated}>Last updated: September 2025</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;