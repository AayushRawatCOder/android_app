// src/screens/wallet/WithdrawPolicyScreen/WithdrawPolicyScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './WithdrawPolicyScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

const WithdrawPolicyScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const handleAccept = () => {
    navigation.navigate('Withdraw');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>WITHDRAW FUND</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Karan</Text>
          <Text style={styles.userBalance}>₹1000000.0</Text>
        </View>

        <View style={styles.policyContainer}>
          <View style={styles.policyHeader}>
            <Text style={styles.policyTitle}>Withdrawal Policy</Text>
          </View>

          <View style={styles.policyContent}>
            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>Minimum Withdraw is 500/RS</Text>
            </View>

            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>Maximum Withdraw is 25 Lakhs Per Day</Text>
            </View>

            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>
                Per day you can send a withdrawal request of maximum 25 Lakh Automatic
              </Text>
            </View>

            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>Unlimited Request Accepted Per Day</Text>
            </View>

            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>
                Withdraw Request Timing 10:00 AM to 12:00 PM
              </Text>
            </View>

            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>
                Process Time Minimum 1 Hour Maximum Upto 72 Hours. Depending On Bank Server.
              </Text>
            </View>

            <View style={styles.policyItem}>
              <Text style={styles.bulletPoint}>→</Text>
              <Text style={styles.policyText}>Withdraw is Available on All 7 Days of Week</Text>
            </View>
          </View>

          <View style={styles.acceptButton}>
            <Button
              title="Accept"
              onPress={handleAccept}
              variant="primary"
              size="large"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WithdrawPolicyScreen;