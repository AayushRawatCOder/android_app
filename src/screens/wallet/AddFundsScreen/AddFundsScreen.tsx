// src/screens/wallet/AddFundsScreen/AddFundsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { styles } from './AddFundsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const AddFundsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');

  const quickAmounts = [100, 500, 1000, 2000, 5000, 10000];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount.toString());
    setCustomAmount('');
  };

  const handleCustomAmountChange = (amount: string) => {
    setCustomAmount(amount);
    setSelectedAmount('');
  };

  const handleAddFunds = () => {
    const amount = selectedAmount || customAmount;

    if (!amount || parseInt(amount) < 100) {
      Alert.alert('Error', 'Minimum deposit amount is ₹100');
      return;
    }

    Alert.alert(
      'Add Funds',
      `Add ₹${amount} to your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Proceed',
          onPress: () => {
            Alert.alert('Success', 'Funds added successfully!');
            navigation.goBack();
          }
        }
      ]
    );
  };

  const getAmountToProcess = () => {
    return selectedAmount || customAmount;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Add Fund</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceAmount}>₹ 1,250.00</Text>
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.sectionTitle}>Select Amount</Text>
          <View style={styles.quickAmountsGrid}>
            {quickAmounts.map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.amountCard,
                  selectedAmount === amount.toString() && styles.selectedAmount,
                ]}
                onPress={() => handleAmountSelect(amount)}
              >
                <Text style={[
                  styles.amountText,
                  selectedAmount === amount.toString() && styles.selectedAmountText,
                ]}>
                  ₹{amount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.customInput}
            placeholder="Enter custom amount (Min ₹100)"
            value={customAmount}
            onChangeText={handleCustomAmountChange}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            Please add funds responsibly. Set spending limits and never add more than you can afford to lose.
          </Text>
        </View>

        <View style={styles.addFundsButton}>
          <Button
            title={`ADD ₹${getAmountToProcess() || '0'} TO WALLET`}
            onPress={handleAddFunds}
            variant="primary"
            size="large"
            disabled={!getAmountToProcess()}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddFundsScreen;