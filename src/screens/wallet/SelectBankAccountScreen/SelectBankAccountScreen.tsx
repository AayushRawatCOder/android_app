// src/screens/wallet/SelectBankAccountScreen/SelectBankAccountScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './SelectBankAccountScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface BankAccount {
  id: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  dateAdded: string;
  isActive: boolean;
  isVerified: boolean;
}

const SelectBankAccountScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedBankId, setSelectedBankId] = useState<string>('1');

  const bankAccounts: BankAccount[] = [
    {
      id: '1',
      accountHolderName: 'Karan singh',
      accountNumber: '031810099799',
      bankName: 'INDIA POST PAYMENT BANK',
      ifscCode: 'IPOS0000001',
      dateAdded: '19/06/2025 [ 11:18:10 PM ]',
      isActive: true,
      isVerified: false
    },
    {
      id: '2',
      accountHolderName: 'Karan singh',
      accountNumber: '031810099799',
      bankName: 'INDIA POST PAYMENT BANK',
      ifscCode: 'IPOS0000001',
      dateAdded: '19/06/2025 [ 11:18:10 PM ]',
      isActive: false,
      isVerified: true
    }
  ];

  const handleSelectBank = (bankId: string) => {
    setSelectedBankId(bankId);
  };

  const handleAddBank = () => {
    navigation.navigate('EnhancedAddBank');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleContinue = () => {
    // Navigate back with selected bank
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>ADD BANK</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.bankList}>
          {bankAccounts.map((bank) => (
            <TouchableOpacity
              key={bank.id}
              style={[
                styles.bankCard,
                selectedBankId === bank.id && styles.selectedBankCard
              ]}
              onPress={() => handleSelectBank(bank.id)}
            >
              <View style={styles.radioContainer}>
                <View style={[
                  styles.radioButton,
                  selectedBankId === bank.id && styles.radioButtonSelected
                ]}>
                  {selectedBankId === bank.id && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>

                {bank.isActive && (
                  <View style={styles.activeLabel}>
                    <Text style={styles.activeLabelText}>🟢 ACTIVE</Text>
                  </View>
                )}
              </View>

              <View style={styles.bankDetails}>
                <Text style={styles.dateText}>{bank.dateAdded}</Text>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Account Holder Name</Text>
                  <Text style={styles.detailLabel}>Account Number</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailValue}>{bank.accountHolderName}</Text>
                  <Text style={styles.detailValue}>{bank.accountNumber}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Bank Name :</Text>
                  <Text style={styles.detailLabel}>IFSC Code</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailValue}>{bank.bankName}</Text>
                  <Text style={styles.detailValue}>{bank.ifscCode}</Text>
                </View>
              </View>

              {bank.isVerified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>⚠️ VERIFIED</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.addBankButton}>
          <Button
            title="ADD BANK"
            onPress={handleAddBank}
            variant="primary"
            size="large"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SelectBankAccountScreen;