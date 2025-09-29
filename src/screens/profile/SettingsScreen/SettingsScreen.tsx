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
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './SettingsScreen.styles';
import { NavigationProps } from '../../../types';
import { colors } from '../../../constants';
import backarrow from '../../../assets/icons/backarrow.png'

const SettingsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [dailyLimit, setDailyLimit] = useState(0);
  const [weeklyLimit, setWeeklyLimit] = useState(0);
  const [monthlyLimit, setMonthlyLimit] = useState(0);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState('');
  const [tempLimit, setTempLimit] = useState('');

  const handleSpendingLimits = () => {
    Alert.alert(
      'Spending Limits',
      'Set daily, weekly, or monthly spending limits to control gaming expenses.',
      [
        { text: 'Set Daily Limit', onPress: () => setShowLimitModal('daily') },
        { text: 'Set Weekly Limit', onPress: () => setShowLimitModal('weekly') },
        { text: 'Set Monthly Limit', onPress: () => setShowLimitModal('monthly') },
        { text: 'Cancel', style: 'cancel' },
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
        { text: 'Cancel', style: 'cancel' },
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
          title: 'Spending Limits',
          subtitle: 'Set daily, weekly, or monthly limits',
          type: 'action',
          onPress: handleSpendingLimits,
          accessibilityLabel: 'Set spending limits',
        },
        {
          title: 'Daily Limit',
          subtitle: dailyLimit > 0 ? `Daily limit: ₹${dailyLimit}` : 'No daily limit set',
          type: 'switch',
          value: dailyLimit > 0,
          onToggle: (newValue: boolean) => {
            if (newValue) {
              setShowLimitModal('daily');
            } else {
              setDailyLimit(0);
            }
          },
          accessibilityLabel: 'Toggle daily spending limit',
        },
        {
          title: 'Weekly Limit',
          subtitle: weeklyLimit > 0 ? `Weekly limit: ₹${weeklyLimit}` : 'No weekly limit set',
          type: 'switch',
          value: weeklyLimit > 0,
          onToggle: (newValue: boolean) => {
            if (newValue) {
              setShowLimitModal('weekly');
            } else {
              setWeeklyLimit(0);
            }
          },
          accessibilityLabel: 'Toggle weekly spending limit',
        },
        {
          title: 'Monthly Limit',
          subtitle: monthlyLimit > 0 ? `Monthly limit: ₹${monthlyLimit}` : 'No monthly limit set',
          type: 'switch',
          value: monthlyLimit > 0,
          onToggle: (newValue: boolean) => {
            if (newValue) {
              setShowLimitModal('monthly');
            } else {
              setMonthlyLimit(0);
            }
          },
          accessibilityLabel: 'Toggle monthly spending limit',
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
              'National Gambling Helpline: 1800-XXX-XXXX\nOnline Support: www.gamblingaddiction.org'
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
          onPress: () => Alert.alert('Change Password', 'Password change feature coming soon'),
          accessibilityLabel: 'Change password',
        },
        {
          title: 'Two-Factor Authentication',
          subtitle: 'Add extra security to your account',
          type: 'action',
          onPress: () => Alert.alert('2FA', 'Two-factor authentication setup coming soon'),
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
          onPress: () =>
            Alert.alert(
              'Delete Account',
              'This action cannot be undone. All your data will be permanently deleted.',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive' },
              ]
            ),
          accessibilityLabel: 'Delete account',
        },
      ],
    },
  ];

  const renderSettingItem = (item: any, index: number, isLast: boolean) => {
    return (
      <TouchableOpacity
        key={index}
        style={[styles.settingItem, isLast && styles.lastSettingItem]}
        onPress={item.onPress}
        disabled={item.type === 'switch'}
        accessible={true}
        accessibilityLabel={item.accessibilityLabel}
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
              trackColor={{ false: '#767577', true: '#D70F2F' }}
              thumbColor={item.value ? '#fff' : '#f4f3f4'}
              accessibilityLabel={item.accessibilityLabel}
            />
          ) : (
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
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
          accessible={true}
          accessibilityLabel="Go back"
        >
           <Image source={backarrow}/>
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

      <Modal visible={!!showLimitModal} transparent={true} animationType="fade">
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
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalConfirmButton]}
                onPress={() => {
                  const amount = parseInt(tempLimit) || 0;
                  if (amount < 0) {
                    Alert.alert('Invalid Amount', 'Please enter a valid amount.');
                    return;
                  }
                  if (showLimitModal === 'daily') {
                    setDailyLimit(amount);
                  } else if (showLimitModal === 'weekly') {
                    setWeeklyLimit(amount);
                  } else if (showLimitModal === 'monthly') {
                    setMonthlyLimit(amount);
                  }
                  setShowLimitModal('');
                  setTempLimit('');
                }}
                accessible={true}
                accessibilityLabel="Confirm spending limit"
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