// src/screens/auth/LoginScreen/LoginScreen.tsx - Phone number entry only
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { styles } from './LoginScreen.styles';
import { NavigationProps } from '../../../types';
import Button from '../../../components/common/Button';

const LoginScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!phone) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);

    // Simulate API call to check if user exists
    setTimeout(() => {
      setLoading(false);
      // Navigate to MPIN login for existing users
      navigation.navigate('LoginWithMPIN');
    }, 2000);
  };

  const handleSignupNavigation = () => {
    navigation.navigate('SignUp');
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
              title="CONTINUE"
              onPress={handleContinue}
              loading={loading}
              variant="primary"
              size="large"
            />
          </View>

          <View style={styles.linkContainer}>
            <TouchableOpacity onPress={handleSignupNavigation}>
              <Text style={styles.link}>
                New user? <Text style={styles.linkBold}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>18+ Only</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;