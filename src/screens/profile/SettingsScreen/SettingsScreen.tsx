import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Modal,
  TextInput,
  Platform,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './SettingsScreen.styles';
import { colors } from '../../../constants';

const SettingsScreen = ({ navigation }) => {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [dailyLimit, setDailyLimit] = useState(0);
  const [weeklyLimit, setWeeklyLimit] = useState(0);
  const [monthlyLimit, setMonthlyLimit] = useState(0);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState('');
  const [tempLimit, setTempLimit] = useState('');

  const handleSelfExclusion = () => {
    Alert.alert(
      'Self-Exclusion',
      'Temporarily or permanently exclude yourself from gaming activities.',
      [
        {
          text: 'Temporary (24 hours)',
          style: 'destructive',
          onPress: () => Alert.alert('Success', '24-hour self-exclusion activated.'),
        },
        {
          text: 'Temporary (7 days)',
          style: 'destructive',
          onPress: () => Alert.alert('Success', '7-day self-exclusion activated.'),
        },
        {
          text: 'Permanent',
          style: 'destructive',
          onPress: () => Alert.alert('Success', 'Permanent self-exclusion activated.'),
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleDataExport = () => {
    Alert.alert(
      'Data Export',
      'Your gaming and transaction data will be prepared for download.',
      [
        { text: 'OK', onPress: () => Alert.alert('Success', 'Data export request submitted.') },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleChangePassword = () => {
    Alert.alert(
      'Change Password',
      'Redirecting to password change page.',
      [
        { text: 'OK', onPress: () => Linking.openURL('https://example.com/change-password') },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleTwoFactorAuth = () => {
    Alert.alert(
      '2FA',
      'Redirecting to two-factor authentication setup.',
      [
        { text: 'OK', onPress: () => Linking.openURL('https://example.com/setup-2fa') },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => Alert.alert('Success', 'Account deletion request submitted.'),
        },
      ],
      { cancelable: true }
    );
  };

  const setLimit = (type, amount) => {
    if (type === 'daily') setDailyLimit(amount);
    else if (type === 'weekly') setWeeklyLimit(amount);
    else if (type === 'monthly') setMonthlyLimit(amount);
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
          accessibilityLabel: 'Toggle push notifications',
        },
        {
          title: 'Email Notifications',
          subtitle: 'Account and promotional emails',
          type: 'switch',
          value: emailNotifications,
          onToggle: setEmailNotifications,
          accessibilityLabel: 'Toggle email notifications',
        },
      ],
    },
    {
      title: 'Responsible Gaming',
      items: [
        {
          title: 'Daily Limit',
          subtitle: dailyLimit > 0 ? `Current limit: ₹${dailyLimit}` : 'Tap to set daily limit',
          type: 'action',
          onPress: () => setShowLimitModal('daily'),
          accessibilityLabel: 'Set daily spending limit',
        },
        {
          title: 'Weekly Limit',
          subtitle: weeklyLimit > 0 ? `Current limit: ₹${weeklyLimit}` : 'Tap to set weekly limit',
          type: 'action',
          onPress: () => setShowLimitModal('weekly'),
          accessibilityLabel: 'Set weekly spending limit',
        },
        {
          title: 'Monthly Limit',
          subtitle: monthlyLimit > 0 ? `Current limit: ₹${monthlyLimit}` : 'Tap to set monthly limit',
          type: 'action',
          onPress: () => setShowLimitModal('monthly'),
          accessibilityLabel: 'Set monthly spending limit',
        },
        {
          title: 'Self-Exclusion',
          subtitle: 'Exclude yourself from gaming',
          type: 'action',
          onPress: handleSelfExclusion,
          destructive: true,
          accessibilityLabel: 'Self-exclusion options',
        },
        {
          title: 'Gaming Addiction Help',
          subtitle: 'Get help and support resources',
          type: 'action',
          onPress: () =>
            Alert.alert(
              'Help Resources',
              'National Gambling Helpline: 1800-XXX-XXXX\nOnline Support: www.gamblingaddiction.org',
              [
                {
                  text: 'Visit Website',
                  onPress: () => Linking.openURL('https://www.gamblingaddiction.org'),
                },
                { text: 'OK', style: 'cancel' },
              ],
              { cancelable: true }
            ),
          accessibilityLabel: 'Gaming addiction help',
        },
      ],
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
          accessibilityLabel: 'Toggle biometric login',
        },
        {
          title: 'Change Password',
          subtitle: 'Update your account password',
          type: 'action',
          onPress: handleChangePassword,
          accessibilityLabel: 'Change password',
        },
        {
          title: 'Two-Factor Authentication',
          subtitle: 'Add extra security to your account',
          type: 'action',
          onPress: handleTwoFactorAuth,
          accessibilityLabel: 'Set up two-factor authentication',
        },
      ],
    },
    {
      title: 'Privacy & Data',
      items: [
        {
          title: 'Export My Data',
          subtitle: 'Download your account data',
          type: 'action',
          onPress: handleDataExport,
          accessibilityLabel: 'Export account data',
        },
        {
          title: 'Delete Account',
          subtitle: 'Permanently delete your account',
          type: 'action',
          destructive: true,
          onPress: handleDeleteAccount,
          accessibilityLabel: 'Delete account',
        },
      ],
    },
  ];

  const renderSettingItem = (item, index, isLast) => (
    <TouchableOpacity
      key={index}
      style={[styles.settingItem, isLast && styles.lastSettingItem]}
      onPress={item.onPress}
      disabled={item.type === 'switch'}
      accessible={true}
      accessibilityLabel={item.accessibilityLabel}
      activeOpacity={0.7}
    >
      <View style={styles.settingItemContent}>
        <View style={styles.settingTextContainer}>
          <Text
            style={[styles.settingTitle, item.destructive && styles.destructiveText]}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          <Text style={styles.settingSubtitle} numberOfLines={2}>
            {item.subtitle}
          </Text>
        </View>
        {item.type === 'switch' ? (
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ false: colors.gray, true: colors.primary }}
            thumbColor={item.value ? colors.white : colors.lightGray}
            accessibilityLabel={item.accessibilityLabel}
          />
        ) : (
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessible={true}
          accessibilityLabel="Go back"
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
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

      <Modal
        visible={!!showLimitModal}
        transparent={true}
        animationType="fade"
        hardwareAccelerated={Platform.OS === 'android'}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Set {showLimitModal.charAt(0).toUpperCase() + showLimitModal.slice(1)} Spending Limit
            </Text>
            <TextInput
              style={styles.modalInput}
              keyboardType="numeric"
              placeholder="Enter amount in ₹"
              value={tempLimit}
              onChangeText={(text) => {
                if (/^\d*$/.test(text)) setTempLimit(text);
              }}
              accessible={true}
              accessibilityLabel={`Enter ${showLimitModal} spending limit`}
              autoFocus={true}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  setShowLimitModal('');
                  setTempLimit('');
                }}
                accessible={true}
                accessibilityLabel="Cancel"
                activeOpacity={0.7}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalConfirmButton]}
                onPress={() => {
                  const amount = parseInt(tempLimit) || 0;
                  if (amount < 0) {
                    Alert.alert('Invalid Amount', 'Please enter a valid amount (0 to remove limit).');
                    return;
                  }
                  setLimit(showLimitModal, amount);
                  setShowLimitModal('');
                  setTempLimit('');
                }}
                accessible={true}
                accessibilityLabel="Confirm spending limit"
                activeOpacity={0.7}
              >
                <Text style={[styles.modalButtonText, styles.modalConfirmText]}>Set</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default SettingsScreen;