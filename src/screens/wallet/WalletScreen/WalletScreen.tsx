// src/screens/wallet/WalletScreen/WalletScreen.tsx - Integrated with all wallet screens
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { styles } from './WalletScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import appsIcon from '../../../assets/icons/fi-rr-apps.png';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';

const WalletScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const walletOptions = [
    {
      id: 'addFunds',
      title: 'Add Funds',
      subtitle: 'Add money to your wallet instantly and securely',
      icon: '💳',
      backgroundColor: '#D2042D',
      onPress: () => navigation.navigate('AddFunds'),
    },
    {
      id: 'withdrawFunds',
      title: 'Withdraw Funds',
      subtitle: 'Withdraw your balance to your bank account',
      icon: '💳',
      backgroundColor: '#D2042D',
      onPress: () => handleWithdrawFunds(),
    },
    {
      id: 'addBankDetails',
      title: 'Add Bank Details',
      subtitle: 'Add your bank account to enable withdrawals',
      icon: '🏦',
      backgroundColor: '#D2042D',
      onPress: () => handleAddBankDetails(),
    },
    {
      id: 'bankDetailsHistory',
      title: 'Bank Details History',
      subtitle: 'View and manage your previously added bank accounts',
      icon: '📋',
      backgroundColor: '#D2042D',
      onPress: () => handleBankHistory(),
    },
    {
      id: 'depositHistory',
      title: 'Deposit History',
      subtitle: 'Track all your past fund additions in one place',
      icon: '💰',
      backgroundColor: '#D2042D',
      onPress: () => handleDepositHistory(),
    },
    {
      id: 'withdrawHistory',
      title: 'Withdraw History',
      subtitle: 'Check the complete record of your withdrawals',
      icon: '💸',
      backgroundColor: '#D2042D',
      onPress: () => handleWithdrawHistory(),
    },
  ];

  const handleWithdrawFunds = () => {
    // Navigate to withdraw policy first
    navigation.navigate('WithdrawPolicyScreen');
  };

  const handleAddBankDetails = () => {
    // Navigate to enhanced add bank screen
    navigation.navigate('EnhancedAddBank');
  };

  const handleBankHistory = () => {
    // Check if there are bank details, show appropriate screen
    const hasBankHistory = true; // This would come from your app state/API

    if (hasBankHistory) {
      navigation.navigate('BankDetailsHistory');
    } else {
      navigation.navigate('EmptyBankHistory');
    }
  };

  const handleDepositHistory = () => {
    // Check if there are deposits, show appropriate screen
    const hasDepositHistory = true; // This would come from your app state/API

    if (hasDepositHistory) {
      navigation.navigate('DepositHistory');
    } else {
      navigation.navigate('EmptyDepositHistory');
    }
  };

  const handleWithdrawHistory = () => {
    // Check if there are withdrawals, show appropriate screen
    const hasWithdrawalHistory = true; // This would come from your app state/API

    if (hasWithdrawalHistory) {
      navigation.navigate('WithdrawalHistory');
    } else {
      navigation.navigate('EmptyWithdrawalHistory');
    }
  };

  const renderWalletOption = (option: any) => (
    <TouchableOpacity
      key={option.id}
      style={styles.optionCard}
      onPress={option.onPress}
    >
      <View style={[styles.optionIcon, { backgroundColor: option.backgroundColor }]}>
        <Text style={styles.optionIconText}>{option.icon}</Text>
      </View>
      <View style={styles.optionContent}>
        <Text style={styles.optionTitle}>{option.title}</Text>
        <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
      </View>
      <View style={styles.arrowContainer}>
              <Text style={styles.arrowIcon}>›</Text>
            </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#D2042D" barStyle="light-content" />

      {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <View style={styles.headerIcon}>
                  <Image source={appsIcon} style={styles.illusImage} />
                </View>
                <Text style={styles.headerTitle}>Fund</Text>
              </View>
              <View style={styles.balanceContainer}>
                <Image source={WalletIcon} style={styles.illusImage2} />
                <Text style={styles.balanceIcon}>₹</Text>
                <Text style={styles.balanceText}>100.0</Text>
              </View>
            </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.optionsContainer}>
          {walletOptions.map(renderWalletOption)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WalletScreen;