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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';

interface BankAccount {
  id: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  dateAdded: string;
  status: 'active' | 'verified';
  isVerified: boolean;
}

const SelectBankAccountScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedBankId, setSelectedBankId] = useState<string>('1');
  const insets = useSafeAreaInsets();

  const bankAccounts: BankAccount[] = [
    {
      id: '1',
      accountHolderName: 'Karan singh',
      accountNumber: '031810099799',
      bankName: 'INDIA POST PAYMENT BANK',
      ifscCode: 'IPOS0000001',
      dateAdded: '19/06/2025 [ 11:18:10 PM ]',
      status: 'active',
      isVerified: true,
    },
    {
      id: '2',
      accountHolderName: 'Karan singh',
      accountNumber: '031810099799',
      bankName: 'INDIA POST PAYMENT BANK',
      ifscCode: 'IPOS0000001',
      dateAdded: '19/06/2025 [ 11:18:10 PM ]',
      status: 'verified',
      isVerified: true,
    },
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon} />
          <Text style={styles.backText}>ADD BANK</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: Math.max(100, insets.bottom + 80) }}
        showsVerticalScrollIndicator={false}
      >
        {bankAccounts.map((bank) => (
          <View key={bank.id} style={styles.bankCard}>
            <View style={styles.cardHeader}>
              <TouchableOpacity
                style={styles.radioButton}
                onPress={() => handleSelectBank(bank.id)}
              >
                <View
                  style={[
                    styles.radioOuter,
                    selectedBankId === bank.id && styles.radioOuterSelected,
                  ]}
                >
                  {selectedBankId === bank.id && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>

              {bank.isVerified && (
                <View
                  style={[
                    styles.statusBadge,
                    bank.status === 'active' ? styles.activeBadge : styles.verifiedBadge,
                  ]}
                >
                  <View
                    style={[
                      styles.badgeIcon,
                      {
                        backgroundColor: bank.status === 'active' ? '#4CAF50' : '#FFC107',
                      },
                    ]}
                  >
                    <Text style={styles.badgeIconText}>✓</Text>
                  </View>
                  <Text
                    style={[
                      styles.badgeText,
                      {
                        color: bank.status === 'active' ? '#4CAF50' : '#FFC107',
                      },
                    ]}
                  >
                    {bank.status === 'active' ? 'ACTIVE' : 'VERIFIED'}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.dividerDashed} />

            <View style={styles.dateContainer}>
              <Text style={styles.dateText}>{bank.dateAdded}</Text>
            </View>

            <View style={styles.dividerDashed} />

            <View style={styles.bankDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Account Holder Name</Text>
                <Text style={styles.detailValue}>{bank.accountHolderName}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Account Number</Text>
                <Text style={styles.detailValue}>{bank.accountNumber}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Bank Name :</Text>
                <Text style={styles.detailValue}>{bank.bankName}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>IFSC Code</Text>
                <Text style={styles.detailValue}>{bank.ifscCode}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View
        style={[
          styles.bottomButtonContainer,
          { paddingBottom: Math.max(20, insets.bottom + 10) },
        ]}
      >
        <TouchableOpacity style={styles.addBankButton} onPress={handleAddBank}>
          <Text style={styles.addBankButtonText}>ADD BANK</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SelectBankAccountScreen;