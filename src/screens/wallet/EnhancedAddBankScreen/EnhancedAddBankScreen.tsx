// src/screens/wallet/EnhancedAddBankScreen/EnhancedAddBankScreen.tsx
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
import { styles } from './EnhancedAddBankScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import personicon from '../../../assets/icons/Vector (3).png'
import creditcardicon from '../../../assets/icons/creditcard.fill.png'
import bankicon from '../../../assets/icons/bank.png'
import backarrow from '../../../assets/icons/backarrow.png'

const EnhancedAddBankScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [bankName, setBankName] = useState('');
  const [branchName, setBranchName] = useState('');
  const [bankState, setBankState] = useState('');
  const [bankCity, setBankCity] = useState('');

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

    if (!bankName.trim()) {
      Alert.alert('Error', 'Please enter bank name');
      return;
    }

    if (!branchName.trim()) {
      Alert.alert('Error', 'Please enter branch name');
      return;
    }

    if (!bankState.trim()) {
      Alert.alert('Error', 'Please enter bank state');
      return;
    }

    if (!bankCity.trim()) {
      Alert.alert('Error', 'Please enter bank city');
      return;
    }

    // Navigate to success modal
    navigation.navigate('BankAddedSuccess');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const isFormValid = accountHolderName.trim() &&
                     accountNumber.trim().length >= 8 &&
                     ifscCode.trim().length === 11 &&
                     bankName.trim() &&
                     branchName.trim() &&
                     bankState.trim() &&
                     bankCity.trim();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>ADD BANK</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Account Holder Name</Text>
            <View style={styles.inputContainer}>
              <Image source={personicon} style={styles.inputIcon}/>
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
              <Image source={creditcardicon} style={styles.inputIcon}/>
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
              <Image source={bankicon} style={styles.inputIcon}/>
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

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Bank Name</Text>
            <View style={styles.inputContainer}>
              <Image source={bankicon} style={styles.inputIcon}/>
              <TextInput
                style={styles.textInput}
                placeholder="Bank Name"
                value={bankName}
                onChangeText={setBankName}
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Branch Name</Text>
            <View style={styles.inputContainer}>
              <Image source={bankicon} style={styles.inputIcon}/>
              <TextInput
                style={styles.textInput}
                placeholder="Branch Name"
                value={branchName}
                onChangeText={setBranchName}
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Bank State</Text>
            <View style={styles.inputContainer}>
              <Image source={bankicon} style={styles.inputIcon}/>
              <TextInput
                style={styles.textInput}
                placeholder="Bank State"
                value={bankState}
                onChangeText={setBankState}
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Bank City</Text>
            <View style={styles.inputContainer}>
              <Image source={bankicon} style={styles.inputIcon}/>
              <TextInput
                style={styles.textInput}
                placeholder="Bank City"
                value={bankCity}
                onChangeText={setBankCity}
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
            </View>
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

export default EnhancedAddBankScreen;