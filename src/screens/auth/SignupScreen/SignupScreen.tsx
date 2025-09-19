// src/screens/auth/SignupScreen/SignupScreen.tsx - Simplified to match Figma
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  Alert,
} from 'react-native';
import { styles } from './SignupScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const SignupScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetOTP = async () => {
    if (!phone) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTP', { phone });
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>👤</Text>
          </View>
          <Text style={styles.title}>SIGN UP & LOGIN</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.subtitle}>Players You are Welcome in Sana777</Text>

          <View style={styles.inputContainer}>
            <View style={styles.phoneIcon}>
              <Text style={styles.phoneIconText}>📱</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter Mobile Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={10}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="GET OTP"
              onPress={handleGetOTP}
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

export default SignupScreen;