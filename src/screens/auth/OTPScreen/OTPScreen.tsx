// src/screens/auth/OTPScreen/OTPScreen.tsx - Individual digit boxes layout
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { styles } from './OTPScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const OTPScreen: React.FC<NavigationProps> = ({ navigation, route }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(20);
  const phone = route?.params?.phone || '';

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleVerifyOTP = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit OTP');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate('PersonalDetails');
    }, 2000);
  };

  const handleResendOTP = () => {
    if (timer === 0) {
      setTimer(20);
      setOtp(['', '', '', '', '', '']);
      Alert.alert('OTP Sent', 'A new OTP has been sent to your phone');
    }
  };

  const handleOtpChange = (value: string, index: number) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
    }
  };

  const renderOTPBoxes = () => {
    return otp.map((digit, index) => (
      <View key={index} style={styles.otpBox}>
        <Text style={styles.otpDigit}>{digit || '—'}</Text>
      </View>
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📱</Text>
          </View>
          <Text style={styles.title}>OTP VERIFICATION</Text>
          <Text style={styles.subtitle}>
            OTP has been Sent To Your Phone Number,{'\n'}
            Please enter it Below
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>ENTER THE 6 DIGIT CODE</Text>

          <View style={styles.otpContainer}>
            <View style={styles.otpRow}>
              {renderOTPBoxes()}
            </View>
            <TextInput
              style={styles.hiddenInput}
              value={otp.join('')}
              onChangeText={(text) => {
                const digits = text.split('').slice(0, 6);
                const newOtp = [...digits];
                while (newOtp.length < 6) {
                  newOtp.push('');
                }
                setOtp(newOtp);
              }}
              keyboardType="numeric"
              maxLength={6}
              autoFocus
            />
          </View>

          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>
              Didn't receive the code?
            </Text>
            <TouchableOpacity
              onPress={handleResendOTP}
              disabled={timer > 0}
            >
              <Text style={[
                styles.resendLink,
                timer > 0 && styles.resendDisabled
              ]}>
                Resend Code {timer > 0 && `00:${timer.toString().padStart(2, '0')}`}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="VERIFY & PROCEED"
              onPress={handleVerifyOTP}
              loading={loading}
              variant="primary"
              size="large"
            />
          </View>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            For your security, do not share this OTP with anyone
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OTPScreen;