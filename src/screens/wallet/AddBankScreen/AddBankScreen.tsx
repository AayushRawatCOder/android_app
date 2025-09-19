// src/screens/wallet/AddBankScreen/AddBankScreen.tsx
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
import { styles } from './AddBankScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const AddBankScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');

  const handleAddBank = () => {
    // Validation
    if (!accountHolderName.trim()) {
      Alert.alert('Error', 'Please enter account holder name');
      return;
    }

    if (!accountNumber.trim() || accountNumber.length < 8) {
      Alert.alert('Error', 'Please enter a valid account number');
      return;
    }

    if (!ifscCode.trim() || ifscCode.length !== 11) {
      Alert.alert('Error', 'Please enter a valid IFSC code (11 characters)');
      return;
    }

    // Success flow
    Alert.alert(
      'Success',
      'Bank account added successfully!',
      [
        {
          text: 'OK',
          onPress: () => {
            navigation.goBack();
          }
        }
      ]
    );
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const isFormValid = accountHolderName.trim() &&
                     accountNumber.trim().length >= 8 &&
                     ifscCode.trim().length === 11;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>ADD BANK</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Account Holder Name</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Account Holder Name"
                value={accountHolderName}
                onChangeText={setAccountHolderName}
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Account Number</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>💳</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter account number"
                value={accountNumber}
                onChangeText={setAccountNumber}
                placeholderTextColor="#999"
                keyboardType="numeric"
                maxLength={20}
              />
            </View>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>IFSC Code</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🏛️</Text>
              <TextInput
                style={styles.textInput}
                placeholder="IFSC Code"
                value={ifscCode}
                onChangeText={setIfscCode}
                placeholderTextColor="#999"
                autoCapitalize="characters"
                maxLength={11}
              />
            </View>
          </View>

          <View style={styles.noteContainer}>
            <Text style={styles.noteText}>
              Note: Please ensure all bank details are correct.
              Incorrect details may cause withdrawal delays.
            </Text>
          </View>

          <View style={styles.addBankButton}>
            <Button
              title="ADD BANK"
              onPress={handleAddBank}
              variant="primary"
              size="large"
              disabled={!isFormValid}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddBankScreen;