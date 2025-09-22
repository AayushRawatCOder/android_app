// src/screens/wallet/WithdrawFundMainScreen/WithdrawFundMainScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { styles } from './WithdrawFundMainScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const WithdrawFundMainScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [amount, setAmount] = useState('');

  const userBalance = 1000;
  const userName = '@Karan';
  const userPhone = '9196457467';

  const handleWithdrawFund = () => {
    if (!amount || parseInt(amount) < 500) {
      Alert.alert('Error', 'Minimum withdrawal amount is ₹500');
      return;
    }

    if (parseInt(amount) > userBalance) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    // Navigate to withdrawal success or processing
    navigation.navigate('WithdrawalSuccess', {
      amount: amount,
      userName: userName,
      userBalance: userBalance
    });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleRefresh = () => {
    // Refresh logic here
    Alert.alert('Refreshed', 'Data refreshed successfully!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>WITHDRAW FUND</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
          <Text style={styles.refreshIcon}>⟲</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.userInfo}>
          <View style={styles.userDetails}>
            <View style={styles.userIcon}>
              <Text style={styles.userIconText}>👤</Text>
            </View>
            <Text style={styles.userName}>{userName}</Text>
            <Text style={styles.userPhone}>{userPhone}</Text>
          </View>
          <Text style={styles.userBalance}>₹{userBalance.toFixed(1)}</Text>
        </View>

        <View style={styles.bankSection}>
          <View style={styles.bankHeader}>
            <View style={styles.bankIcon}>
              <Text style={styles.bankIconText}>🏦</Text>
            </View>
            <View style={styles.bankDetails}>
              <Text style={styles.bankName}>INDIA POST PAYMENT BANK</Text>
              <View style={styles.bankAccountRow}>
                <Text style={styles.accountLabel}>Account Number</Text>
                <Text style={styles.ifscLabel}>IFSC Code</Text>
              </View>
              <View style={styles.bankAccountRow}>
                <Text style={styles.accountNumber}>031810099799</Text>
                <Text style={styles.ifscCode}>IPOS0000001</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editIcon}>
              <Text style={styles.editIconText}>✏️</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.amountSection}>
          <View style={styles.amountInputContainer}>
            <Text style={styles.rupeeSymbol}>₹</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="Enter Amount"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <View style={styles.withdrawButton}>
          <Button
            title="WITHDRAW FUND"
            onPress={handleWithdrawFund}
            variant="primary"
            size="large"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WithdrawFundMainScreen;