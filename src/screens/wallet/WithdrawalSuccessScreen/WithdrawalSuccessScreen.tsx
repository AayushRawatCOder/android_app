// src/screens/wallet/WithdrawalSuccessScreen/WithdrawalSuccessScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './WithdrawalSuccessScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface WithdrawalSuccessScreenProps extends NavigationProps {
  route?: {
    params?: {
      amount?: string;
      userName?: string;
      userBalance?: number;
    };
  };
}

const WithdrawalSuccessScreen: React.FC<WithdrawalSuccessScreenProps> = ({
  navigation,
  route
}) => {
  const amount = route?.params?.amount || '0';
  const userName = route?.params?.userName || '@Karan';
  const userBalance = route?.params?.userBalance || 0;

  const handleOK = () => {
    // Navigate back to wallet or main screen
    navigation.navigate('MainTabs', { screen: 'Funds' });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>ADD FUND</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userBalance}>₹{userBalance.toFixed(1)}</Text>
        </View>

        <View style={styles.successContainer}>
          <View style={styles.iconContainer}>
            <View style={styles.successIcon}>
              <Text style={styles.checkIcon}>✓</Text>
            </View>
          </View>

          <Text style={styles.successTitle}>Best Of Luck!</Text>
          <Text style={styles.successSubtitle}>Withdrawal Requested Successfully</Text>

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
    </SafeAreaView>
  );
};

export default WithdrawalSuccessScreen;