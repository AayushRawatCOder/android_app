// src/screens/wallet/WithdrawScreen/WithdrawScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { styles } from './WithdrawScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

const WithdrawScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  const availableBalance = 1250;
  const bankAccounts = [
    { id: 1, name: 'SBI - ****4567', verified: true },
    { id: 2, name: 'HDFC - ****8901', verified: true },
  ];

  const handleWithdraw = () => {
    if (!amount || parseInt(amount) < 100) {
      Alert.alert('Error', 'Minimum withdrawal amount is ₹100');
      return;
    }

    if (parseInt(amount) > availableBalance) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    if (!selectedBank) {
      Alert.alert('Error', 'Please select a bank account');
      return;
    }

    Alert.alert(
      'Withdraw Funds',
      `Withdraw ₹${amount} to your selected bank account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Proceed',
          onPress: () => {
            Alert.alert('Success', 'Withdrawal request submitted successfully!');
            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backButtonText}>Withdraw</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>₹ {availableBalance.toFixed(2)}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Withdrawal Amount</Text>
          <TextInput
            style={styles.amountInput}
            placeholder="Enter amount (Min ₹100)"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <Text style={styles.noteText}>Processing fee: ₹0 (Free)</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Bank Account</Text>
          {bankAccounts.map((bank) => (
            <TouchableOpacity
              key={bank.id}
              style={[
                styles.bankCard,
                selectedBank === bank.id.toString() && styles.selectedBank,
              ]}
              onPress={() => setSelectedBank(bank.id.toString())}
            >
              <Text style={styles.bankName}>{bank.name}</Text>
              <Text style={styles.verifiedText}>✓ Verified</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.addBankButton}>
            <Text style={styles.addBankText}>+ Add New Bank Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Withdrawal Information</Text>
          <Text style={styles.infoText}>• Processing time: 24-48 hours</Text>
          <Text style={styles.infoText}>• Minimum amount: ₹100</Text>
          <Text style={styles.infoText}>• No processing fee</Text>
          <Text style={styles.infoText}>• Funds will be transferred to your selected bank account</Text>
        </View>

        <View style={styles.withdrawButton}>
          <Button
            title={`WITHDRAW ₹${amount || '0'}`}
            onPress={handleWithdraw}
            variant="primary"
            size="large"
            disabled={!amount || !selectedBank}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WithdrawScreen;