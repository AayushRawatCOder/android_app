// src/screens/wallet/AddFundsScreen/AddFundsScreen.tsx - Fixed syntax errors
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
} from 'react-native';
import { styles } from './AddFundsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const AddFundsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedAmount, setSelectedAmount] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const quickAmounts = [
    { label: '₹500', value: '500' },
    { label: '₹800', value: '800' },
    { label: '₹1000', value: '1000' },
    { label: '₹2000', value: '2000' },
    { label: '₹5000', value: '5000' },
    { label: '₹10000', value: '10000' },
  ];

  const handleAmountSelect = (amount: string) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (amount: string) => {
    setCustomAmount(amount);
    setSelectedAmount('');
  };

  const handleAddCash = () => {
    const amount = customAmount || selectedAmount;

    if (!amount) {
      Alert.alert('Error', 'Please select or enter an amount');
      return;
    }

    const numAmount = parseInt(amount);
    if (numAmount < 100) {
      Alert.alert('Error', 'Minimum amount is ₹100');
      return;
    }

    if (numAmount > 50000) {
      Alert.alert('Error', 'Maximum amount is ₹50,000');
      return;
    }

    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      // Navigate to success screen
      navigation.navigate('PaymentSuccess', {
        amount: amount,
        userName: 'Karan',
        userPhone: '+91 8645672467'
      });
    }, 2000);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleHistory = () => {
    console.log('Transaction history');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#D70F2F" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ADD FUND</Text>
        <TouchableOpacity style={styles.historyButton} onPress={handleHistory}>
          <Text style={styles.historyButtonText}>⟲</Text>
        </TouchableOpacity>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <View style={styles.userDetails}>
          <View style={styles.userAvatar}>
            <Text style={styles.userAvatarText}>👤</Text>
          </View>
          <View style={styles.userTextContainer}>
            <Text style={styles.userName}>@Karan</Text>
            <Text style={styles.userPhone}>+91 8645672467</Text>
          </View>
        </View>
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceIcon}>₹</Text>
          <Text style={styles.balanceText}>1000.0</Text>
        </View>
      </View>

      {/* Amount Selection */}
      <View style={styles.content}>
        <View style={styles.amountGrid}>
          {quickAmounts.map((amount) => (
            <TouchableOpacity
              key={amount.value}
              style={[
                styles.amountButton,
                selectedAmount === amount.value && styles.selectedAmountButton
              ]}
              onPress={() => handleAmountSelect(amount.value)}
            >
              <Text style={[
                styles.amountButtonText,
                selectedAmount === amount.value && styles.selectedAmountButtonText
              ]}>
                {amount.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Custom Amount Input */}
        <View style={styles.customAmountContainer}>
          <View style={styles.customAmountInput}>
            <Text style={styles.rupeeSymbol}>₹</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="Enter Amount"
              value={customAmount}
              onChangeText={handleCustomAmountChange}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Add Cash Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="ADD CASH"
            onPress={handleAddCash}
            loading={loading}
            variant="primary"
            size="large"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AddFundsScreen;