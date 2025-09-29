// src/screens/wallet/PaymentSuccessScreen/PaymentSuccessScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { styles } from './PaymentSuccessScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface PaymentSuccessScreenProps extends NavigationProps {
  route?: {
    params?: {
      amount?: string;
      userName?: string;
      userPhone?: string;
    };
  };
}

const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = ({ navigation, route }) => {
  const amount = route?.params?.amount || '0';
  const userName = route?.params?.userName || 'Karan';
  const userPhone = route?.params?.userPhone || '+91 9645672467';

  const handleOK = () => {
    // Navigate back to the main funds screen
    navigation.navigate('MainTabs', { screen: 'Funds' });
  };

  const handleClose = () => {
    // Navigate back to previous screen
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="rgba(0,0,0,0.5)" barStyle="light-content" translucent />

      {/* Overlay Background */}
      <View style={styles.overlay}>
        {/* Header Area */}
        <View style={styles.headerArea}>
          <TouchableOpacity style={styles.backButton} onPress={handleClose}>
             <Image source={backarrow} style={styles.backIcon}/>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ADD FUND</Text>
        </View>

        {/* User Info Area */}
        <View style={styles.userInfoArea}>
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userPhone}>{userPhone}</Text>
          <Text style={styles.balanceText}>₹0.0</Text>
        </View>

        {/* Success Modal */}
        <View style={styles.successModal}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          <View style={styles.successContent}>
            <View style={styles.checkmarkContainer}>
              <Text style={styles.checkmark}>✓</Text>
            </View>

            <Text style={styles.successTitle}>Payment Successful</Text>

            <View style={styles.buttonContainer}>
              <Button
                title="OK"
                onPress={handleOK}
                variant="primary"
                size="large"
              />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PaymentSuccessScreen;