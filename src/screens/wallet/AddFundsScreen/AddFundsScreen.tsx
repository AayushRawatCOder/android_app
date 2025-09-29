import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
  Image,
} from 'react-native';
import { styles } from './AddFundsScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
import historyIcon from '../../../assets/icons/history.png';
import PersonIcon from '../../../assets/icons/person.fill (1).png';
import backarrow from '../../../assets/icons/backarrow.png'

const AddFundsScreen: React.FC<NavigationProps> = ({ navigation,}) => {
  const [selectedAmount, setSelectedAmount] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [loading, setLoading] = useState(false);

    const userBalance = 1000.0;
  const userName = '@Karan';
  const userPhone = '+91 8645672467';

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

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('PaymentSuccess', {
        amount: amount,
        userName: 'Karan',
        userPhone: '+91 8645672467',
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

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.headerTitle}>ADD FUND</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.historyButton} onPress={handleHistory}>
          <Image source={historyIcon} style={styles.historyButtonText} />
        </TouchableOpacity>
      </View>

<View style={styles.userInfo}>
          <View style={styles.userDetails}>
            <View style={styles.userAvatar}>
              <Image source={PersonIcon} style={styles.illusImage} />
            </View>
            <View style={styles.userTextContainer}>
              <Text style={styles.userName}>{userName}</Text>
              <Text style={styles.userPhone}>{userPhone}</Text>
            </View>
          </View>
          <View style={styles.balanceContainer}>
            <View style={styles.walletIconContainer}>
              <Image source={WalletIcon} style={styles.illusImage} />
            </View>
            <Text style={styles.balanceText}>₹{userBalance}</Text>
          </View>
        </View>

      <View style={styles.content}>
        <View style={styles.amountGrid}>
          {quickAmounts.map(amount => (
            <TouchableOpacity
              key={amount.value}
              style={[
                styles.amountButton,
                selectedAmount === amount.value && styles.selectedAmountButton,
              ]}
              onPress={() => handleAmountSelect(amount.value)}
            >
              <Text
                style={[
                  styles.amountButtonText,
                  selectedAmount === amount.value &&
                    styles.selectedAmountButtonText,
                ]}
              >
                {amount.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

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
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="ADD CASH"
          onPress={handleAddCash}
          loading={loading}
          variant="primary"
          size="large"
        />
      </View>
    </SafeAreaView>
  );
};

export default AddFundsScreen;