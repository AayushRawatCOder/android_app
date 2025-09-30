import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, Image, ImageSourcePropType } from 'react-native';
import { styles } from './WalletScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedSidebar from '../../profile/SidebarMenuScreen/AnimatedSidebar';
import SidebarMenuScreen from '../../profile/SidebarMenuScreen';
import appsIcon from '../../../assets/icons/fi-rr-apps.png';
import generalWalletIcon from '../../../assets/icons/icon _wallet_.png';
import bankStreamlineIcon from '../../../assets/icons/Bank--Streamline-Plump.png';
import cardReceiveIcon from '../../../assets/icons/card-receive.png';
import cardSendIcon from '../../../assets/icons/card-send.png';
import descriptionIcon from '../../../assets/icons/Description.png';
import receiveMoneyCardIcon from '../../../assets/icons/Receive-Money-To-Card-Transfer--Streamline-Plump.png';
import sendMoneyCardIcon from '../../../assets/icons/Send-Money-From-Card-Transfer--Streamline-Plump.png';

interface WalletOption {
    id: string;
    title: string;
    subtitle: string;
    icon: ImageSourcePropType;
    backgroundColor: string;
    onPress: () => void;
}

const WalletScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const walletOptions: WalletOption[] = [
    {
      id: 'addFunds',
      title: 'Add Funds',
      subtitle: 'Add money to your wallet instantly and securely',
      icon: cardReceiveIcon,
      backgroundColor: '#D2042D',
      onPress: () => navigation.navigate('AddFunds'),
    },
    {
      id: 'withdrawFunds',
      title: 'Withdraw Funds',
      subtitle: 'Withdraw your balance to your bank account',
      icon: cardSendIcon,
      backgroundColor: '#D2042D',
      onPress: () => handleWithdrawFunds(),
    },
    {
      id: 'addBankDetails',
      title: 'Add Bank Details',
      subtitle: 'Add your bank account to enable withdrawals',
      icon: bankStreamlineIcon,
      backgroundColor: '#D2042D',
      onPress: () => handleAddBankDetails(),
    },
    {
      id: 'bankDetailsHistory',
      title: 'Bank Details History',
      subtitle: 'View and manage your previously added bank accounts',
      icon: descriptionIcon,
      backgroundColor: '#D2042D',
      onPress: () => handleBankHistory(),
    },
    {
      id: 'depositHistory',
      title: 'Deposit History',
      subtitle: 'Track all your past fund additions in one place',
      icon: receiveMoneyCardIcon,
      backgroundColor: '#D2042D',
      onPress: () => handleDepositHistory(),
    },
    {
      id: 'withdrawHistory',
      title: 'Withdraw History',
      subtitle: 'Check the complete record of your withdrawals',
      icon: sendMoneyCardIcon,
      backgroundColor: '#D2042D',
      onPress: () => handleWithdrawHistory(),
    },
  ];

  const handleWithdrawFunds = () => {
    navigation.navigate('WithdrawFundMainScreen');
  };

  const handleAddBankDetails = () => {
    navigation.navigate('SelectBankAccount');
  };

  const handleBankHistory = () => {
    const hasBankHistory = true;
    if (hasBankHistory) {
      navigation.navigate('BankDetailsHistory');
    } else {
      navigation.navigate('EmptyBankHistory');
    }
  };

  const handleDepositHistory = () => {
    const hasDepositHistory = true;
    if (hasDepositHistory) {
      navigation.navigate('DepositHistory');
    } else {
      navigation.navigate('EmptyDepositHistory');
    }
  };

  const handleWithdrawHistory = () => {
    const hasWithdrawalHistory = true;
    if (hasWithdrawalHistory) {
      navigation.navigate('WithdrawalHistory');
    } else {
      navigation.navigate('EmptyWithdrawalHistory');
    }
  };

  const renderWalletOption = (option: WalletOption) => (
    <TouchableOpacity
      key={option.id}
      style={styles.optionCard}
      onPress={option.onPress}
    >
      <View style={[styles.optionIcon, { backgroundColor: option.backgroundColor }]}>
        <Image source={option.icon} style={styles.optionImage} resizeMode="contain" />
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
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.headerIcon} onPress={handleMenuToggle}>
            <Image source={appsIcon} style={styles.illusImage} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Fund</Text>
        </View>
        <View style={styles.balanceContainer}>
          <Image source={generalWalletIcon} style={styles.illusImage2} />
          <Text style={styles.balanceIcon}>₹</Text>
          <Text style={styles.balanceText}>100.0</Text>
        </View>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.optionsContainer}>
          {walletOptions.map(renderWalletOption)}
        </View>
      </ScrollView>
      {isSidebarOpen && (
        <SidebarMenuScreen
          navigation={navigation}
          onClose={handleSidebarClose}
        />
      )}
      <AnimatedSidebar
        visible={isSidebarOpen}
        onClose={handleSidebarClose}
        navigation={navigation}
        widthPct={0.84}
        backdropOpacity={0.45}
      />
    </SafeAreaView>
  );
};

export default WalletScreen;