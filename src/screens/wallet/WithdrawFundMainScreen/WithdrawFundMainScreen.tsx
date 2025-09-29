import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { styles } from './WithdrawFundMainScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import WalletIcon from '../../../assets/icons/icon _wallet_.png';
import historyIcon from '../../../assets/icons/history.png';
import EditIcon from '../../../assets/icons/square-edit-outline.png';
import PersonIcon from '../../../assets/icons/person.fill (1).png';
import BankIcon from '../../../assets/icons/Bank--Streamline-Plump.png';
import backarrow from '../../../assets/icons/backarrow.png';
import statusIcon from '../../../assets/icons/Animation - 1751111872968 (1) 1.png';
import ModelBankIcon from '../../../assets/icons/Vector (5).png';

const WithdrawFundMainScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [modalVisible, setModalVisible] = useState(true);
  const [processingModalVisible, setProcessingModalVisible] = useState(false);
  const [failedModalVisible, setFailedModalVisible] = useState(false);
  const [successfulModalVisible, setSuccessfulModalVisible] = useState(false);
  const [bestOfLuckModalVisible, setBestOfLuckModalVisible] = useState(false);
  const [noBankModalVisible, setNoBankModalVisible] = useState(false);

  const userBalance = 1000.0;
  const userName = '@Karan';
  const userPhone = '+91 8645672467';
  const bankName = 'INDIA POST PAYMENT BANK';
  const accountNumber = '031810099799';
  const ifscCode = 'IPOS0000001';
  const hasBank = true;

  const handleWithdrawFund = useCallback(() => {
    if (!hasBank) {
      setNoBankModalVisible(true);
      return;
    }
    if (!amount || parseInt(amount, 10) < 500) {
      Alert.alert('Error', 'Minimum withdrawal amount is ₹500');
      return;
    }
    if (parseInt(amount, 10) > userBalance) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }
    setProcessingModalVisible(true);
    setTimeout(() => {
      setProcessingModalVisible(false);
      setSuccessfulModalVisible(true);
    }, 2000);
    setTimeout(() => {
      setSuccessfulModalVisible(false);
      setBestOfLuckModalVisible(true);
    }, 4000);
  }, [amount, hasBank]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleEditBank = useCallback(() => {
    Alert.alert('Edit Bank', 'Navigate to edit bank screen');
  }, []);

  const handleAcceptPolicy = useCallback(() => {
    setModalVisible(false);
  }, []);

  const handleHistory = useCallback(() => {
    console.log('Transaction history');
  }, []);

  const handleModalClose = useCallback((setter) => {
    setter(false);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Modal
        animationType="fade"
        transparent
        visible={modalVisible}
        onRequestClose={handleAcceptPolicy}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Withdrawal Policy</Text>
            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Minimum Withdraw is 500/RS
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Maximum Withdraw is 25 Lakhs Per Day
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Per day you can send a withdrawal request of maximum 25 Lakh Automatic
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Unlimited Request Accepted Per Day
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Withdraw Request Timing 10:00 AM to 12:00 PM
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Process Time Minimum 1 Hour Maximum Upto 72 Hours. Depending On Bank Server.
                </Text>
              </View>
              <View style={styles.policyItem}>
                <Text style={styles.policyIcon}>👉</Text>
                <Text style={styles.policyText}>
                  Withdraw is Available on All 7 Days of Week
                </Text>
              </View>
            </ScrollView>
            <TouchableOpacity style={styles.modalButton} onPress={handleAcceptPolicy}>
              <Text style={styles.modalButtonText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent
        visible={processingModalVisible}
        onRequestClose={() => handleModalClose(setProcessingModalVisible)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ActivityIndicator style={styles.modalIcon} size="large" color="#090909ff" />
            <Text style={styles.modalMessage}>Payment Processing</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => handleModalClose(setProcessingModalVisible)}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent
        visible={failedModalVisible}
        onRequestClose={() => handleModalClose(setFailedModalVisible)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalIcon}>❌</Text>
            <Text style={styles.modalMessage}>Payment Failed</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => handleModalClose(setFailedModalVisible)}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent
        visible={successfulModalVisible}
        onRequestClose={() => handleModalClose(setSuccessfulModalVisible)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalIcon}>✅</Text>
            <Text style={styles.modalMessage}>Payment Successful</Text>
            <Text style={styles.modalDetail}>Amount: ₹{amount || 'N/A'}</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => handleModalClose(setSuccessfulModalVisible)}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent
        visible={bestOfLuckModalVisible}
        onRequestClose={() => handleModalClose(setBestOfLuckModalVisible)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalIcon}>✅</Text>
            <Text style={styles.modalMessage}>Best Of Luck!{"\n"}Withdrawal Requested Successfully</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => handleModalClose(setBestOfLuckModalVisible)}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent
        visible={noBankModalVisible}
        onRequestClose={() => handleModalClose(setNoBankModalVisible)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.bankmodalIcon}>
    <Image source={ModelBankIcon} style={[styles.bankmodalIconImg, {tintColor: '#FFFFFF'}]} />
</View>
            <Text style={styles.modalMessage}>You have to add the bank first before withdrawing fund!</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => handleModalClose(setNoBankModalVisible)}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.headerTitle}>WITHDRAW FUND</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.historyButton} onPress={handleHistory}>
          <Image source={historyIcon} style={styles.historyButtonText} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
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

        <View style={styles.bankSection}>
          <View style={styles.bankHeader}>
            <View style={styles.bankIcon}>
              <Image source={BankIcon} style={styles.bankmodalIconImg} />
            </View>
            <View style={styles.bankDetails}>
              <Text style={styles.bankName}>{bankName}</Text>
            </View>
            <TouchableOpacity style={styles.editIcon} onPress={handleEditBank}>
              <Image source={EditIcon} style={styles.editIconText} />
            </TouchableOpacity>
          </View>

          <View style={styles.mergedContainer}>
            <View style={styles.bankAccountRow}>
              <View style={styles.bankAccountColumn}>
                <Text style={styles.accountLabel}>Account Number</Text>
                <Text style={styles.accountNumber}>{accountNumber}</Text>
              </View>
              <View style={styles.bankAccountColumn}>
                <Text style={styles.ifscLabel}>IFSC Code</Text>
                <Text style={styles.ifscCode}>{ifscCode}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.amountInputContainer}>
              <View style={styles.rupeeContainer}>
                <Text style={styles.rupeeSymbol}>₹</Text>
              </View>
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